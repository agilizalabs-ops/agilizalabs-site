// Números da oferta que o site e a IA citam. Fonte: 02_Interno/comercial/oferta-e-precos.md (v2.0, 07/12/2026).
// Mude aqui; as dúvidas, o llms.txt e o assistente seguem.

export const oferta = {
  /** Menor projeto que a Agiliza aceita hoje. */
  projetoAPartirDe: 3500,
  /** Onde fica a maioria dos projetos. */
  faixaComum: [5000, 15000] as const,
  /** Mensalidade mínima de todo projeto novo (Cuidado). */
  mensalidadeAPartirDe: 350,
  /** Sistemas e automações começam pelo Mapa; o projeto parte daqui. */
  sistemaAPartirDe: 6000,
  /** Evolução: horas de melhoria todo mês, conforme as horas. */
  evolucao: [900, 2500] as const,
  /** Alterações pequenas por mês incluídas no Cuidado. */
  alteracoesPorMes: 3,
  /** Mapa da operação: preço fixo, pago antes; abatido se o projeto fechar dentro do prazo do crédito. */
  mapa: { preco: 2000, semanas: 2, creditoDias: 30 },
  /** Projetos acima deste valor (ou que dependem de ver a operação) passam pelo Mapa. */
  mapaAcimaDe: 15000,
};

export const brl = (v: number) => `R$ ${v.toLocaleString('pt-BR')}`;

const [comumDe, comumAte] = oferta.faixaComum;

/** A resposta de "quanto custa", igual no site, no llms.txt e na IA. */
export const respostaPreco =
  `Os projetos começam em ${brl(oferta.projetoAPartirDe)}, e a maioria fica entre ${brl(comumDe)} e ${brl(comumAte)}. ` +
  `Todo projeto tem uma mensalidade, a partir de ${brl(oferta.mensalidadeAPartirDe)}, para manter e evoluir. ` +
  'O valor exato vem por escrito, em 3 opções, depois da conversa.';
