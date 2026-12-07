import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { linkWhatsApp, site } from '../../config';

export const prerender = false;

const ORIGENS = new Set(['ig', 'fb', 'wa']);

function origemDaUrl(url: URL): string {
  const o = (url.searchParams.get('o') ?? '').toLowerCase().trim();
  return ORIGENS.has(o) ? o : 'direto';
}

function diaBrasilia(): string {
  return new Date(Date.now() - 3 * 3_600_000).toISOString().slice(0, 10);
}

async function registrarClique(origem: string, acao: string) {
  try {
    if (!env?.DB) return;
    await env.DB.prepare(
      `INSERT INTO links_contagem (pagina, dia, origem, acao, total)
       VALUES ('links', ?, ?, ?, 1)
       ON CONFLICT(pagina, dia, origem, acao) DO UPDATE SET total = total + 1`,
    )
      .bind(diaBrasilia(), origem, acao)
      .run();
  } catch (erro) {
    console.error('[links_contagem]', erro);
  }
}

function mensagemWhatsApp(origem: string): string {
  if (origem === 'ig') return 'Oi! Vim pelo Instagram da Agiliza Labs e quero conversar sobre um projeto.';
  if (origem === 'fb') return 'Oi! Vim pelo Facebook da Agiliza Labs e quero conversar sobre um projeto.';
  return 'Oi! Vim pela página de links da Agiliza Labs e quero conversar sobre um projeto.';
}

function vCardAgiliza(): string {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Lisboa;Carlos Miguel;;;',
    'FN:Carlos · Agiliza Labs',
    'ORG:Agiliza Labs',
    'TITLE:Fundador',
    `TEL;TYPE=CELL,VOICE,WHATSAPP:+${site.whatsapp}`,
    `EMAIL;TYPE=WORK,INTERNET:${site.email}`,
    `URL:${site.url}`,
    `ADR;TYPE=WORK:;;;${site.cidade};${site.uf};;Brasil`,
    `NOTE:CNPJ ${site.cnpj} · Sites, atendimento com IA no WhatsApp, sistemas sob medida e presença no Google e na Meta.`,
    'END:VCARD',
    '',
  ].join('\r\n');
}

function resolverDestino(destino: string, origem: string): string | null {
  switch (destino) {
    case 'whatsapp':
      return linkWhatsApp(mensagemWhatsApp(origem));
    case 'diagnostico':
      return '/#contato';
    case 'sites':
    case 'precos':
      return '/sites';
    case 'whatsapp-ia':
      return '/atendimento-whatsapp';
    case 'sistemas':
      return '/sistemas';
    case 'google-meta':
      return '/google-e-meta';
    case 'trabalhos':
      return '/#projetos';
    case 'google':
      return site.googlePerfil;
    case 'instagram':
      return `https://instagram.com/${site.instagram}`;
    case 'facebook':
      return site.facebook;
    case 'site':
    case 'fundadores':
      return '/';
    default:
      return null;
  }
}

const ACOES_BEACON = new Set(['diagnostico', 'visita', 'ficha']);

export const POST: APIRoute = async ({ params, url }) => {
  const destino = (params.destino ?? '').toLowerCase().trim();
  if (!ACOES_BEACON.has(destino) && !resolverDestino(destino, 'direto') && destino !== 'contato') {
    return new Response(null, { status: 404 });
  }
  await registrarClique(origemDaUrl(url), destino);
  return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
};

export const GET: APIRoute = async ({ params, url }) => {
  const destino = (params.destino ?? '').toLowerCase().trim();
  const origem = origemDaUrl(url);

  if (destino === 'contato') {
    await registrarClique(origem, 'contato');
    return new Response(vCardAgiliza(), {
      status: 200,
      headers: {
        'Content-Type': 'text/vcard; charset=utf-8',
        'Content-Disposition': 'attachment; filename="agiliza-labs.vcf"',
        'Cache-Control': 'no-store',
      },
    });
  }

  const alvo = resolverDestino(destino, origem);
  if (!alvo) {
    return Response.redirect(new URL('/links', url), 302);
  }

  await registrarClique(origem, destino);
  const location = alvo.startsWith('http') ? alvo : new URL(alvo, url).toString();
  return new Response(null, {
    status: 302,
    headers: {
      Location: location,
      'Cache-Control': 'no-store',
    },
  });
};
