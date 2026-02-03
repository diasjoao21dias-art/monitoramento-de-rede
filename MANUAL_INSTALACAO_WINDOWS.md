# 📘 Manual de Instalação - Monitor de Rede
## Windows 10 Pro - Guia Completo para Iniciantes

---

## 📋 O que você vai precisar:
- Computador com Windows 10 Pro
- Conexão com a internet
- 10 minutos do seu tempo
- Estar na mesma rede das máquinas que deseja monitorar (rede 192.168.x.x)

---

## 🔧 Passo 1: Instalar o Node.js

### 1.1 - Baixar o Node.js

1. Abra seu navegador (Chrome, Edge, Firefox, etc.)
2. Digite na barra de endereços: `https://nodejs.org`
3. Você verá dois botões de download:
   - Clique no botão **LTS** (versão recomendada)
   - O arquivo baixado terá um nome parecido com: `node-v20.x.x-x64.msi`

### 1.2 - Instalar o Node.js

1. Localize o arquivo baixado (geralmente na pasta **Downloads**)
2. Dê duplo clique no arquivo `.msi`
3. Na janela que abrir:
   - Clique em **Next** (Avançar)
   - Aceite os termos clicando em **I accept** e depois **Next**
   - Deixe o caminho padrão e clique **Next**
   - Marque a opção **"Automatically install the necessary tools"** (se aparecer)
   - Clique em **Next** e depois **Install**
   - Se pedir permissão de administrador, clique em **Sim**
   - Aguarde a instalação (pode demorar 1-2 minutos)
   - Clique em **Finish** quando terminar

### 1.3 - Verificar se instalou corretamente

1. Pressione as teclas **Windows + R** juntas
2. Digite: `cmd` e pressione **Enter**
3. Uma tela preta (Prompt de Comando) vai abrir
4. Digite o seguinte comando e pressione **Enter**:
```
node --version
```
5. Deve aparecer algo como: `v20.11.0` (a versão pode variar)
6. Agora digite este outro comando:
```
npm --version
```
7. Deve aparecer algo como: `10.2.4`

**✅ Se apareceram os números das versões, está tudo certo! Pode fechar a janela preta.**

**❌ Se apareceu "comando não reconhecido":**
- Reinicie o computador e tente os comandos novamente
- Se ainda não funcionar, desinstale o Node.js pelo Painel de Controle e reinstale

---

## 📦 Passo 2: Baixar o Projeto

### 2.1 - Criar uma pasta para o projeto

1. Abra o **Explorador de Arquivos** (ícone da pasta amarela na barra inferior)
2. Vá até **Este Computador** > **Disco Local (C:)**
3. Clique com botão direito em uma área vazia
4. Escolha **Novo** > **Pasta**
5. Nomeie a pasta como: `MonitorRede`
6. Dê Enter

### 2.2 - Copiar os arquivos do projeto

**Opção A - Se você tem o arquivo ZIP:**

1. Localize o arquivo `TSXDAPlatform.zip` que você baixou
2. Clique com botão direito no arquivo
3. Escolha **Extrair tudo...**
4. Na janela que abrir, escolha extrair para: `C:\MonitorRede`
5. Clique em **Extrair**
6. Aguarde a extração terminar

**Opção B - Se você recebeu os arquivos em uma pasta:**

1. Copie todos os arquivos do projeto
2. Cole dentro da pasta `C:\MonitorRede`

Ao final, dentro de `C:\MonitorRede` você deve ter:
- Pasta `client`
- Pasta `server`
- Arquivo `package.json`
- Arquivo `start.sh`
- E outros arquivos

---

## ⚙️ Passo 3: Instalar as Dependências

### 3.1 - Abrir o Prompt de Comando na pasta do projeto

1. Abra o **Explorador de Arquivos**
2. Navegue até `C:\MonitorRede`
3. Clique na **barra de endereço** (onde está escrito o caminho da pasta)
4. Digite: `cmd` e pressione **Enter**
5. Uma tela preta vai abrir já na pasta do projeto

### 3.2 - Instalar dependências do Backend

1. No Prompt de Comando (tela preta), digite:
```
npm install
```
2. Pressione **Enter**
3. Aguarde (pode demorar 1-3 minutos)
4. Você verá várias mensagens passando
5. Quando terminar, você verá algo como: `added 95 packages`

### 3.3 - Instalar dependências do Frontend

1. Ainda no Prompt de Comando, digite:
```
cd client
```
2. Pressione **Enter**
3. Agora digite:
```
npm install
```
4. Pressione **Enter**
5. Aguarde novamente (1-3 minutos)
6. Quando terminar, você verá: `added 75 packages`

---

## 🚀 Passo 4: Executar o Sistema

### 4.1 - Criar um arquivo para iniciar automaticamente

1. Abra o **Bloco de Notas** (Notepad):
   - Pressione **Windows + R**
   - Digite: `notepad`
   - Pressione **Enter**

2. Cole este texto no Bloco de Notas:
```batch
@echo off
echo ========================================
echo  MONITOR DE REDE - INICIANDO...
echo ========================================
echo.

cd /d C:\MonitorRede

echo [1/3] Iniciando servidor backend...
start "Backend Server" cmd /k "node server/index.js"

echo [2/3] Aguardando 3 segundos...
timeout /t 3 /nobreak >nul

echo [3/3] Iniciando frontend...
cd client
npm run dev

pause
```

3. Clique em **Arquivo** > **Salvar Como...**
4. Em **Nome do arquivo**, digite: `IniciarMonitor.bat`
5. Em **Salvar como tipo**, escolha: **Todos os Arquivos (*.*)**
6. Salve em: `C:\MonitorRede`
7. Clique em **Salvar**

### 4.2 - Executar o sistema

1. Vá até a pasta `C:\MonitorRede`
2. Dê duplo clique no arquivo `IniciarMonitor.bat`
3. Duas janelas pretas vão abrir:
   - Uma com o servidor backend
   - Outra com o frontend
4. Aguarde até aparecer algo como:
```
🚀 Servidor rodando na porta 3000
VITE ready in 268 ms
➜  Local:   http://localhost:5000/
```

### 4.3 - Acessar o sistema

1. Abra seu navegador
2. Digite na barra de endereços:
```
http://localhost:5000
```
3. Pressione **Enter**
4. **🎉 O Monitor de Rede vai aparecer!**

---

## 📊 Como Usar o Sistema

### Tela Principal

Você verá:
- **Cabeçalho azul**: Status da conexão
- **3 Cards de estatísticas**: Total de máquinas, Online e Offline
- **Barra de busca**: Para procurar máquinas por nome ou IP
- **Botões de filtro**: Todas, Online, Offline
- **Botão Atualizar**: Força uma nova verificação
- **Cards das máquinas**: Mostrando status de cada uma

### Cores e Indicadores

- 🟢 **Verde**: Máquina online (acessível)
- 🔴 **Vermelho**: Máquina offline (não responde)
- 🟡 **Amarelo**: Verificando... (processando)

### Atualização Automática

- O sistema verifica todas as máquinas **a cada 30 segundos automaticamente**
- Você também pode clicar em **"🔄 Atualizar"** para forçar uma verificação

---

## ⚠️ Solução de Problemas

### Problema: Todas as máquinas aparecem offline

**Causa:** Você não está na mesma rede das máquinas

**Solução:**
1. Verifique se seu computador está conectado à rede interna da empresa
2. As máquinas devem estar na rede `192.168.0.x` ou `192.168.1.x`
3. Seu computador também deve estar nesta mesma rede

### Problema: Erro "node não é reconhecido"

**Solução:**
1. Reinicie o computador
2. Tente abrir o Prompt de Comando novamente
3. Se persistir, reinstale o Node.js (Passo 1)

### Problema: Erro "npm install" falhou

**Soluções possíveis:**
1. Verifique sua conexão com a internet
2. Tente executar o Prompt de Comando como **Administrador**:
   - Clique com botão direito no **Prompt de Comando**
   - Escolha **Executar como administrador**
   - Execute os comandos novamente

### Problema: Navegador mostra "Não foi possível acessar"

**Soluções:**
1. Verifique se as duas janelas pretas ainda estão abertas
2. Aguarde 30 segundos e tente novamente
3. Certifique-se de usar: `http://localhost:5000` (não HTTPS)

### Problema: Firewall bloqueando

**Solução:**
1. Se o Windows perguntar sobre o Firewall
2. Marque **"Redes privadas"**
3. Clique em **"Permitir acesso"**

---

## 🔄 Como Usar no Dia a Dia

### Para Iniciar o Sistema:
1. Dê duplo clique em `IniciarMonitor.bat` (pasta `C:\MonitorRede`)
2. Aguarde as janelas abrirem
3. Acesse `http://localhost:5000` no navegador

### Para Parar o Sistema:
1. Feche as duas janelas pretas (Prompt de Comando)
2. Ou pressione **Ctrl + C** em cada janela e depois feche

### Para Usar em Outro Computador da Rede:
1. Descubra o IP do computador onde o sistema está rodando
2. Em outro computador da mesma rede, abra o navegador
3. Digite: `http://IP-DO-COMPUTADOR:5000`
4. Exemplo: `http://192.168.0.50:5000`

---

## 📝 Configuração do Arquivo de Máquinas

### Adicionar ou Remover Máquinas:

1. Vá até `C:\MonitorRede\server`
2. Abra o arquivo `machines.csv` com o **Bloco de Notas** ou **Excel**
3. O formato é simples:
```
Nome,IP
maquina1,192.168.0.10
maquina2,192.168.0.20
```

**Para adicionar uma máquina:**
- Adicione uma nova linha com: `NomeDaMaquina,192.168.0.XXX`

**Para remover uma máquina:**
- Delete a linha correspondente

4. Salve o arquivo
5. Reinicie o sistema (feche e abra novamente com o `IniciarMonitor.bat`)

---

## 🎯 Dicas Importantes

1. **Não feche as janelas pretas** enquanto estiver usando o sistema
2. **Mantenha as janelas minimizadas** se quiser, mas não feche
3. **Use na mesma rede** das máquinas que quer monitorar
4. **Deixe rodando 24/7** se quiser monitoramento contínuo
5. **Crie um atalho** do `IniciarMonitor.bat` na Área de Trabalho para facilitar

---

## 📞 Informações Técnicas

- **Backend**: Node.js + Express (Porta 3000)
- **Frontend**: React + Vite (Porta 5000)
- **Protocolo**: ICMP Ping para verificação
- **Intervalo**: Verificação automática a cada 30 segundos
- **Armazenamento**: Arquivo CSV (sem banco de dados)

---

## ✅ Checklist de Instalação

- [ ] Node.js instalado e funcionando
- [ ] Projeto extraído em `C:\MonitorRede`
- [ ] Dependências instaladas (backend e frontend)
- [ ] Arquivo `IniciarMonitor.bat` criado
- [ ] Sistema iniciado e acessível em `http://localhost:5000`
- [ ] Máquinas aparecendo na tela

---

**🎉 Parabéns! Você instalou com sucesso o Monitor de Rede!**

Se tiver dúvidas ou problemas, revise os passos ou consulte a seção "Solução de Problemas".
