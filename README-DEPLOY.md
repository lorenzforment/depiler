# 🚀 Guia Rápido de Deploy

## 📦 O que foi preparado:

✅ Script `start` adicionado no backend  
✅ Configuração de API com variáveis de ambiente no frontend  
✅ Arquivos prontos para deploy

---

## 🗄️ 1. MongoDB Atlas (Banco de Dados)

1. Acesse: https://www.mongodb.com/cloud/atlas
2. Crie conta gratuita
3. Crie um cluster (Free)
4. Crie usuário e copie a connection string
5. Configure Network Access (adicione `0.0.0.0/0`)

---

## 🔧 2. Backend no Render

1. Acesse: https://render.com
2. New → Web Service
3. Conecte seu repositório GitHub
4. Configure:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Adicione variável de ambiente:
   - `MONGODB_URI` = sua connection string
6. Deploy e copie a URL (ex: `https://seu-backend.onrender.com`)

---

## 🎨 3. Frontend no Vercel

1. Acesse: https://vercel.com
2. New Project
3. Conecte seu repositório
4. Configure:
   - **Root Directory**: `frontend`
   - **Framework**: Vite
5. Adicione variável de ambiente:
   - `VITE_API_URL` = URL do seu backend no Render
6. Deploy!

---

## ✅ Teste Final

- Backend: `https://seu-backend.onrender.com/people` deve retornar JSON
- Frontend: deve conseguir criar/listar pessoas

---

## 📝 Variáveis de Ambiente

### Backend (.env no Render):
```
MONGODB_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/banco
PORT=3000 (opcional)
```

### Frontend (.env no Vercel):
```
VITE_API_URL=https://seu-backend.onrender.com
```

---

Pronto! Seu sistema estará online! 🎉

