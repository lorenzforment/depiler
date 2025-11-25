# 📦 Como Colocar o Código no GitHub

## 🔧 Passo 1: Instalar Git

### Windows:
1. Baixe o Git: https://git-scm.com/download/win
2. Instale com as opções padrão
3. Reinicie o terminal/PowerShell

### Verificar instalação:
```bash
git --version
```

---

## 📝 Passo 2: Configurar Git (primeira vez)

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu-email@exemplo.com"
```

---

## 🚀 Passo 3: Criar Repositório no GitHub

1. Acesse: https://github.com
2. Faça login (ou crie conta)
3. Clique no **"+"** no canto superior direito
4. Selecione **"New repository"**
5. Preencha:
   - **Repository name**: `depiler2` (ou qualquer nome)
   - **Description**: "Sistema de cadastro de pessoas"
   - **Visibility**: Público ou Privado
   - **NÃO marque** "Initialize with README"
6. Clique em **"Create repository"**
7. **Copie a URL** do repositório (ex: `https://github.com/seu-usuario/depiler2.git`)

---

## 💻 Passo 4: Preparar o Código Local

Abra o terminal/PowerShell na pasta do projeto:

```bash
cd C:\Users\loren\Desktop\depiler2
```

### Inicializar Git:
```bash
git init
```

### Adicionar todos os arquivos:
```bash
git add .
```

### Fazer o primeiro commit:
```bash
git commit -m "Primeiro commit: Sistema de cadastro de pessoas"
```

---

## 🔗 Passo 5: Conectar com GitHub

### Adicionar o repositório remoto:
```bash
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
```

**Substitua** `SEU-USUARIO` e `SEU-REPOSITORIO` pela URL que você copiou.

### Enviar o código:
```bash
git branch -M main
git push -u origin main
```

Você será solicitado a fazer login no GitHub.

---

## ✅ Pronto!

Seu código está no GitHub! Você pode verificar acessando:
`https://github.com/SEU-USUARIO/SEU-REPOSITORIO`

---

## 📋 Comandos Úteis para o Futuro

### Ver status dos arquivos:
```bash
git status
```

### Adicionar arquivos modificados:
```bash
git add .
```

### Fazer commit:
```bash
git commit -m "Descrição das mudanças"
```

### Enviar para GitHub:
```bash
git push
```

### Baixar atualizações:
```bash
git pull
```

---

## ⚠️ Importante

- **NUNCA** commite arquivos `.env` (já está no .gitignore)
- **NUNCA** commite `node_modules/` (já está no .gitignore)
- Sempre faça commits descritivos

---

## 🐛 Problemas Comuns

### Erro: "fatal: not a git repository"
**Solução**: Execute `git init` primeiro

### Erro: "authentication failed"
**Solução**: 
1. Use GitHub Desktop (mais fácil)
2. Ou configure SSH keys
3. Ou use Personal Access Token

### Erro: "branch 'main' does not exist"
**Solução**: Execute `git branch -M main` antes do push

---

## 🎯 Alternativa: GitHub Desktop

Se preferir interface gráfica:
1. Baixe: https://desktop.github.com
2. Faça login
3. File → Add Local Repository
4. Selecione a pasta do projeto
5. Commit e Push pela interface

---

Boa sorte! 🚀

