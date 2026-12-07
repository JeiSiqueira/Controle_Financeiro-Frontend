# Controle Financeiro — Frontend

Frontend da aplicação **Controle Financeiro**, desenvolvido com **React 19 e TypeScript** para gerenciamento de receitas e despesas pessoais.

O projeto faz parte do meu portfólio de desenvolvimento e foi construído com foco em integração com API REST, autenticação JWT, organização de componentes, gerenciamento de rotas, interface responsiva e deploy automatizado com Docker e GitHub Actions.

🔗 **Aplicação em produção:** https://controlefinanceiro.jeimilimendes.com.br

## Sobre o projeto

A aplicação permite que usuários autenticados acompanhem e gerenciem suas movimentações financeiras através de uma interface web integrada à API desenvolvida em **C# e .NET 10**.

A comunicação com o backend é feita via **Axios**, com autenticação baseada em **JWT**: o token é guardado no `localStorage` e enviado automaticamente no cabeçalho `Authorization: Bearer` de todas as requisições por meio de um interceptor.

## Principais funcionalidades

### Autenticação e conta

* Cadastro de usuários (nome, e-mail, senha e confirmação de senha)
* Validações no cadastro: campos obrigatórios, senhas iguais e mínimo de 6 caracteres
* Redirecionamento automático para o login após o cadastro
* Login com e-mail e senha
* Após o login, busca dos dados do usuário (`/Auth/me`) e armazenamento de token, id, nome e e-mail no navegador
* Logout pelo menu do usuário na barra de navegação, limpando a sessão
* Layout de acesso compartilhado (`AuthLayout`): painel ilustrativo à esquerda e formulário à direita, com marca adaptada para mobile

### Recuperação de senha

* Página **Esqueci minha senha**, acessível a partir do login
* Envio do e-mail cadastrado para a API, que dispara um link de redefinição
* Aviso para conferir a caixa de spam e informação de validade do link (30 minutos)
* Página **Redefinir senha**, que lê o `token` da URL (`/redefinir-senha?token=...`)
* Validações: campos obrigatórios, mínimo de 6 caracteres e senhas iguais
* Atalhos para voltar ao login ou solicitar um novo link

### Dashboard

* Cards de **receitas**, **despesas** e **saldo**, com formatação em Real (R$)
* Destaque visual de saldo positivo ou negativo
* Gráfico de barras de **movimentação mensal** (receitas x despesas) dos últimos 6 meses com transações, construído em CSS puro, com tooltip de valor em cada barra
* Painel lateral com os valores de cada mês
* Mensagem amigável quando ainda não há movimentações

### Transações

* Cadastro de receitas e despesas (descrição, valor, data, tipo e categoria)
* **Criação de nova categoria** diretamente no formulário de transação
* Edição de transações, com carregamento dos dados atuais e da lista de categorias
* Exclusão com **modal de confirmação**
* Listagem com descrição, categoria, data, tipo e valor
* **Filtro por mês**, exibindo apenas os meses que possuem transações
* Identificação visual entre receitas e despesas
* Estado vazio com atalho para cadastrar a primeira transação
* Feedback de carregamento/salvamento e mensagens de erro vindas da API

### Relatórios

* Seleção de período (padrão: ano corrente, de 01/01 a 31/12)
* Validação de data inicial maior que a final
* Cards de **entradas**, **saídas** e **saldo** do período, com a situação financeira
* **Resumo mensal** (entradas, saídas, resultado e situação de cada mês)
* **Detalhamento** das transações do período
* **Exportação para Excel** (`.xlsx`), com download nomeado `Relatorio_Financeiro_<inicio>_<fim>.xlsx`

### Interface

* Interface desenvolvida com React e CSS puro (sem bibliotecas de UI)
* Layout responsivo, adaptado para diferentes tamanhos de tela
* Barra de navegação com links para Transações, Nova transação e Relatórios
* Menu do usuário com nome, e-mail e botão de sair (fecha ao clicar fora)
* Navegação com React Router
* Feedback visual para erros, sucesso e carregamento

## Interface da aplicação

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Transações

![Transações](screenshots/transacao.png)

### Relatórios

![Relatórios](screenshots/relatorio.png)

## Rotas

| Rota | Página |
|---|---|
| `/` | Redireciona para `/login` |
| `/login` | Login |
| `/cadastro` | Cadastro de usuário |
| `/esqueci-senha` | Solicitação de redefinição de senha |
| `/redefinir-senha?token=...` | Definição da nova senha |
| `/dashboard` | Visão geral |
| `/transacoes` | Listagem, filtro e exclusão de transações |
| `/nova-transacao` | Cadastro de transação |
| `/editar-transacao/:id` | Edição de transação |
| `/relatorios` | Relatórios por período e exportação para Excel |

## Tecnologias utilizadas

### Aplicação

* React 19
* TypeScript
* Vite
* Axios
* React Router 7
* CSS
* HTML

### Qualidade, infraestrutura e deploy

* Oxlint (lint)
* Docker (build multi-stage) e Docker Compose
* Nginx (servindo o SPA em produção)
* GitHub Actions (CI/CD)
* GitHub Container Registry (GHCR)
* VPS com Caddy (HTTPS)
* Git / GitHub

## Estrutura do projeto

```text
Controle_Financeiro-Frontend/
│
├── .github/
│   └── workflows/
│       └── deploy.yml          # CI/CD: lint, build da imagem e deploy na VPS
│
├── docker/
│   └── nginx.conf              # Nginx do SPA (fallback, cache, gzip, /healthz)
│
├── public/
│
├── screenshots/
│   ├── dashboard.png
│   ├── transacao.png
│   └── relatorio.png
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── AuthLayout.tsx      # Layout das telas de acesso
│   │   ├── Navbar.tsx
│   │   └── Navbar.css
│   │
│   ├── pages/
│   │   ├── Cadastro.tsx / .css
│   │   ├── Dashboard.tsx / .css
│   │   ├── EditarTransacao.tsx
│   │   ├── EsqueciSenha.tsx
│   │   ├── Login.tsx / .css
│   │   ├── Me.tsx
│   │   ├── NovaTransacao.tsx / .css
│   │   ├── RedefinirSenha.tsx
│   │   ├── Relatorios.tsx / .css
│   │   └── Transacoes.tsx / .css
│   │
│   ├── services/
│   │   ├── api.ts              # Instância do Axios + interceptor do JWT
│   │   └── relatorioService.ts # Busca e exportação de relatórios
│   │
│   ├── App.tsx                 # Rotas
│   ├── App.css
│   ├── index.css
│   └── main.tsx
│
├── .env.example
├── .oxlintrc.json
├── DEPLOY.md                   # Guia de deploy do frontend
├── Dockerfile                  # Imagem de produção (Node → Nginx)
├── Dockerfile.dev              # Imagem de desenvolvimento (Vite com hot reload)
├── docker-compose.yml          # Ambiente local: MySQL + API + Mailpit + frontend
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Integração com o Backend

O frontend utiliza **Axios** para realizar as requisições à API. Endpoints consumidos:

```http
POST   /api/Auth/register
POST   /api/Auth/login
GET    /api/Auth/me
POST   /api/Auth/esqueci-senha
POST   /api/Auth/redefinir-senha

GET    /api/Transacoes
GET    /api/Transacoes/{id}
POST   /api/Transacoes
PUT    /api/Transacoes/{id}
DELETE /api/Transacoes/{id}

GET    /api/Categorias
POST   /api/Categorias

GET    /api/Relatorios?dataInicial=...&dataFinal=...
GET    /api/Relatorios/exportar?dataInicial=...&dataFinal=...
```

Após o login, o token JWT é armazenado no navegador e enviado nas requisições que exigem autenticação.

## Como executar o projeto

### Opção 1 — Node.js

#### Pré-requisitos

* Node.js 22+
* npm
* Git
* API do backend rodando localmente

#### Passos

```bash
# 1. Clone o repositório
git clone https://github.com/JeiSiqueira/Controle_Financeiro-Frontend.git

# 2. Entre na pasta
cd Controle_Financeiro-Frontend

# 3. Instale as dependências
npm install

# 4. Configure a URL da API (ajuste a porta conforme o "dotnet run" da API)
cp .env.example .env

# 5. Execute o projeto
npm run dev
```

Conteúdo do `.env`:

```env
VITE_API_URL=http://localhost:5015/api
```

Sem o arquivo `.env`, a aplicação usa `http://localhost:5015/api` como padrão.

A aplicação ficará disponível em `http://localhost:5173`.

### Opção 2 — Docker (ambiente completo)

Com os repositórios do backend e do frontend clonados lado a lado:

```text
Controle_Financeiro/
├── backend/    ← github.com/JeiSiqueira/Controle_Financeiro
└── frontend/   ← github.com/JeiSiqueira/Controle_Financeiro-Frontend
```

```bash
cd frontend
docker compose up --build
```

| Serviço | Endereço |
|---|---|
| Frontend (hot reload) | http://localhost:5173 |
| API / Swagger | http://localhost:5015/swagger |
| Mailpit (e-mails de recuperação de senha) | http://localhost:8025 |
| MySQL | `localhost:3307` — usuário `app` / senha `app123` |

As migrations são aplicadas pela API ao subir. Os e-mails de recuperação de senha não são enviados de verdade: ficam capturados no Mailpit.

### Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento (Vite) |
| `npm run build` | Checagem de tipos (`tsc -b`) e build de produção |
| `npm run preview` | Pré-visualiza o build de produção |
| `npm run lint` | Lint com Oxlint |

## Deploy

O deploy é automático a cada push na branch `master`, via GitHub Actions:

```text
git push (master)
   └─▶ Lint (oxlint)
   └─▶ Build da imagem Docker com a VITE_API_URL de produção
   └─▶ Push para ghcr.io/jeisiqueira/controle-financeiro-web (:sha e :latest)
   └─▶ SSH na VPS → atualiza só o container "web" → aguarda o healthcheck
```

* Em produção, o SPA é servido por **Nginx sem root** (porta 8080), com fallback para `index.html`, cache longo dos assets, gzip, cabeçalhos de segurança e endpoint `/healthz`
* O HTTPS é feito pelo **Caddy** da VPS
* Em pull requests, o workflow apenas valida (lint + build), sem deploy
* Rollback: executar o workflow manualmente informando o SHA de um commit anterior

Detalhes completos em [`DEPLOY.md`](DEPLOY.md).

## Backend

Este frontend depende da API do projeto **Controle Financeiro**, desenvolvida com:

* C#
* .NET 10
* ASP.NET Core Web API
* Entity Framework Core
* MySQL
* JWT
* Swagger / OpenAPI
* ClosedXML (exportação para Excel)
* Envio de e-mails via SMTP (recuperação de senha)

[Repositório do Backend](https://github.com/JeiSiqueira/Controle_Financeiro)

## Objetivo do projeto

Este projeto foi desenvolvido para colocar em prática conhecimentos em desenvolvimento web e construção de aplicações completas, envolvendo frontend, backend, banco de dados e infraestrutura.

Entre os principais conhecimentos aplicados estão:

* Desenvolvimento com React e TypeScript
* Consumo de APIs REST com Axios
* Autenticação JWT e fluxo de recuperação de senha
* React Router
* Gerenciamento de estado com React Hooks
* Desenvolvimento de interfaces responsivas
* Organização de componentes e páginas
* Integração entre frontend e backend
* Containerização com Docker
* CI/CD com GitHub Actions e deploy em VPS
* Git e GitHub

Desenvolvido por **Jeimili Siqueira Mendes**.
