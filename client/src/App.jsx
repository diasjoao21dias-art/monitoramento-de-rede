import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import logo from './assets/logo.png'; // Importa a nova logo
import io from 'socket.io-client';

function App() {
  const [machines, setMachines] = useState([]);
  const [filteredMachines, setFilteredMachines] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [stats, setStats] = useState({ total: 0, online: 0, offline: 0 });
  const [connected, setConnected] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const [notifications, setNotifications] = useState([]);
  const [machineHistory, setMachineHistory] = useState({});
  const socketRef = useRef(null);
  const previousMachinesRef = useRef({});

  useEffect(() => {
    const socket = io();
    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('Conectado ao servidor');
      setConnected(true);
    });

    socket.on('disconnect', () => {
      console.log('Desconectado do servidor');
      setConnected(false);
    });

    socket.on('initial-status', (data) => {
      setMachines(data);
      setLoading(false);
    });

    socket.on('status-update', (data) => {
      setMachines(data);
      setRefreshing(false);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    const online = machines.filter(m => m.status === 'online').length;
    const offline = machines.filter(m => m.status === 'offline').length;
    setStats({
      total: machines.length,
      online,
      offline
    });
  }, [machines]);

  useEffect(() => {
    let filtered = machines;

    if (searchTerm) {
      filtered = filtered.filter(m => 
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.ip.includes(searchTerm)
      );
    }

    if (filterStatus !== 'all') {
      filtered = filtered.filter(m => m.status === filterStatus);
    }

    setFilteredMachines(filtered);
  }, [machines, searchTerm, filterStatus]);

  const handleRefresh = () => {
    setRefreshing(true);
    if (socketRef.current) {
      socketRef.current.emit('refresh');
    }
  };

  const formatLastCheck = (timestamp) => {
    if (!timestamp) return 'Nunca';
    const date = new Date(timestamp);
    return date.toLocaleTimeString('pt-BR');
  };

  const getSignalStrength = (responseTime) => {
    if (!responseTime) return 0;
    if (responseTime < 10) return 3;
    if (responseTime < 50) return 2;
    return 1;
  };

  const SignalIndicator = ({ strength }) => {
    return (
      <div className="signal-indicator">
        <div className={`bar bar-1 ${strength >= 1 ? 'active' : ''}`}></div>
        <div className={`bar bar-2 ${strength >= 2 ? 'active' : ''}`}></div>
        <div className={`bar bar-3 ${strength >= 3 ? 'active' : ''}`}></div>
      </div>
    );
  };

  const Toast = ({ message, type, onClose }) => {
    return (
      <div className={`toast ${type}`}>
        <span>{message}</span>
        <button onClick={onClose}>×</button>
      </div>
    );
  };

  const MiniChart = ({ history }) => {
    if (!history || history.length === 0) return null;
    return (
      <div className="mini-chart">
        {history.map((status, index) => (
          <div key={index} className={`chart-bar ${status}`}></div>
        ))}
      </div>
    );
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) return 30;
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setCountdown(30);
  }, [machines]);

  useEffect(() => {
    if (machines.length === 0) return;

    const newNotifications = [];

    machines.forEach(machine => {
      const prevStatus = previousMachinesRef.current[machine.ip]?.status;
      
      if (prevStatus && prevStatus !== machine.status && machine.status === 'offline') {
        const notification = {
          id: Date.now() + Math.random(),
          message: `⚠️ ${machine.name} está offline!`,
          type: 'error'
        };
        newNotifications.push(notification);
      }

      setMachineHistory(prev => ({
        ...prev,
        [machine.ip]: [...(prev[machine.ip] || []).slice(-9), machine.status]
      }));
    });

    if (newNotifications.length > 0) {
      setNotifications(prev => [...prev, ...newNotifications]);
      newNotifications.forEach(notif => {
        setTimeout(() => {
          setNotifications(prev => prev.filter(n => n.id !== notif.id));
        }, 5000);
      });
    }

    const machinesMap = {};
    machines.forEach(m => {
      machinesMap[m.ip] = m;
    });
    previousMachinesRef.current = machinesMap;
  }, [machines]);

  if (loading) {
    return (
      <div className="loading">
        <h2>⏳ Carregando máquinas...</h2>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="header">
        <div className="header-content">
          <img src={logo} alt="Logo Olivium Sistemas" className="header-logo" />
          <div className="header-text">
            <h1>
              <span className="status-indicator online"></span>
              Monitor de Rede em Tempo Real
            </h1>
            <p>Monitoramento contínuo da sua infraestrutura de rede</p>
          </div>
        </div>

        <div className="connection-status">
          <div className={`connection-indicator ${connected ? '' : 'disconnected'}`}></div>
          {connected ? 'Conectado' : 'Desconectado'}
        </div>
      </div>

      <div className="stats">
        <div className="stat-card total">
          <h3>Total de Máquinas</h3>
          <div className="value">{stats.total}</div>
        </div>
        <div className="stat-card online">
          <h3>Online</h3>
          <div className="value">{stats.online}</div>
          <small>{stats.total > 0 ? Math.round((stats.online / stats.total) * 100) : 0}%</small>
        </div>
        <div className="stat-card offline">
          <h3>Offline</h3>
          <div className="value">{stats.offline}</div>
          <small>{stats.total > 0 ? Math.round((stats.offline / stats.total) * 100) : 0}%</small>
        </div>
      </div>

      <div className="controls">
        <input
          type="text"
          className="search-input"
          placeholder="🔍 Buscar por nome ou IP..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filterStatus === 'all' ? 'active' : ''}`}
            onClick={() => setFilterStatus('all')}
          >
            Todas
          </button>
          <button
            className={`filter-btn ${filterStatus === 'online' ? 'active' : ''}`}
            onClick={() => setFilterStatus('online')}
          >
            Online
          </button>
          <button
            className={`filter-btn ${filterStatus === 'offline' ? 'active' : ''}`}
            onClick={() => setFilterStatus('offline')}
          >
            Offline
          </button>
        </div>

        <button 
          className="refresh-btn" 
          onClick={handleRefresh}
          disabled={refreshing}
        >
          {refreshing ? '⏳' : '🔄'} Atualizar
        </button>
        
        <div className="countdown">
          Próxima atualização em: <strong>{countdown}s</strong>
        </div>
      </div>

      <div className="machines-grid">
        {filteredMachines.map((machine) => (
          <div key={machine.ip} className={`machine-card ${machine.status}`}>
            <div className="machine-header">
              <div className="machine-name-wrapper">
                <div className="machine-name">{machine.name}</div>
                {machine.status === 'online' && (
                  <SignalIndicator strength={getSignalStrength(machine.responseTime)} />
                )}
              </div>
              <span className={`status-badge ${machine.status}`}>
                {machine.status === 'online' ? '✓ Online' : 
                 machine.status === 'offline' ? '✗ Offline' : '⏳ Verificando'}
              </span>
            </div>
            <div className="machine-ip">📍 {machine.ip}</div>
            <div className="machine-info">
              <span>Última verificação: {formatLastCheck(machine.lastCheck)}</span>
              {machine.responseTime && (
                <span>{machine.responseTime}ms</span>
              )}
            </div>
            <MiniChart history={machineHistory[machine.ip]} />
          </div>
        ))}
      </div>

      {filteredMachines.length === 0 && (
        <div style={{ 
          textAlign: 'center', 
          padding: '60px', 
          color: 'white',
          fontSize: '18px' 
        }}>
          Nenhuma máquina encontrada com os filtros atuais
        </div>
      )}

      <div className="toast-container">
        {notifications.map((notif) => (
          <Toast
            key={notif.id}
            message={notif.message}
            type={notif.type}
            onClose={() => setNotifications(prev => prev.filter(n => n.id !== notif.id))}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
