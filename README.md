# ecommerce-whitelabel-frontend-admin

Projeto **Next.js (App Router) + Tailwind CSS** gerado via `create-next-app`.

## Requisitos

- Node.js 20+ (recomendado)
- npm (ou outro gerenciador)

## Rodando localmente

Instalar dependências:

```bash
npm install
```

Subir o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse `http://localhost:3000`.

## Scripts úteis

```bash
# build de produção
npm run build

# start em produção (após build)
npm run start

# lint
npm run lint
```

## Tailwind

O Tailwind já está configurado via PostCSS (veja `postcss.config.mjs`) e carregado em `src/app/globals.css`.

> Observação: no Tailwind v4, `tailwind.config.*` pode não existir por padrão (você só cria se precisar customizar).
