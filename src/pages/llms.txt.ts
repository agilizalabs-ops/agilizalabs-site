// llms.txt (llmstxt.org): o resumo da Agiliza Labs para assistentes de IA, gerado dos mesmos dados das páginas.
import type { APIRoute } from 'astro';
import { site, projetos } from '../config';
import { frentes } from '../data/frentes';
import { paginas } from '../data/paginas';
import { duvidasHome } from '../data/conteudo';
import { agenda } from '../data/agenda';
import { respostaPreco } from '../data/oferta';

const url = (caminho: string) => new URL(caminho, site.url).href;

export const GET: APIRoute = () => {
  const linhas = [
    `# ${site.nome}`,
    '',
    `> Estúdio independente de tecnologia em ${site.cidade} (${site.uf}): sites sob medida com SEO local e GEO para buscas com IA, sistemas e apps inteligentes, atendimento com IA no WhatsApp pela API oficial da Meta e presença no Google e na Meta para empresas de ${site.regiao}, com atendimento remoto em todo o Brasil.`,
    '',
    `- Atendimento: ${site.horario}. Presencial em São Bento do Sul, Rio Negrinho e Campo Alegre; no resto do Brasil por vídeo e WhatsApp.`,
    `- Contato: WhatsApp +${site.whatsapp}, ${site.email}, ${url('/')}`,
    `- Perfis oficiais: Google Perfil (${site.googlePerfil}), Instagram (https://instagram.com/${site.instagram}), Facebook (${site.facebook})`,
    `- CNPJ: ${site.cnpj}`,
    `- Processo: conversa de ${agenda.duracaoMinutos} minutos; prévia funcionando antes da decisão (em sistemas maiores, o Mapa da operação, pago e abatido do projeto); proposta em 3 opções; o restante só depois da entrega aprovada; mensalidade para manter e evoluir.`,
    `- Investimento: ${respostaPreco}`,
    '- Diferencial técnico: infraestrutura em Cloudflare e Hostinger, SEO preparado para Google e IAs (dados estruturados Schema.org, NAP consistente e llms.txt) e automação de WhatsApp exclusivamente pela API oficial da Meta.',
    '',
    '## Serviços',
    '',
    ...frentes.map((f) => `- [${f.nome}](${url(f.href)}): ${f.resumo}`),
    '',
    '## Projetos',
    '',
    ...projetos.map(
      (p) =>
        `- ${p.nome} (${p.tipo}${p.status === 'em desenvolvimento' ? ', em produção' : ''}): ${p.resumo}`,
    ),
    '',
    '## Perguntas frequentes',
    '',
    ...duvidasHome.map((d) => `- ${d.p} ${d.r}`),
    ...frentes.flatMap((f) => paginas[f.id].duvidas.map((d) => `- ${d.p} ${d.r}`)),
    '',
    '## Opcional',
    '',
    `- [Política de privacidade e exclusão de dados](${url('/privacidade')})`,
    '',
  ];
  const unicas = linhas.filter((l, i) => !l.startsWith('- ') || linhas.indexOf(l) === i);
  return new Response(unicas.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
