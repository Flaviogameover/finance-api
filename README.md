# 📊 Finance API

API simples para controle de transações financeiras (entradas e saídas), construída com **Node.js**, **Express**, **Prisma** e **SQLite**, focada em clareza, validação e organização.

---

## 🚀 Stack

- **Node.js**
- **Express**
- **Prisma ORM**
- **SQLite**
- **Zod** (validação)
- **Swagger** (documentação)
- **Helmet / CORS / Morgan**

---

## 📁 Funcionalidades

- Criar transações (`income` / `expense`)
- Listar transações
- Buscar por ID
- Atualizar parcialmente
- Soft delete
- Restaurar transações deletadas
- Sumário financeiro
- Documentação interativa com Swagger

---

## 📂 Estrutura básica

```txt
src/
  routes/
    transactions.js
    summary.js
  swagger/
    schemas.js
  app.js
  server.js
  swagger.js
prisma/
  schema.prisma
```
---


## ⚙️ Configuração do projeto

### 1️⃣ Instalar dependências

```bash
npm install
```
### 2️⃣ Criar as variaveis de ambiente
.env example:
```bash
PORT=1234
DATABASE_URL="file:./prisma/data.db"
```
### 3️⃣ Configurar o Prisma (SQLite)

```bash
npm run db:migrate
npm run db:load
npm run db:seed (optional)
npm run init
```
---

## 📘 Documentação Swagger

A documentação interativa está disponível em:

```bash
http://localhost:{PORT}/docs

```
Lá você pode:

- Ver todos os endpoints
- Testar requisições
- Conferir schemas e exemplos

## 🔗 Endpoints principais

### Transações

| Método | Rota                          | Descrição                          |
|------|-------------------------------|-----------------------------------|
| GET  | `/transactions`               | Lista transações                  |
| GET  | `/transactions/{id}`          | Busca por ID                      |
| POST | `/transactions`               | Cria transação                    |
| PATCH | `/transactions/{id}`         | Atualiza parcialmente             |
| DELETE | `/transactions/{id}`        | Soft delete                       |
| PATCH | `/transactions/restore/{id}` | Restaura transação                |

### Sumário

| Método | Rota        | Descrição             |
|------|-------------|----------------------|
| GET  | `/summary`  | Retorna saldo total  |

## 🧪 Validação

Os dados de entrada são validados com **Zod**, garantindo:

- Tipos corretos
- Valores obrigatórios
- Regras de negócio (ex: valores positivos)

Erros de validação retornam status **400**.

## 🧠 Observações

- Os valores monetários são armazenados em **centavos** (inteiros)
- O projeto utiliza **soft delete**
- SQLite é usado por simplicidade e rapidez no setup
- Ideal para estudo, projetos pessoais ou como base para APIs maiores

## 📄 Licença

Projeto de uso livre para estudo e projetos pessoais.