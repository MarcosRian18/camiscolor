# Camiscolor — contexto para agentes

## Fonte da verdade

O produto que vamos finalizar vive no **Lovable**, não neste repo Vite.

| | Lovable (produto) | Este repo (`camiscolor`) |
|---|---|---|
| Nome no Lovable | Hue And Layout Library | — |
| Project ID | `18e5029a-7781-45d0-947f-26f7a57be70e` | — |
| Workspace | Cursor's Lovable `7df8eb888d5670458672` | — |
| Stack | TanStack Start + React 19 + Tailwind 4 + shadcn/ui | Vite + React 19 + CSS Modules |
| Design | **Noite de Estrelas** (plum / rose / teal) | Experimento *pigment studio* |
| Editor | https://lovable.dev/projects/18e5029a-7781-45d0-947f-26f7a57be70e | — |
| Preview | https://id-preview--18e5029a-7781-45d0-947f-26f7a57be70e.lovable.app | `npm run dev` |

Este clone local é um MVP paralelo / referência de arquitetura por feature. **Não misture** tokens, tipografia ou copy entre os dois sem pedido explícito.

Não é Laravel. Ignore regras de backend PHP neste projeto.

## Marca (produto Lovable)

- Nome: **camiscolor** (minúsculo na UI)
- Papel: Character Designer & Digital Illustrator
- Tom: acolhedor, artístico, anime 2D; PT-BR na interface; código em inglês
- Design system: **Noite de Estrelas** em `src/styles.css` (Lovable)
- Fontes: Unbounded (display), Manrope (body), Caveat (hand)
- Conteúdo demo centralizado em `src/data/site.ts` — páginas só leem dali

## Rotas do produto

`/` · `/sobre` · `/portfolio` · `/produtos` · `/produtos/$slug` · `/commissions` · `/contato`

Componentes de site em `src/components/site/`; shadcn em `src/components/ui/`.

## Como editar

1. Preferir o agente Lovable via MCP (`send_message`) — uma mudança clara por mensagem.
2. Conferir com `get_diff` / preview antes de declarar pronto.
3. Instruções permanentes → `set_project_knowledge` (Lovable) ou rules/skills neste Cursor.
4. Forms: validação zod em `src/lib/forms.ts`; MVP front-only (sucesso demo, sem backend/pagamentos até pedido).
5. Não editar migrations Supabase/Drizzle à mão; pedir ao Lovable.

## Pipeline (este repo GitHub)

- CI: `.github/workflows/ci.yml` → `lint` + `typecheck` + `build` (Node 22)
- Local: `npm run ci`
- Deploy alvo: **Vercel** via Git integration no repo `MarcosRian18/camiscolor`
- Config: `vercel.json` (framework Vite, output `dist`)
- Status validado: CI no GitHub em `main` = success; build local = ok
- Bloqueio atual: conta Vercel não autenticada neste ambiente (`vercel whoami` = logged out; MCP Vercel sem auth)

### Para Vercel atualizar a cada push

1. Autenticar Vercel (MCP ou `npx vercel login`)
2. Importar o repo no dashboard **ou** `npx vercel link` + conectar GitHub
3. Production branch = `main` → push em `main` redeploy automático
4. Decidir se o código deployado é este Vite **ou** o Lovable (TanStack) sincronizado no mesmo repo

### Produto Lovable → Vercel

1. No editor Lovable: Settings → conectar GitHub (sync do código TanStack)
2. Na Vercel: apontar o projeto para esse repo/branch
3. Ajustar build do TanStack Start (não usar o `vercel.json` Vite deste experimento às cegas)

## Pendências típicas para fechar

- Escolher codebase de produção (Lovable vs Vite local)
- Auth Vercel + Git integration
- Links reais de redes (hoje placeholders em `socials` no Lovable)
- Conteúdo/preços finais no lugar do demo
- Backend de formulários (encomenda/contato) quando solicitado
- Domínio custom
