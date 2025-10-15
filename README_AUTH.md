# 🎯 Brasilis System - Sistema de Autenticação

Sistema web de login e cadastro com MongoDB Atlas.

## ✅ Funcionalidades

- 🔐 Sistema de cadastro de usuários com validações rigorosas
- 🔑 Sistema de login com JWT (JSON Web Token)
- 👤 Dashboard de usuário com informações da conta
- 🗄️ Banco de dados MongoDB Atlas (nuvem)
- 🎨 Interface responsiva e moderna

## 📋 Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 14 ou superior)
- Conta no [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (gratuita)

## 🚀 Instalação e Configuração

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar MongoDB Atlas

1. **Acesse:** https://cloud.mongodb.com/
2. **Crie uma conta gratuita** (se ainda não tem)
3. **Crie um cluster** (use o tier gratuito)
4. **Configure Network Access:**
   - Vá em "Network Access" no menu lateral
   - Clique em "Add IP Address"
   - Escolha "Add Current IP Address" ou "Allow Access from Anywhere"
5. **Pegue a string de conexão:**
   - Clique em "Connect" no seu cluster
   - Escolha "Connect your application"
   - Copie a string de conexão

### 3. Configurar arquivo .env

Edite o arquivo `.env` e cole sua string de conexão:

```env
PORT=3000
MONGODB_URI=mongodb+srv://seu_usuario:sua_senha@cluster.mongodb.net/brasilis-game
JWT_SECRET=brasilis_game_secret_key_2025_mude_em_producao
JWT_EXPIRES_IN=7d
```

⚠️ **IMPORTANTE:** 
- Substitua `seu_usuario` e `sua_senha` pelas suas credenciais
- Se a senha tiver caracteres especiais, codifique-os (@ → %40, # → %23)

### 4. Testar conexão (opcional)

```bash
node test-connection.js
```

### 5. Iniciar o servidor

```bash
npm start
```

Acesse: **http://localhost:3000**

## 🎯 Como Usar

### Criar uma conta

1. Na tela inicial, clique em **"Cadastre-se"**
2. Preencha:
   - **Username:** 3-20 caracteres (apenas letras, números e underscore)
   - **Email:** Email válido
   - **Senha:** Mínimo 6 caracteres
3. Clique em **"Cadastrar"**

### Fazer login

1. Use seu email e senha
2. Você será redirecionado para o dashboard

### Dashboard

Após o login, você verá:
- Suas informações de conta
- Data de cadastro
- Último acesso
- Ações rápidas (em desenvolvimento)

## 📁 Estrutura do Projeto

```
Brasilis/
├── config/
│   └── database.js          # Conexão MongoDB
├── middleware/
│   └── auth.js              # Autenticação JWT
├── models/
│   └── User.js              # Schema do usuário
├── public/
│   ├── index.html           # Login/Cadastro
│   ├── dashboard.html       # Dashboard
│   ├── style.css            # Estilos
│   ├── auth.js              # Lógica autenticação
│   └── dashboard.js         # Lógica dashboard
├── routes/
│   └── auth.js              # Rotas autenticação
├── .env                     # Variáveis de ambiente
├── package.json             # Dependências
└── server.js                # Servidor principal
```

## 🔐 Validações Implementadas

### Username
- 3 a 20 caracteres
- Apenas letras, números e underscore (_)
- Único (não pode repetir)
- Convertido para minúsculas

### Email
- Formato válido
- Único (não pode repetir)
- Normalizado

### Senha
- Mínimo 6 caracteres
- Criptografada com bcrypt (hash)
- Nunca exposta em respostas da API

## 🌐 API Endpoints

### Autenticação

- `POST /api/auth/register` - Cadastrar novo usuário
  ```json
  {
    "username": "usuario123",
    "email": "usuario@example.com",
    "password": "senha123"
  }
  ```

- `POST /api/auth/login` - Fazer login
  ```json
  {
    "email": "usuario@example.com",
    "password": "senha123"
  }
  ```

- `GET /api/auth/me` - Obter dados do usuário (requer token)
  - Header: `Authorization: Bearer <token>`

### Teste

- `GET /api/health` - Verificar status do servidor

## 🐛 Resolução de Problemas

### Erro de conexão com MongoDB

**Solução:**
1. Verifique se a string de conexão está correta no `.env`
2. Certifique-se de que seu IP está liberado no MongoDB Atlas (Network Access)
3. Verifique usuário e senha

### Token expirado

**Solução:**
- Faça login novamente
- O token expira em 7 dias por padrão

### Erro ao cadastrar

**Solução:**
- Verifique se o username ou email já não estão cadastrados
- Certifique-se de que os dados atendem às validações

## 📚 Tecnologias Utilizadas

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **MongoDB + Mongoose** - Banco de dados
- **JWT** - Autenticação
- **bcryptjs** - Criptografia de senhas
- **express-validator** - Validação de dados

### Frontend
- **HTML5** - Estrutura
- **CSS3** - Estilos (Gradientes, Flexbox, Grid)
- **JavaScript (Vanilla)** - Lógica

## 🔒 Segurança

- ✅ Senhas criptografadas com bcrypt
- ✅ Autenticação via JWT
- ✅ Validações no frontend e backend
- ✅ Proteção contra injeção SQL (NoSQL)
- ✅ CORS habilitado
- ✅ Dados sensíveis em variáveis de ambiente

## 📝 Scripts Disponíveis

```bash
# Iniciar servidor
npm start

# Desenvolvimento (auto-reload)
npm run dev

# Testar conexão MongoDB
node test-connection.js
```

## 🎯 Próximas Funcionalidades

Possíveis melhorias:
- [ ] Recuperação de senha por email
- [ ] Edição de perfil
- [ ] Upload de foto de perfil
- [ ] Verificação de email
- [ ] Autenticação de dois fatores (2FA)
- [ ] Histórico de login
- [ ] Tema escuro/claro

## 📄 Licença

Este projeto é livre para uso educacional.

---

**Desenvolvido para aprendizado de autenticação web com Node.js e MongoDB** 🚀
