<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Produto: site da ilustradora **camiscolor** (Character Designer & Digital Illustrator).
- Design: **Noite de Estrelas** (`src/styles.css`) — dark-first, plum/rose/teal.
- Todo conteúdo demo em `src/data/site.ts`; páginas só leem dali.
- MVP front-only: forms zod em `src/lib/forms.ts` com sucesso demo; sem auth/pagamentos até pedido.
- Stack: TanStack Start + React 19 + Tailwind 4 + shadcn/ui.
- Deploy: Vercel (`framework: tanstack-start`, Nitro preset `vercel`).
- Imagens em `src/assets/*.jpg` (imports diretos — não usar `*.asset.json` / URLs `__l5e` fora do Lovable).

## IDs

| | |
|---|---|
| Lovable project | `18e5029a-7781-45d0-947f-26f7a57be70e` |
| Lovable preview | https://id-preview--18e5029a-7781-45d0-947f-26f7a57be70e.lovable.app |
| Vercel produção | https://camiscolor.vercel.app |
| GitHub | `MarcosRian18/camiscolor` |

## Pipeline

1. Editar localmente **ou** via Lovable MCP (`send_message` → `get_diff`).
2. `npm run ci` (lint + typecheck + build).
3. Push em `main` → GitHub Actions + deploy Vercel automático.
