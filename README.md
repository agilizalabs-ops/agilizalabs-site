# Site da Agiliza Labs

Site institucional (agilizalabs.com.br) em Astro + Tailwind, publicado como **Cloudflare Worker** (`wrangler.jsonc`):
as páginas saem prontas no build e o Worker atende o assistente com IA, a agenda e o checkout do Agiliza Express.
Cores e fonte seguem `C:\Agiliza\04_Admin\notas\agilizalabs-vault\01 Empresa\brand-book.md` (Tinta, Lima, Papel; Space Grotesk).

O visual novo (dez/2026) foi montado com a **taste-skill**: o kit dela fica copiado em `public/assets` e entra numa camada
CSS própria (`kit`), abaixo dos utilitários do Tailwind. Decisões e verificações ficam em `.taste-skill/`.

## Antes de publicar

Edite `src/config.ts`:

- `whatsapp`, `cidade`, `uf`, `cnpj`, `email`, `instagram`, `horario`: precisam ser **idênticos ao Google Perfil da Empresa** (NAP).
- `fundadores.preenchidas`: atualize a cada cliente fundador fechado.
- `projetos`: cases reais; `status: 'em desenvolvimento'` aparece como "Em produção".

## Comandos

```bash
npm install
npm run dev      # desenvolvimento em http://localhost:4321
npm run build    # gera dist/ (client = arquivos estáticos, server = Worker)
npx wrangler deploy
```

Verificação visual (taste-skill), sempre sobre o build:

```bash
node "C:/Users/Admin/.claude/skills/taste-skill/scripts/gate.mjs" dist/client/index.html --root dist/client
```

## Estrutura

- `src/pages/index.astro`: home com as 4 frentes, projetos, assistente, sobre e dúvidas.
- `src/pages/{sites,sistemas,atendimento-whatsapp,google-e-meta}.astro`: uma página por frente, todas pelo
  componente `src/components/PaginaFrente.astro`; o texto fica em `src/data/paginas.ts`.
- `src/data/frentes.ts`: as 4 frentes (menu, rodapé, home, sitemap, llms.txt e JSON-LD saem daqui).
- `src/data/conteudo.ts`: textos que também alimentam o assistente com IA.
- `src/components/visuais/`: visuais desenhados (janela com celular, conversa no WhatsApp, painel, resultado de busca);
  estilos em `src/styles/visuais.css`.
- `src/layouts/LayoutLab.astro`: cabeçalho, rodapé, SEO e JSON-LD da empresa (ProfessionalService).
  `src/layouts/Layout.astro` ainda atende o Express e a privacidade.
- `src/lib/dados-estruturados.ts`: Service, BreadcrumbList e FAQPage de cada página.
- SEO para buscas e IAs: `public/robots.txt`, `src/pages/sitemap.xml.ts`, `src/pages/llms.txt.ts`.
