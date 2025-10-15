# 🚀 Guia de Configuração MongoDB Atlas

## ✅ Passo 1: Configure a Senha no .env

Abra o arquivo `.env` e substitua `<db_password>` pela sua senha real:

```env
MONGODB_URI=mongodb+srv://gabrielkoga_db_user:SUA_SENHA_AQUI@brasilis.h8zzyaw.mongodb.net/brasilis-game?retryWrites=true&w=majority&appName=Brasilis
```

**Exemplo:**
Se sua senha é `MinhaSenh@123`, ficaria:
```env
MONGODB_URI=mongodb+srv://gabrielkoga_db_user:MinhaSenh@123@brasilis.h8zzyaw.mongodb.net/brasilis-game?retryWrites=true&w=majority&appName=Brasilis
```

⚠️ **IMPORTANTE:** Se sua senha tiver caracteres especiais (@, #, %, etc), você precisa codificá-los:
- `@` vira `%40`
- `#` vira `%23`
- `%` vira `%25`
- `&` vira `%26`

Ou use este site para codificar: https://www.urlencoder.org/

---

## ✅ Passo 2: Libere seu IP no MongoDB Atlas

1. Acesse: https://cloud.mongodb.com/
2. Faça login
3. No menu lateral, clique em **Network Access**
4. Clique em **Add IP Address**
5. Escolha uma opção:
   - **Add Current IP Address** (recomendado para desenvolvimento)
   - **Allow Access from Anywhere** (0.0.0.0/0) - menos seguro mas funciona de qualquer lugar

---

## ✅ Passo 3: Teste a Conexão

Execute o script de teste:

```powershell
node test-connection.js
```

Se ver a mensagem **"✅ You successfully connected to MongoDB!"**, está tudo certo! 🎉

---

## ✅ Passo 4: Inicie o Servidor

```powershell
npm start
```

Ou para desenvolvimento:

```powershell
npm run dev
```

---

## 🐛 Problemas Comuns

### Erro: "Authentication failed"
- ✔️ Verifique se a senha está correta no `.env`
- ✔️ Codifique caracteres especiais na senha

### Erro: "Connection timeout"
- ✔️ Verifique se seu IP está liberado no Network Access
- ✔️ Verifique sua conexão com a internet

### Erro: "MongoServerError: user is not allowed"
- ✔️ Verifique se o usuário `gabrielkoga_db_user` tem permissões
- ✔️ No Atlas, vá em Database Access e verifique o usuário

---

## 📊 Estrutura do Banco de Dados

Quando você cadastrar o primeiro usuário, o MongoDB Atlas criará automaticamente:

- **Database:** `brasilis-game`
- **Collection:** `users`

Cada usuário terá:
- username (único)
- email (único)
- password (criptografada)
- highScore
- highLevel
- totalGames
- timestamps

---

## 🔍 Verificar Dados no Atlas

1. Acesse: https://cloud.mongodb.com/
2. Clique em **Browse Collections**
3. Selecione o database `brasilis-game`
4. Visualize a collection `users`

---

## 📝 Comandos Úteis

```powershell
# Testar conexão
node test-connection.js

# Iniciar servidor
npm start

# Desenvolvimento (auto-reload)
npm run dev

# Ver logs completos
npm start 2>&1 | Out-File -Append logs.txt
```

---

**Pronto! Seu MongoDB Atlas está configurado! 🎮**
