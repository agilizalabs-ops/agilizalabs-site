# Handoff — site-agiliza (`agilizalabs.com.br`)

**Data:** 06/12/2026
**Origem:** Antigravity (revisão + lapidação visual e SEO/GEO sobre a reformulação de 04/12 do Claude Code)
**Próximo agente:** Claude Code ou Antigravity

## 1. O que foi feito e validado
- **Identidade unificada (`tema="void"`):**
  - `src/components/PaginaFrente.astro` migrado para `LayoutLab tema="void"` com 4 capítulos (`01` hero petróleo/void, `02` lista numerada + palco petróleo, `03` faixa editorial papel `ground-inverse` com processo + retrato do Carlos, `04` dúvidas em 2 colunas + cards de navegação para as outras 3 frentes) + fechamento noturno com estrelas e aurora (`05 · Próximo passo`).
  - `src/pages/privacidade.astro` migrada do antigo `Layout.astro` para `LayoutLab tema="void"`, sem a seção antiga do Agiliza Express, com disclosure da API Oficial do WhatsApp e âncora `#exclusao` para a revisão da Meta.
  - `src/styles/experiencia.css`: corrigido o bug do menu mobile na home (`backdrop-filter` em `.nav` criava containing block e prendia a gaveta `position: fixed` na barra de 72px; desligado em `.nav.is-open`) + estilos `void` de palcos, vitrines, chat embutido escuro (`.palco--chat-void`) e privacidade.
  - `src/pages/sites.astro`, `src/pages/atendimento-whatsapp.astro`, `src/pages/google-e-meta.astro`: ajustados para `visual-claro` sobre palcos petróleo e `.palco--chat-void` no chat ao vivo.
  - `src/components/ChatAgiliza.astro`: adicionado `role="status"` (`data-status-envio`) no formulário de envio.
- **Limpeza do Agiliza Express e contador de vagas:**
  - `src/layouts/LayoutLab.astro`: trocado o card `/express` do menu por `Trabalhos em produção` (`/#projetos`), removido `/express` do rodapé, centralizada inicialização de `iniciarPoeira()` e `iniciarAurora()` para todas as páginas `void`, e adicionados Facebook e Google Perfil em `sameAs` + Mafra e Joinville em `areaServed`.
  - `src/components/capitulos/Abertura.astro`: removido o contador `"6 vagas no Programa Fundadores"`, substituído por `"Agenda aberta · resposta no WhatsApp em até 4h úteis"`.
  - `src/pages/express/index.astro`: substituído por redirecionamento `301` para `/sites`.
  - `src/data/paginas.ts`, `src/data/conteudo.ts`, `src/pages/llms.txt.ts`, `src/pages/sitemap.xml.ts`, `src/lib/dados-estruturados.ts` e `src/config.ts`: removidas referências ao Express e completados NAP/cidades/perfis oficiais.
- **Validação executada:**
  - `npm run build` passou limpo (`6.38s`).
  - Inspeção real no navegador (`1440x900` e `390x844`): 0 erros de console, menu mobile da home abrindo limpo, `/sites`, `/sistemas`, `/atendimento-whatsapp` (com contraste do chat escuro corrigido e revalidado), `/google-e-meta`, `/privacidade` (`#exclusao`), redirect `/express` → `/sites` e 0 overflow horizontal no celular.

## 2. Pendente (decisão do Carlos antes do deploy)
- Revisar o `git diff` completo no repositório `site-agiliza` (incluindo o trabalho anterior de 04/12) e fazer o commit/push para `origin`.
- Retrato editorial do Carlos (conforme seção 4 de `docs/redesign-digital-craftsmanship.md`, se quiser substituir `src/assets/carlos.jpg` a partir de foto real).
- Confirmar se `src/pages/express/termos.astro` e `src/pages/express/enviar/[codigo].astro` seguem ativos só para eventuais contratos antigos ou se serão removidos após desligamento definitivo.
- Deploy final na Cloudflare (`npx wrangler deploy`) quando aprovado.

## 3. Skills sugeridas para a próxima sessão
- `revisao-codigo` (revisão em 2 eixos antes do commit/deploy)
- `seo-performance-audit` (conferência final pós-deploy no Search Console e Bing)
- `reflexo` (caso o Carlos aponte qualquer ajuste visual ou de copy)
