// Estudos de caso da home (capítulo 04). Só fatos que dá para conferir no próprio projeto:
// nenhum número de resultado, nenhum depoimento. Mudou um projeto, muda aqui.
import type { ImageMetadata } from 'astro';
import novafm from '../assets/projetos/casos/novafm.png';
import serra from '../assets/projetos/casos/serra.png';
import salvados from '../assets/projetos/casos/salvados.png';
import superfm from '../assets/projetos/casos/superfm.png';
import portal from '../assets/projetos/casos/portal.png';
import asp from '../assets/projetos/casos/asp.png';

export type StatusCaso = 'no ar' | 'em produção' | 'prévia';

export interface Caso {
  id: string;
  nome: string;
  tipo: string;
  status: StatusCaso;
  link: string;
  /** Endereço como aparece na barra do navegador. */
  endereco: string;
  tela: ImageMetadata;
  contexto: string;
  desafio: string;
  solucao: string;
  funcoes: string[];
}

/** Casos com tela, na ordem em que aparecem. */
export const casos: Caso[] = [
  {
    id: 'novafm',
    nome: 'Nova FM 87,5',
    tipo: 'Site e app Android',
    status: 'no ar',
    link: 'https://novafmsbs.com.br',
    endereco: 'novafmsbs.com.br',
    tela: novafm,
    contexto: 'Rádio de São Bento do Sul, ouvida na cidade e por quem mora longe dela.',
    desafio:
      'Levar a programação ao vivo, as promoções e os anunciantes para o celular, sem depender de uma rede social.',
    solucao: 'Site próprio com o player sempre à mão e um aplicativo Android com a mesma marca.',
    funcoes: [
      'Player ao vivo',
      'Programação',
      'Promoções pelo WhatsApp',
      'Página para anunciantes',
      'App Android',
    ],
  },
  {
    id: 'asp',
    nome: 'ASP São Bento do Sul',
    tipo: 'Portal institucional',
    status: 'no ar',
    link: 'https://aspsbs.com.br',
    endereco: 'aspsbs.com.br',
    tela: asp,
    contexto: 'Associação dos Servidores Públicos Municipais de São Bento do Sul, fundada em 1979.',
    desafio:
      'Reunir 107 estabelecimentos conveniados, eventos, notícias e o pré-cadastro de novos sócios num site rápido no celular.',
    solucao:
      'Portal com busca de convênios por categoria e bairro, favoritos salvos no aparelho, simulador de mensalidade e pré-cadastro on-line.',
    funcoes: [
      'Busca de 107 convênios',
      'Filtros por categoria e bairro',
      'Meus favoritos',
      'Simulador de mensalidade',
      'Pré-cadastro on-line',
      'Acessibilidade e contraste',
    ],
  },
  {
    id: 'serra',
    nome: 'Vem pra Serra',
    tipo: 'Guia turístico',
    status: 'prévia',
    link: 'https://vempraserra-previa.agilizalabs.workers.dev/',
    endereco: 'vempraserra-previa.agilizalabs.workers.dev',
    tela: serra,
    contexto: 'As 14 cidades do Planalto Norte catarinense reunidas num guia só.',
    desafio:
      'Mostrar a região inteira de um jeito que ajude o visitante a decidir para onde ir e quanto tempo leva.',
    solucao:
      'Um mapa de satélite em 3D com busca, tempo de carro entre as cidades e um roteiro montado pelo próprio visitante.',
    funcoes: ['Mapa de satélite em 3D', 'Busca', 'Tempo de carro', 'Meu roteiro'],
  },
  {
    id: 'salvados',
    nome: 'Salvados',
    tipo: 'Loja on-line',
    status: 'prévia',
    link: 'https://salvados-previa.agilizalabs.workers.dev/previa/#/',
    endereco: 'salvados-previa.agilizalabs.workers.dev',
    tela: salvados,
    contexto: 'Produtos de leilão conferidos em Jaraguá do Sul e vendidos com retirada no local.',
    desafio:
      'Vender peça a peça, cada uma num estado diferente, sem que o cliente se surpreenda na retirada.',
    solucao: 'Catálogo organizado por container, com a condição de cada peça, carrinho e grupo de ofertas.',
    funcoes: [
      'Containers como categorias',
      'Condição de cada peça',
      'Carrinho',
      'Grupo de ofertas',
      'Retirada no local',
    ],
  },
  {
    id: 'superfm',
    nome: 'Super FM 89,1',
    tipo: 'Site de rádio',
    status: 'prévia',
    link: 'https://superfm-previa.agilizalabs.workers.dev/',
    endereco: 'superfm-previa.agilizalabs.workers.dev',
    tela: superfm,
    contexto: 'Rádio de Papanduva, no ar desde 2006.',
    desafio: 'Dar à rádio um endereço próprio onde o ouvinte escuta, participa e encontra a programação.',
    solucao: 'Site com player, programação, promoções e o "Alô pro estúdio" direto no WhatsApp.',
    funcoes: ['Player ao vivo', 'Programação', 'Pedidos pelo WhatsApp', 'Anuncie'],
  },
];

/** Uma obra do hall do capítulo 04: o projeto com tela, emoldurado. O texto é a solução do caso ou o resumo. */
export interface Obra {
  id: string;
  nome: string;
  tipo: string;
  status: StatusCaso;
  link: string;
  tela: ImageMetadata;
  texto: string;
}

/** O hall, na ordem do passeio: entregues primeiro, prévias depois. */
export const obras: Obra[] = [
  { ...pegar('novafm'), texto: solucaoDe('novafm') },
  {
    id: 'portal',
    nome: 'Portal de notícias da Nova FM',
    tipo: 'Portal de notícias',
    status: 'no ar',
    link: 'https://portalnovafmsbs.com.br',
    tela: portal,
    texto: 'Editorias, busca, player da rádio integrado e espaço para anunciantes.',
  },
  { ...pegar('asp'), texto: solucaoDe('asp') },
  { ...pegar('serra'), texto: solucaoDe('serra') },
  { ...pegar('salvados'), texto: solucaoDe('salvados') },
  { ...pegar('superfm'), texto: solucaoDe('superfm') },
];

function pegar(id: string) {
  const c = casos.find((x) => x.id === id)!;
  return { id: c.id, nome: c.nome, tipo: c.tipo, status: c.status, link: c.link, tela: c.tela };
}

function solucaoDe(id: string) {
  return casos.find((x) => x.id === id)!.solucao;
}

/** Projetos sem tela no hall: lista compacta. */
export const outrosCasos: {
  nome: string;
  tipo: string;
  status: StatusCaso;
  resumo: string;
  link?: string;
}[] = [
  {
    nome: 'Jornal Liberdade',
    tipo: 'Automação com IA',
    status: 'no ar',
    resumo: 'Robô que lê os sites oficiais e escreve a matéria; a redação aprova antes de publicar.',
  },
  {
    nome: 'LC Pinturas e Reformas',
    tipo: 'Site bilíngue',
    status: 'em produção',
    resumo: 'Português e espanhol, portfólio de obras e pedido de orçamento guiado.',
    // Sem link enquanto o endereço mostra o site antigo, que não é da Agiliza.
  },
];

export const rotuloStatus: Record<StatusCaso, string> = {
  'no ar': 'No ar',
  'em produção': 'Em produção',
  prévia: 'Prévia demonstrativa',
};
