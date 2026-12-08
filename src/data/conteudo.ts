// Conteúdo da página que também é a base de conhecimento do assistente com IA.
// Mudou aqui, muda no site e no que a IA responde. O passo a passo do projeto está em paginas.ts (passosProjeto).
import { agenda } from './agenda';
import { oferta, brl, respostaPreco } from './oferta';

export const seo = [
  'Google Perfil completo, que é o que mais pesa no "perto de mim"',
  'Nome, endereço e telefone iguais no site, no Google e nas redes',
  'Dados estruturados que o Google e as IAs leem para saber o que você faz e onde',
  'Títulos e páginas com o serviço e a cidade',
  'Perguntas frequentes escritas do jeito que as pessoas pesquisam',
  'Cadastro no Google e no Bing, que alimenta a busca do ChatGPT',
  'Nota mínima de 90 no teste de velocidade do Google, no celular',
];

export const robo = [
  {
    etapa: 'Fonte oficial',
    texto: 'A prefeitura publica: "Inscrições abertas para o curso de panificação até sexta."',
  },
  { etapa: 'IA escreve', texto: 'Título, linha fina, texto próprio, categoria e tags no padrão do jornal.' },
  {
    etapa: 'Auditoria',
    texto: 'Todo número, nome e citação precisa existir no original. Se não bater, a matéria não segue.',
  },
  { etapa: 'Redação aprova', texto: 'Chega no painel como "aguardando aprovação". Nada vai ao ar sozinho.' },
];

/** Dúvidas que só a IA usa, além das da home e das frentes. */
export const duvidas = [
  {
    p: 'E se eu não gostar do que foi entregue?',
    r: 'Você pede a correção antes de aprovar. O restante do projeto só é cobrado depois que você aprova.',
  },
  {
    p: 'Por que todo projeto tem mensalidade?',
    r: `Porque projeto no ar é o começo. A partir de ${brl(oferta.mensalidadeAPartirDe)}, ela cobre manter tudo no ar, seguro e em dia, o Google Perfil revisado, um relatório de 1 página por mês e até ${oferta.alteracoesPorMes} alterações pequenas. Quem quer ir além tem horas de melhoria todo mês, de ${brl(oferta.evolucao[0])} a ${brl(oferta.evolucao[1])}.`,
  },
  {
    p: 'Faz projeto para quem trabalha sozinho?',
    r: `O foco são empresas com equipe e operação. Para quem trabalha sozinho, o Carlos avalia caso a caso na conversa, lembrando que os projetos começam em ${brl(oferta.projetoAPartirDe)}.`,
  },
  {
    p: 'Meu sobrinho faz site. Por que eu pagaria você?',
    r: 'Ele pode fazer um ótimo site. Comigo vêm junto o SEO, o Google Perfil, o prazo no contrato e alguém que continua cuidando e responde quando precisar mudar alguma coisa.',
  },
];

/** Dúvidas da home nova (4 frentes). Respostas curtas, começando pela resposta: viram FAQPage no JSON-LD. */
export const duvidasHome = [
  { p: 'Quanto custa um projeto?', r: respostaPreco },
  {
    p: 'Vejo funcionando antes de decidir?',
    r: 'Sim. Em site e automação simples, você vê uma prévia antes da proposta. Em sistema maior, o Mapa da operação traz a tela principal desenhada e clicável. E o restante do projeto só é cobrado depois que você aprova a entrega.',
  },
  {
    p: 'O que é o Mapa da operação?',
    r: `É como orço sistemas e projetos acima de ${brl(oferta.mapaAcimaDe)}: ${oferta.mapa.semanas} semanas olhando a operação por dentro, com o fluxo de hoje e o proposto, a tela principal desenhada e a proposta em 3 opções. Custa ${brl(oferta.mapa.preco)}, pago antes, e sai do valor do projeto se você fechar em até ${oferta.mapa.creditoDias} dias.`,
  },
  {
    p: 'O WhatsApp com IA pode bloquear meu número?',
    r: 'Não usamos ferramenta pirata. O atendente roda na API oficial do WhatsApp, da Meta, com mensagens aprovadas e a janela de 24 horas respeitada.',
  },
  {
    p: 'O domínio e os dados ficam no meu nome?',
    r: 'Sim. O domínio é registrado no seu nome e os dados são seus. Se um dia quiser sair, leva tudo.',
  },
  {
    p: 'Vocês garantem primeiro lugar no Google?',
    r: 'Não. Ninguém controla a posição, e quem promete está chutando. O que fazemos é o trabalho que o Google e as buscas com IA usam para escolher quem mostrar.',
  },
  {
    p: 'Atendem fora de São Bento do Sul?',
    r: `Sim. Rio Negrinho e Campo Alegre também pessoalmente; o resto do Brasil por vídeo e WhatsApp. A conversa de ${agenda.duracaoMinutos} minutos pode ser por vídeo.`,
  },
];

/** Depoimentos reais de clientes. A IA só cita o que estiver aqui; vazio, ela não cita nenhum. */
export const depoimentos: { nome: string; negocio: string; texto: string }[] = [];

/** Texto da caixa de aceite do formulário do assistente. É gravado junto com o contato, como prova do que a pessoa aceitou. */
export const textoAceite =
  'Aceito que o Carlos me chame no WhatsApp sobre o meu pedido e me lembre dele a cada 3 meses, por até 1 ano. Posso pedir para parar quando quiser.';
