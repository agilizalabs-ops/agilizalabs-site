// Tipos do runtime do Cloudflare usados pelo código do servidor.
// Por quê: os tipos globais do runtime (`wrangler types` com runtime) redefinem `Element` e `Response.json`
// do navegador e quebravam o `astro check` em todo <script> de cliente (86 erros em 08/12/2026).
// Aqui eles entram pela versão importável do @cloudflare/workers-types, sem tocar no DOM.
// `npm run generate-types` gera só o `Env` (sem runtime) a partir do wrangler.jsonc.

type D1Database = import('@cloudflare/workers-types/index').D1Database;
type D1PreparedStatement = import('@cloudflare/workers-types/index').D1PreparedStatement;
type KVNamespace<K extends string = string> = import('@cloudflare/workers-types/index').KVNamespace<K>;
type SendEmail = import('@cloudflare/workers-types/index').SendEmail;
type RateLimit = import('@cloudflare/workers-types/index').RateLimit;
type Fetcher = import('@cloudflare/workers-types/index').Fetcher;
type ScheduledController = import('@cloudflare/workers-types/index').ScheduledController;
type ExecutionContext = import('@cloudflare/workers-types/index').ExecutionContext;

/** Segredos (`npx wrangler secret put <NOME>`); não aparecem no wrangler.jsonc. Lista em `.dev.vars.example`. */
interface Env {
  ANTHROPIC_API_KEY: string;
  COBRANCA_SECRET: string;
  GOOGLE_SA_EMAIL: string;
  GOOGLE_SA_KEY: string;
  INFINITEPAY_HANDLE: string;
}

declare module 'cloudflare:workers' {
  export const env: Env;
}

declare module 'cloudflare:email' {
  export const EmailMessage: new (
    from: string,
    to: string,
    raw: string,
  ) => import('@cloudflare/workers-types/index').EmailMessage;
}
