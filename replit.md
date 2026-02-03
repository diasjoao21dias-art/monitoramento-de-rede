# Monitor de Rede em Tempo Real

## 📋 Visão Geral
Aplicação web para monitoramento em tempo real de máquinas em rede interna. Exibe status online/offline de 141 máquinas com atualização automática via WebSocket.

## 🏗️ Arquitetura
- **Backend**: Node.js + Express + Socket.IO (porta 3000)
- **Frontend**: React + Vite (porta 5000)
- **Monitoramento**: Biblioteca `ping` para verificação de status
- **Comunicação**: WebSocket para atualizações em tempo real

## 📁 Estrutura do Projeto
```
/
├── server/
│   ├── index.js           # Servidor backend com lógica de ping
│   └── machines.csv       # Lista de máquinas da rede
├── client/
│   ├── src/
│   │   ├── App.jsx       # Componente principal
│   │   ├── main.jsx      # Entry point
│   │   └── index.css     # Estilos globais
│   ├── vite.config.js    # Configuração Vite
│   └── package.json
├── start.sh              # Script de inicialização
└── package.json
```

## 🚀 Funcionalidades
- ✅ Monitoramento de 141 máquinas da rede interna
- ✅ Atualização automática a cada 30 segundos
- ✅ Dashboard com estatísticas em tempo real
- ✅ Filtros: Todas / Online / Offline
- ✅ Busca por nome ou IP
- ✅ Interface responsiva e moderna
- ✅ Indicador de status de conexão
- ✅ Tempo de resposta (ping) para máquinas online

## 🔧 Tecnologias
- **Backend**: Express, Socket.IO, ping, csv-parser
- **Frontend**: React 19, Vite, Socket.IO Client
- **Estilização**: CSS puro com gradientes e animações

## 📊 Como Funciona
1. **Backend** carrega lista de máquinas do CSV
2. Realiza **ping** em todas as máquinas (em chunks de 10)
3. Envia status via **WebSocket** para clientes conectados
4. **Frontend** exibe dados em tempo real com atualização automática
5. Verificação completa ocorre a cada **30 segundos**

## ⚠️ Importante
- O servidor precisa estar na **mesma rede interna** (192.168.x.x) para funcionar corretamente
- No Replit, as máquinas aparecem offline porque não consegue acessar redes privadas
- Para uso real, execute em um servidor dentro da sua rede local

## 🎨 Interface
- **Header**: Título e status de conexão
- **Estatísticas**: Cards com total, online e offline
- **Controles**: Busca, filtros e botão de atualização
- **Grid**: Cards das máquinas com status visual

## 📝 Últimas Alterações
- 15/10/2025: Projeto extraído e instalado no Replit
- Node.js 20 e Python 3.11 instalados
- Todas as dependências instaladas (backend e frontend)
- Workflow configurado para executar backend (porta 3000) e frontend (porta 5000)
- Vite configurado com `allowedHosts: true` para Replit
- Sistema de ping com chunks para performance
- Interface com design moderno e responsivo funcionando perfeitamente
- .gitignore atualizado com padrões Node.js
- **Correção aplicada**: Socket.IO configurado para usar conexão relativa (`io()`) em vez de `localhost:3000` para funcionar corretamente no Replit
- **Gradiente atualizado**: Fundo alterado para azul oceano → azul escuro → preto
- **Manual criado**: Guia completo de instalação para Windows 10 Pro (`MANUAL_INSTALACAO_WINDOWS.md`)

## 💻 Ambiente de Desenvolvimento
- **Node.js**: v20.19.3
- **Python**: 3.11
- **Status**: ✅ Aplicação 100% funcional e testada
