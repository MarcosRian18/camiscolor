---
name: camis-lovable
description: Itera o site Camiscolor pelo Lovable MCP (edits, conteúdo, preview). Use when the user asks to change Camis/camiscolor no Lovable, portfólio, commissions, produtos, design Noite de Estrelas, ou finalizar o site da ilustradora.
---

# Camiscolor via Lovable

## IDs

- Workspace: `7df8eb888d5670458672` (Cursor's Lovable)
- Project: `18e5029a-7781-45d0-947f-26f7a57be70e`
- Editor: https://lovable.dev/projects/18e5029a-7781-45d0-947f-26f7a57be70e
- Preview: https://id-preview--18e5029a-7781-45d0-947f-26f7a57be70e.lovable.app

## Fluxo

1. `get_project` se precisar confirmar estado / `preview_url`.
2. Mudança visual ou de produto ambígua → `send_message` com `plan_mode=true`.
3. `send_message` com **uma** mudança: rota/seção + elemento + estado final.
4. `get_message` até terminal; depois `get_diff` (e `read_source_code_file` se o diff não bastar).
5. Entregar o que mudou + link do preview.

## Onde mexer

| Objetivo | Onde |
|---|---|
| Textos, preços, obras, socials | `src/data/site.ts` |
| Tokens / tema | `src/styles.css` |
| Shell (header/footer) | `src/components/site/*` |
| Páginas | `src/routes/*` |
| Validação de forms | `src/lib/forms.ts` |
| Regras | `AGENTS.md` + Lovable project knowledge |

Este repo GitHub/Vercel **é** o app Noite de Estrelas. Deploy: push em `main` → https://camiscolor.vercel.app. Se editar só no Lovable, sincronize o código de volta a este repo antes do deploy.

## Regras de pedido

- Preferir resultado (“o CTA do hero leva a `/commissions`”) a lista de passos.
- Manter design **Noite de Estrelas** (não o tema pigment do repo Vite local).
- Copy em pt-BR; marca **camiscolor** em minúsculas na UI.
- Não inventar backend/auth/Stripe até o usuário pedir.
- Conteúdo demo: avisar quando algo ainda é placeholder (links sociais, preços).

## Conteúdo vs layout

- Trocar arte/preço/texto → pedir update em `site.ts` (e assets se houver upload).
- Mudar layout/componente → apontar a rota e o bloco (ex.: grid de featured na home).
