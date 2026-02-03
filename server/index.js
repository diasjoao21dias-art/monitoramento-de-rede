const express = require('express');
const http = require('http');
const socketIO = require('socket.io');
const cors = require('cors');
const fs = require('fs');
const csv = require('csv-parser');
const ping = require('ping');

const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

let machines = [];
let machineStatus = {};

function loadMachines() {
  return new Promise((resolve, reject) => {
    const machineList = [];
    fs.createReadStream('./server/machines.csv')
      .pipe(csv())
      .on('data', (row) => {
        const ip = row.IP?.trim();
        const name = row.Nome?.trim();
        
        if (ip && ip !== '?' && !ip.includes('/')) {
          machineList.push({
            name: name || 'Desconhecido',
            ip: ip,
            status: 'checking',
            lastCheck: null
          });
        }
      })
      .on('end', () => {
        machines = machineList;
        console.log(`✓ ${machines.length} máquinas carregadas`);
        resolve(machines);
      })
      .on('error', reject);
  });
}

async function checkMachine(machine) {
  try {
    const result = await ping.promise.probe(machine.ip, {
      timeout: 2,
      min_reply: 1
    });
    
    const status = result.alive ? 'online' : 'offline';
    const now = new Date().toISOString();
    
    machineStatus[machine.ip] = {
      name: machine.name,
      ip: machine.ip,
      status: status,
      lastCheck: now,
      responseTime: result.alive ? result.time : null
    };
    
    return machineStatus[machine.ip];
  } catch (error) {
    machineStatus[machine.ip] = {
      name: machine.name,
      ip: machine.ip,
      status: 'offline',
      lastCheck: new Date().toISOString(),
      responseTime: null
    };
    return machineStatus[machine.ip];
  }
}

async function checkAllMachines() {
  console.log('🔍 Verificando todas as máquinas...');
  
  const chunkSize = 10;
  for (let i = 0; i < machines.length; i += chunkSize) {
    const chunk = machines.slice(i, i + chunkSize);
    await Promise.all(chunk.map(machine => checkMachine(machine)));
  }
  
  const stats = getStats();
  console.log(`✓ Verificação completa - Online: ${stats.online} | Offline: ${stats.offline}`);
  
  io.emit('status-update', Object.values(machineStatus));
}

function getStats() {
  const statuses = Object.values(machineStatus);
  return {
    total: statuses.length,
    online: statuses.filter(m => m.status === 'online').length,
    offline: statuses.filter(m => m.status === 'offline').length,
    checking: statuses.filter(m => m.status === 'checking').length
  };
}

app.get('/api/machines', (req, res) => {
  res.json(Object.values(machineStatus));
});

app.get('/api/stats', (req, res) => {
  res.json(getStats());
});

io.on('connection', (socket) => {
  console.log('📱 Cliente conectado');
  
  socket.emit('initial-status', Object.values(machineStatus));
  
  socket.on('disconnect', () => {
    console.log('📴 Cliente desconectado');
  });
  
  socket.on('refresh', async () => {
    await checkAllMachines();
  });
});

async function startServer() {
  try {
    await loadMachines();
    
    await checkAllMachines();
    
    setInterval(checkAllMachines, 30000);
    
    const PORT = 3002;
    server.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 Servidor rodando na porta ${PORT}`);
      console.log(`📊 Monitorando ${machines.length} máquinas`);
    });
  } catch (error) {
    console.error('❌ Erro ao iniciar servidor:', error);
    process.exit(1);
  }
}

startServer();
