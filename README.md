# 📋 Sistema de Cadastro de Pessoas

Sistema completo de cadastro de pessoas com frontend React e backend Node.js/Express.

## 🚀 Tecnologias

### Backend:
- Node.js
- Express
- MongoDB (Mongoose)
- CORS

### Frontend:
- React
- React Router
- Vite

## 📁 Estrutura do Projeto

```
depiler2/
├── backend/          # API Node.js/Express
│   ├── controllers/  # Controllers das rotas
│   ├── models/       # Models do Mongoose
│   ├── routes/       # Definição das rotas
│   └── database/     # Configuração do MongoDB
├── frontend/         # Aplicação React
│   └── src/
│       ├── pages/    # Páginas da aplicação
│       ├── components/ # Componentes reutilizáveis
│       └── config/   # Configurações
└── README.md
```

## 🛠️ Instalação

### Backend:
```bash
cd backend
npm install
npm run dev
```

### Frontend:
```bash
cd frontend
npm install
npm run dev
```

## 📝 Variáveis de Ambiente

### Backend (.env):
```
MONGODB_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/banco
PORT=3000
```

### Frontend (.env):
```
VITE_API_URL=http://localhost:3000
```

## 🎯 Funcionalidades

- ✅ Cadastrar pessoa
- ✅ Listar todas as pessoas
- ✅ Buscar pessoa por nome
- ✅ Editar pessoa
- ✅ Excluir pessoa

## 📚 Documentação

- [Guia de Deploy](DEPLOY.md)
- [Como usar GitHub](GITHUB-SETUP.md)

## 📄 Licença

ISC

