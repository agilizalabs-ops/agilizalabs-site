# Site da Agiliza Labs — instruções para agentes

Fonte única para Claude, Antigravity e qualquer outro agente; `CLAUDE.md` só importa este arquivo. Padrão de código: `C:\Agiliza\.agents\skills\prisma\references\codigo-para-agentes.md`.

## O que é

Site institucional (agilizalabs.com.br) em Astro + Tailwind, publicado como **Cloudflare Worker** `agilizalabs-site`. As páginas saem prontas no build; o Worker atende o assistente com IA, a agenda, os pagamentos e o Agiliza Express (arquivado, páginas ainda no ar).

## Arquitetura

- `src/data/`: textos e números. **Fonte única**: preços em `oferta.ts`, frentes em `frentes.ts`, páginas de frente em `paginas.ts`, dúvidas em `conteudo.ts`, agenda em `agenda.ts`. NAP, contatos e modelo de IA em `src/config.ts` e `wrangler.jsonc` (`vars`).
- `src/pages/`: rotas. As 4 frentes usam `components/PaginaFrente.astro`; `api/` são os endpoints do Worker; `llms.txt.ts` e `sitemap.xml.ts` saem dos dados.
- `src/lib/chat/`: assistente (`conhecimento.ts` monta o prompt a partir de `src/data`, `assistente.ts` chama a API, `banco.ts` grava no D1, `avisos.ts` manda e-mail).
- `src/lib/agenda/`: horários livres e Google Agenda. `src/lib/` (raiz): cobrança, InfinitePay, Express, JSON-LD.
- `src/layouts/LayoutLab.astro`: layout do site atual (SEO, JSON-LD da empresa). `Layout.astro` só atende Express e privacidade.
- `src/worker.ts`: entrada do Worker (Astro + rotinas agendadas). `migrations/`: D1, aplicar com `npx wrangler d1 migrations apply agilizalabs-chat --remote`.
- `test/`: Vitest para as regras (preços, prompt do assistente).

## Comandos

- `npm run dev`: desenvolvimento em http://localhost:4321 (`astro dev --background` para segundo plano).
- `npm run check`: Prettier, `astro check`, testes e build. Rode antes de dizer que terminou.
- `npm run format`: formata tudo.
- Deploy: `npm run build` e `npx wrangler deploy` (manual, sem CI).
- Verificação visual da taste-skill, sobre o build: `node "C:/Users/Admin/.claude/skills/taste-skill/scripts/gate.mjs" dist/client/index.html --root dist/client`.

## Pegadinhas

- Tipos do Cloudflare: `npm run generate-types` gera só o `Env` (sem runtime). Os tipos do runtime entram por `src/cloudflare.d.ts`; os globais quebravam o DOM do navegador no `astro check`. Segredo novo entra em `src/cloudflare.d.ts` e em `.dev.vars.example`.
- O kit da taste-skill fica em `public/assets` (fora do Prettier), entra numa camada CSS `kit` e é minificado no build por `scripts/minificar-assets.mjs`.
- NAP de `src/config.ts` precisa ser idêntico ao Google Perfil da Empresa.
- Antes de mexer, veja `docs/handoff.md` (o Antigravity também trabalha aqui) e `LICOES.md`.
