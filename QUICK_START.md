# ⚡ INÍCIO RÁPIDO - MongoDB Atlas

## 🎯 Passos para Conectar (3 minutos)

### 1️⃣ Configure a Senha
Abra o arquivo `.env` e substitua `<db_password>` pela sua senha real:

```env
MONGODB_URI=mongodb+srv://gabrielkoga_db_user:SUA_SENHA@brasilis.h8zzyaw.mongodb.net/brasilis-game?retryWrites=true&w=majority&appName=Brasilis
```

💡 **Dica:** Se sua senha tem `@` ou `#`, use:
- `@` → `%40`
- `#` → `%23`

---

### 2️⃣ Libere seu IP no MongoDB Atlas
1. Vá em: https://cloud.mongodb.com/
2. **Network Access** → **Add IP Address**
3. Clique em **"Add Current IP Address"**
4. Confirme

---

### 3️⃣ Teste a Conexão
```powershell
node test-connection.js
```

✅ Se ver **"successfully connected"**, está pronto!

---

### 4️⃣ Inicie o Jogo
```powershell
npm start
```

Acesse: http://localhost:3000

---

## 🎮 Pronto para Jogar!

1. Cadastre-se na tela inicial
2. Faça login
3. Jogue e sua pontuação será salva no MongoDB Atlas! 🏆

---

## ❓ Problemas?

Leia o arquivo: **MONGODB_SETUP.md** (guia completo)
