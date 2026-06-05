# ✈️ AeroCode - Sistema de Gestão de Produção de Aeronaves
# Como Rodar o Projeto

## 1. Requisitos
Antes de começar, você precisa ter instalado:
- Node.js (v18+ recomendado)
- MySQL
- Git

## 2. Clonar o repositório

```bash
git clone https://github.com....
```
---
## 3. Configuração do banco de dados

Criar um banco MySQL chamado:

```sql
CREATE DATABASE aerocode;
```

Criar um arquivo `.env` na pasta Backend:

```env
DATABASE_URL="mysql://root:SUA_SENHA@localhost:3306/aerocode"
```

Substitua `SUA_SENHA` pela senha do seu MySQL.

OBS.: Para o correto funcionamento dos testes de autenticação e consistência do sistema, o Usuário de Login e o Nome Completo cadastrados devem ser iguais.

## 4. Instalar as dependências e rodar o Backend

cd Backend
npm install
## Executar migrations
```bash
npx prisma migrate dev
```
## Iniciar Backend
```bash
npm run dev

Servidor rodando em:
```txt
http://localhost:3000
```

## 5. Instalar as dependências e rodar o Frontend
Em outro terminal:
cd Frontend
npm install
npm run dev
```
Aplicação rodando em:
```txt
http://localhost:5173
