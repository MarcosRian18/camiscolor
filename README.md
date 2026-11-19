# Camiscolor

Site front-end da ilustradora Camiscolor — React + Vite + TypeScript, arquitetura por feature.

## Rodar local

```bash
npm install
npm run dev
```

Scripts úteis:

- `npm run lint` — Oxlint
- `npm run typecheck` — TypeScript
- `npm run build` — build de produção em `dist/`
- `npm run preview` — preview do build

## Estrutura

```
src/
  app/                 # shell da aplicação e estilos globais
  features/home/       # hero + galeria
  features/site-shell/ # header/footer
  shared/              # ui, hooks, lib, types
```

## Deploy sugerido

Ainda sem deploy neste MVP. Opções free:

1. **Vercel** — importar o repo; build `npm run build`, output `dist`
2. **Cloudflare Pages** — mesmo build; framework preset Vite

CI em `.github/workflows/ci.yml` (lint → typecheck → build) roda em PR e em push para `main`.
