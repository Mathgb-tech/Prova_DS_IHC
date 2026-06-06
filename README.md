# PsicoManager API — Vercel Serverless

API REST para sistema de gestão de psicólogos e pacientes, construída com Node.js serverless no Vercel + Supabase.

## Endpoints

| Método | Rota | Auth | Descrição |
|--------|------|------|-----------|
| POST | `/api/auth/register` | ❌ | Cadastrar usuário |
| POST | `/api/auth/login` | ❌ | Login (retorna JWT) |
| GET | `/api/auth/me` | ✅ | Dados do usuário logado |
| GET | `/api/pacientes/list` | ✅ | Listar pacientes |
| POST | `/api/pacientes/create` | ✅ | Criar paciente |
| PUT | `/api/pacientes/update?id=X` | ✅ | Atualizar paciente |
| DELETE | `/api/pacientes/delete?id=X` | ✅ | Remover paciente |
| GET | `/api/agenda/list` | ✅ | Listar agendamentos |
| POST | `/api/agenda/create` | ✅ | Criar agendamento |
| PUT | `/api/agenda/update?id=X` | ✅ | Atualizar agendamento |
| DELETE | `/api/agenda/delete?id=X` | ✅ | Remover agendamento |
| GET | `/api/prontuarios/list` | ✅ | Listar prontuários |
| POST | `/api/prontuarios/create` | ✅ | Criar prontuário |
| DELETE | `/api/prontuarios/delete?id=X` | ✅ | Remover prontuário |
| GET | `/api/dashboard/stats` | ✅ | Estatísticas do dashboard |

## Deploy no Vercel

### 1. Suba o código no GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/seu-usuario/seu-repo.git
git push -u origin main
```

### 2. Importe no Vercel
- Acesse [vercel.com](https://vercel.com)
- Clique em **Add New Project** → importe o repositório

### 3. Configure as Variáveis de Ambiente
No painel do projeto, vá em **Settings > Environment Variables** e adicione:

| Nome | Valor |
|------|-------|
| `SUPABASE_URL` | `https://yvgqedsqlydbfzhexqgw.supabase.co` |
| `SUPABASE_KEY` | sua chave anon do Supabase |
| `JWT_SECRET` | `MeuSistemaPsicoManager@2026JWT` |

### 4. Deploy
Clique em **Deploy**. O Vercel detectará automaticamente as funções em `/api`.

## Autenticação
Rotas protegidas exigem o header:
```
Authorization: Bearer <token>
```
O token é retornado pelo endpoint `/api/auth/login`.

## Stack
- **Runtime**: Node.js 20 (Vercel Serverless)
- **Banco de dados**: Supabase (PostgreSQL)
- **Auth**: JWT (jsonwebtoken) + bcryptjs
