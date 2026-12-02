# Deploy — Controle Financeiro (Frontend)

Frontend React + Vite servido por Nginx em produção:
**https://controlefinanceiro.jeimilimendes.com.br**

> O guia completo de produção (VPS, DNS, Caddy, banco, secrets, backup) está no
> [`DEPLOY.md` do repositório da API](https://github.com/JeiSiqueira/Controle_Financeiro/blob/main/DEPLOY.md).
> Aqui fica o que é específico do frontend.

---

## 1. Arquivos Docker

| Arquivo | Função |
|---|---|
| `Dockerfile` | Build multi-stage: Node 22 gera o `dist/` → Nginx sem root (porta 8080) serve o SPA |
| `docker/nginx.conf` | SPA com fallback para `index.html`, cache longo em `/assets`, gzip, `/healthz` |
| `Dockerfile.dev` | Imagem de desenvolvimento (Vite com hot reload) |
| `docker-compose.yml` | Ambiente **local** completo: MySQL + API + frontend |
| `.github/workflows/deploy.yml` | Lint, build da imagem, push no GHCR e deploy na VPS a cada push na `master` |
| `.env.example` | Modelo da variável `VITE_API_URL` |

### URL da API

O frontend lê a URL da API de `VITE_API_URL` (com `/api` no final), embutida **no build** pelo Vite.
Sem a variável, usa `http://localhost:5015/api`.

| Ambiente | `VITE_API_URL` |
|---|---|
| Local (`npm run dev` ou Docker) | `http://localhost:5015/api` |
| Produção (definida no workflow) | `https://api-controlefinanceiro.jeimilimendes.com.br/api` |

---

## 2. Rodando localmente com Docker

Pré-requisito: Docker Desktop e os dois repositórios clonados lado a lado:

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
| MySQL | `localhost:3307` — usuário `app` / senha `app123` |

As migrations são aplicadas pela API ao subir. Alterações em `src/` aparecem na hora no navegador.

```bash
docker compose logs -f api     # logs da API
docker compose down            # para tudo (mantém o banco)
docker compose down -v         # para tudo e APAGA o banco local
```

> Use este compose **ou** o `docker-compose.yml` do backend, não os dois ao mesmo tempo
> (ambos usam as portas 5015 e 3307).

### Testar a imagem de produção na sua máquina

```bash
docker build --target final -t controle-financeiro-web .
docker run --rm -p 8080:8080 controle-financeiro-web
# http://localhost:8080 (aponta para a API em http://localhost:5015/api)
```

---

## 3. Deploy em produção

```text
git push (master)
   └─▶ Lint (oxlint)
   └─▶ Build da imagem com VITE_API_URL de produção
   └─▶ Push: ghcr.io/jeisiqueira/controle-financeiro-web:<sha> e :latest
   └─▶ SSH na VPS → ~/controlefinanceiro → troca só o container "web" → espera "healthy"
```

Na VPS, o container `web` entra na rede `edge` com o alias `controlefinanceiro-web`, e o Caddy do
portfólio entrega `https://controlefinanceiro.jeimilimendes.com.br` para ele.

### Pré-requisitos (uma vez só)

1. **DNS** no Registro.br: `A controlefinanceiro → 187.53.96.201`.
2. **Deploy da API feito antes**: ele cria `~/controlefinanceiro/docker-compose.prod.yml`.
3. **Caddyfile do portfólio** com o bloco `controlefinanceiro.{$DOMAIN}`.
4. **Secrets** neste repositório (Settings → Secrets and variables → Actions):

| Secret | Valor |
|---|---|
| `VPS_HOST` | `187.53.96.201` |
| `VPS_USER` | usuário de deploy (o mesmo do portfólio) |
| `VPS_SSH_KEY` | chave privada SSH (a mesma do portfólio) |
| `VPS_PORT`, `VPS_FINGERPRINT` | opcionais |

### Publicar

```bash
git push origin master
```

Acompanhe na aba **Actions**. Em pull requests o workflow só valida (lint + build), sem deploy.

### Rollback

Actions → **Deploy Frontend** → **Run workflow** → informe no campo `tag` o SHA de um commit anterior.

### Verificar

```bash
curl -I https://controlefinanceiro.jeimilimendes.com.br           # HTTP/2 200
curl https://controlefinanceiro.jeimilimendes.com.br/healthz      # ok
```

Na VPS:

```bash
cd ~/controlefinanceiro
docker compose -f docker-compose.prod.yml ps web
docker compose -f docker-compose.prod.yml logs -f web
```

---

## 4. Problemas comuns

| Sintoma | Causa provável / solução |
|---|---|
| Tela abre, mas login dá **erro de rede/CORS** | A API não está no ar ou a origem não está em `Cors__Origins` da API. Teste `https://api-controlefinanceiro.jeimilimendes.com.br/api/health`. |
| Frontend chama `localhost:5015` em produção | A imagem foi gerada sem `VITE_API_URL`. Rode o workflow de novo (ele passa o build-arg). |
| **404** ao recarregar uma página interna | O `nginx.conf` faz fallback para `index.html`; confira se a imagem usa `docker/nginx.conf`. |
| Deploy falha: `docker-compose.prod.yml não existe` | Faça primeiro o deploy da API. |
| **502** no domínio | O container `web` não está rodando ou não está na rede `edge`: `docker network inspect edge`. |
| Build falha com `Invalid empty selector` | Erro de sintaxe em algum `.css` (chave `}` sobrando ou faltando). Rode `npm run build` localmente. |
