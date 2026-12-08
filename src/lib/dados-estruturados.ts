// Blocos JSON-LD das páginas (Schema.org). O da empresa (ProfessionalService, @id /#empresa) fica no LayoutLab.
import { site } from '../config';
import type { Frente } from '../data/frentes';
import type { Duvida } from '../data/paginas';

const empresa = { '@id': `${site.url}/#empresa` };
const areaAtendida = ['São Bento do Sul', 'Rio Negrinho', 'Campo Alegre', 'Mafra', 'Joinville'].map(
  (name) => ({ '@type': 'City', name }),
);

export function perguntasFrequentes(duvidas: Duvida[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: duvidas.map((d) => ({
      '@type': 'Question',
      name: d.p,
      acceptedAnswer: { '@type': 'Answer', text: d.r },
    })),
  };
}

export function servico(frente: Frente) {
  const url = new URL(frente.href, site.url).href;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#servico`,
    name: frente.nome,
    serviceType: frente.nome,
    description: frente.resumo,
    url,
    provider: empresa,
    areaServed: areaAtendida,
  };
}

export function trilha(frente: Frente) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: `${site.url}/` },
      { '@type': 'ListItem', position: 2, name: frente.nome, item: new URL(frente.href, site.url).href },
    ],
  };
}
