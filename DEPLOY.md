# Guia de Deploy

Este guia explica como fazer deploy do sistema completo (Backend + Frontend).

## 📋 Pré-requisitos

1. Conta no MongoDB Atlas (gratuito): https://www.mongodb.com/cloud/atlas
2. Conta no Render (backend): https://render.com
3. Conta no Vercel (frontend): https://vercel.com

---

## 🗄️ 1. MongoDB Atlas (Banco de Dados)

1. Acesse https://www.mongodb.com/cloud/atlas
2. Crie uma conta gratuita
3. Crie um novo cluster (Free tier)
4. Crie um usuário de banco de dados
5. Configure Network Access (adicione IP 0.0.0.0/0 para permitir qualquer IP)
6. Copie a connection string (ex: `mongodb+srv://usuario:senha@cluster.mongodb.net/nome-do-banco`)

---

## 🚀 2. Deploy do Backend (Render)

### Passo a passo:

1. **Acesse Render**: https://render.com
2. **Crie uma conta** (pode usar GitHub)
3. **New → Web Service**
4. **Conecte seu repositório GitHub** (ou faça upload do código)
5. **Configure o serviço:**
   - **Name**: `depiler-backend` (ou qualquer nome)
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Root Directory**: `backend`

6. **Adicione as variáveis de ambiente:**
   - `MONGODB_URI` = sua connection string do MongoDB Atlas
   - `PORT` = deixe vazio (Render define automaticamente)

7. **Clique em "Create Web Service"**
8. **Aguarde o deploy** (pode levar alguns minutos)
9. **Copie a URL** do seu backend (ex: `https://depiler-backend.onrender.com`)

---

## 🎨 3. Deploy do Frontend (Vercel)

### Passo a passo:

1. **Acesse Vercel**: https://vercel.com
2. **Crie uma conta** (pode usar GitHub)
3. **New Project**
4. **Conecte seu repositório GitHub** (ou faça upload do código)
5. **Configure o projeto:**
   - **Framework Preset**: `Vite`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

6. **Adicione a variável de ambiente:**
   - `VITE_API_URL` = URL do seu backend no Render (ex: `https://depiler-backend.onrender.com`)

7. **Clique em "Deploy"**
8. **Aguarde o deploy** (pode levar alguns minutos)
9. **Sua aplicação estará online!** 🎉

---

## 🔧 Alternativas de Deploy

### Backend:
- **Railway**: https://railway.app (alternativa ao Render)
- **Heroku**: https://heroku.com (pago, mas tem plano gratuito limitado)

### Frontend:
- **Netlify**: https://netlify.com (alternativa ao Vercel)
- **GitHub Pages**: gratuito, mas precisa configurar build manualmente

---

## ✅ Checklist Pós-Deploy

- [ ] Backend está respondendo (teste a URL + `/people`)
- [ ] Frontend está acessível
- [ ] Frontend consegue se comunicar com o backend (teste criar uma pessoa)
- [ ] MongoDB Atlas está configurado corretamente
- [ ] Variáveis de ambiente estão configuradas

---

## 🐛 Troubleshooting

### Backend não conecta ao MongoDB:
- Verifique se a connection string está correta
- Verifique se o IP está liberado no MongoDB Atlas
- Verifique se o usuário e senha estão corretos

### Frontend não conecta ao backend:
- Verifique se a variável `VITE_API_URL` está configurada
- Verifique se o CORS está configurado no backend
- Verifique se o backend está online

### Erro 404 no backend:
- Verifique se a rota está correta
- Verifique se o servidor está rodando

---

## 📝 Notas Importantes

1. **Render** pode colocar o backend em "sleep" após 15 minutos de inatividade (plano gratuito)
2. **MongoDB Atlas** tem limite de 512MB no plano gratuito
3. Sempre use variáveis de ambiente para dados sensíveis
4. Não commite arquivos `.env` no Git

---

Boa sorte com o deploy! 🚀

