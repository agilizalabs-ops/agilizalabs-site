// Texto das páginas de cada frente (/sites, /sistemas, /atendimento-whatsapp, /google-e-meta).
// Sem tabela de preço: a faixa vem das dúvidas (src/data/oferta.ts) e o valor exato sai por escrito depois da conversa.
// As dúvidas viram FAQPage no JSON-LD.
import type { Frente } from './frentes';
import { agenda } from './agenda';
import { oferta, brl } from './oferta';

export interface Item {
  nome: string;
  texto: string;
}
export interface Duvida {
  p: string;
  r: string;
}
export interface PaginaFrente {
  titulo: string;
  descricao: string;
  kicker: string;
  /** Até 45 caracteres: cabe em três linhas no hero split. */
  h1: string;
  lead: string;
  entrega: { id?: string; h2: string; intro: string; itens: Item[] };
  duvidas: Duvida[];
}

/** O caminho de todo projeto, igual nas quatro frentes (e na IA). Posicionamento de 07/12/2026. */
export const passosProjeto: Item[] = [
  {
    nome: `Conversa de ${agenda.duracaoMinutos} minutos`,
    texto:
      'Por vídeo, pessoalmente ou no WhatsApp. Você conta onde a empresa trava, e a gente já fala de valores.',
  },
  {
    nome: 'Você vê funcionando antes de decidir',
    texto: `Em site e automação simples, eu mostro uma prévia. Em sistema maior, faço o Mapa da operação: ${oferta.mapa.semanas} semanas olhando a rotina por dentro, com a tela principal desenhada.`,
  },
  {
    nome: 'Proposta em 3 opções',
    texto: 'Escopo, valor, prazo e mensalidade por escrito. Você escolhe, e com a entrada a produção começa.',
  },
  {
    nome: 'No ar, e eu continuo junto',
    texto:
      'O restante só é cobrado depois que você aprova a entrega. Depois, a mensalidade mantém tudo no ar e evoluindo, com suporte em até 4 horas úteis.',
  },
];

export const paginas: Record<Frente['id'], PaginaFrente> = {
  sites: {
    titulo: 'Criação de sites em São Bento do Sul | Agiliza Labs',
    descricao:
      'Sites sob medida em São Bento do Sul (SC): rápidos no celular, com SEO local, Google Perfil e dados estruturados que o Google e as buscas com IA leem.',
    kicker: 'No ar em até 1 dia útil depois da aprovação',
    h1: 'Sites sob medida em São Bento do Sul',
    lead: 'Rápidos no celular, achados no Google e lidos pelas buscas com IA. Você vê a prévia funcionando antes de decidir.',
    entrega: {
      h2: 'O que entra em todo site da Agiliza',
      intro: 'Feito do zero para a sua empresa, sem modelo pronto, e preparado para ser encontrado.',
      itens: [
        {
          nome: 'Design sob medida',
          texto:
            'Layout pensado para o seu cliente e para o botão que importa: WhatsApp, orçamento ou agenda.',
        },
        {
          nome: 'Velocidade no celular',
          texto: 'Nota mínima de 90 no teste de velocidade do Google, no celular.',
        },
        {
          nome: 'SEO local',
          texto: 'Títulos com o serviço e a cidade, Google Perfil completo e cadastro no Google e no Bing.',
        },
        {
          nome: 'Pronto para as buscas com IA',
          texto: 'Dados estruturados e respostas claras que o Google, o ChatGPT e o Gemini conseguem citar.',
        },
        {
          nome: 'Domínio e código seus',
          texto: 'O endereço .com.br fica no seu nome. Se um dia quiser sair, leva tudo.',
        },
      ],
    },
    duvidas: [
      {
        p: 'Quanto custa um site?',
        r: `Um site institucional começa em ${brl(oferta.projetoAPartirDe)}, com mensalidade a partir de ${brl(oferta.mensalidadeAPartirDe)} para manter no ar, cuidar do Google Perfil e fazer pequenas alterações. O valor exato vem por escrito, em 3 opções, depois da conversa.`,
      },
      {
        p: 'E se eu não gostar do layout do site?',
        r: 'Você pede uma correção antes de aprovar. O restante só é cobrado depois que você clica em "Aprovar".',
      },
      {
        p: 'Vocês garantem primeiro lugar no Google?',
        r: 'Não. Ninguém controla a posição, e quem promete está chutando. O que fazemos é o trabalho que o Google e as buscas com IA usam para escolher quem mostrar.',
      },
      {
        p: 'Em quanto tempo o site fica pronto?',
        r: 'O prazo vem por escrito na proposta conforme o escopo. Depois que você aprova a prévia funcionando, o site entra no ar em até 1 dia útil.',
      },
      {
        p: 'O site já vem pronto para o Google e para as IAs?',
        r: 'Sim. Títulos com o serviço e a cidade, dados estruturados, sitemap e cadastro no Google e no Bing, que alimenta a busca do ChatGPT.',
      },
      {
        p: 'Consigo mudar textos e fotos depois?',
        r: `Sim. A mensalidade inclui até ${oferta.alteracoesPorMes} alterações pequenas por mês, pedidas pelo WhatsApp, com resposta em até 4 horas úteis.`,
      },
    ],
  },
  sistemas: {
    titulo: 'Sistemas, apps e automações com IA | Agiliza Labs',
    descricao:
      'Sistemas web, apps Android e robôs com IA feitos sob medida em São Bento do Sul (SC) para tirar trabalho repetido da rotina da sua empresa.',
    kicker: 'Robô de notícias e app Android em produção',
    h1: 'Sistemas, apps e automações sob medida',
    lead: 'Painéis, apps e robôs com IA que tiram trabalho repetido da rotina. Uma pessoa aprova o que importa, e você vê funcionando antes de decidir.',
    entrega: {
      h2: 'O que a Agiliza Labs automatiza na sua empresa',
      intro: 'Começa pelo trabalho que mais toma tempo da equipe e cresce aos poucos.',
      itens: [
        {
          nome: 'Painéis e sistemas internos',
          texto:
            'Pedidos, cadastro, agenda e estoque num lugar só, no navegador do computador ou do celular.',
        },
        {
          nome: 'Apps Android',
          texto: 'Como o app da Nova FM: rádio ao vivo, notícias, programação e prêmios na mão do ouvinte.',
        },
        {
          nome: 'Robôs com IA',
          texto: 'Leem, resumem e preparam o trabalho repetido; a equipe revisa e aprova antes de sair.',
        },
        {
          nome: 'Integrações',
          texto: 'Planilhas, WhatsApp, e-mail e os sistemas que a empresa já usa, conversando entre si.',
        },
      ],
    },
    duvidas: [
      {
        p: 'O sistema fica meu?',
        r: 'Sim. O código e os dados são da sua empresa. Se um dia quiser outro fornecedor, leva tudo.',
      },
      {
        p: 'O sistema com IA publica ou envia sozinho?',
        r: 'Só se você quiser. No padrão, a IA prepara e uma pessoa da equipe aprova, como no robô de notícias do Jornal Liberdade.',
      },
      {
        p: 'Funciona no celular?',
        r: 'Sim. Os painéis abrem no navegador do computador e do celular; quando faz sentido, o sistema vira app Android, como o da Nova FM.',
      },
      {
        p: 'Dá para integrar com o que eu já uso?',
        r: 'Na maioria dos casos, sim: planilhas, WhatsApp, e-mail e sistemas com API. Na conversa vemos o que a sua empresa usa hoje.',
      },
      {
        p: 'Onde o sistema fica hospedado?',
        r: 'Na Cloudflare ou na Hostinger, conforme o projeto. Você não precisa ter servidor.',
      },
      {
        p: 'Como sai o orçamento de um sistema?',
        r: `Pelo Mapa da operação: em ${oferta.mapa.semanas} semanas eu acompanho a rotina por dentro e entrego o fluxo de hoje e o proposto, a tela principal desenhada e a proposta em 3 opções. O Mapa custa ${brl(oferta.mapa.preco)}, pago antes, e sai do valor do projeto se você fechar em até ${oferta.mapa.creditoDias} dias. O documento fica com você de qualquer jeito.`,
      },
      {
        p: 'Quanto custa um sistema?',
        r: `Os sistemas começam em ${brl(oferta.sistemaAPartirDe)}, pagos em 3 etapas conforme as entregas, com mensalidade para manter e evoluir. O prazo fica no contrato, e você acompanha cada entrega por um link.`,
      },
    ],
  },
  whatsapp: {
    titulo: 'Atendimento com IA no WhatsApp, API oficial | Agiliza Labs',
    descricao:
      'Atendente com IA no WhatsApp pela API oficial da Meta, para empresas de São Bento do Sul e região: responde, agenda e passa a conversa para uma pessoa quando precisa.',
    kicker: 'Responde 24 horas, na API oficial da Meta',
    h1: 'Atendimento com IA no WhatsApp da empresa',
    lead: 'Responde preço, horário e dúvidas na hora, agenda e passa a conversa para você quando precisa de gente. Feito em São Bento do Sul para a rotina da sua empresa.',
    entrega: {
      id: 'assistente',
      h2: 'Teste agora o atendente da Agiliza Labs',
      intro: 'Este é o atendente do nosso site, com o mesmo cérebro que vai para o WhatsApp da sua empresa.',
      itens: [
        {
          nome: 'Responde a qualquer hora',
          texto: 'Com o que você ensinou: serviços, preços, horários e regras da casa.',
        },
        { nome: 'Agenda e lembra', texto: 'Marca o horário e avisa o cliente antes, para ninguém esquecer.' },
        {
          nome: 'Passa para uma pessoa',
          texto:
            'Quando o cliente pede alguém ou o assunto foge do combinado, a conversa vai para a equipe com o histórico.',
        },
        {
          nome: 'Dentro das regras da Meta',
          texto: 'Mensagens aprovadas, autorização do cliente e a janela de 24 horas respeitada.',
        },
      ],
    },
    duvidas: [
      {
        p: 'O WhatsApp com IA pode bloquear meu número?',
        r: 'Não usamos ferramenta pirata. O atendente roda na API oficial do WhatsApp, da Meta, com mensagens aprovadas e a janela de 24 horas respeitada.',
      },
      {
        p: 'Posso usar no WhatsApp o número que já tenho?',
        r: 'Na maioria dos casos, sim. Na conversa vemos se o número segue também no aplicativo do celular ou se vale um número só para o atendimento.',
      },
      {
        p: 'O atendente do WhatsApp funciona fora do horário?',
        r: 'Sim. Ele responde a qualquer hora e deixa para a equipe, no próximo expediente, o que precisa de uma pessoa.',
      },
      {
        p: 'Posso mandar promoções para os clientes?',
        r: 'Pode, para quem autorizou receber, com mensagens aprovadas pela Meta. É assim que o número continua saudável.',
      },
      {
        p: 'E se a IA não souber responder?',
        r: 'Ela não inventa: avisa que vai chamar uma pessoa e passa a conversa para a equipe, com o histórico.',
      },
      {
        p: 'Quanto custa?',
        r: 'Depende do volume de conversas e do que o atendente precisa fazer. A Meta cobra à parte algumas mensagens, e esse custo é repassado sem margem, na conta da sua empresa. Você recebe o valor por escrito, em 3 opções, depois da conversa.',
      },
    ],
  },
  'google-meta': {
    titulo: 'Google Perfil e anúncios em São Bento do Sul | Agiliza Labs',
    descricao:
      'Google Perfil da Empresa, anúncios no Google, Instagram e Facebook e a conversa medida do clique até o WhatsApp, para empresas de São Bento do Sul e região.',
    kicker: 'Google, Instagram e Facebook, num plano só',
    h1: 'Google Perfil e anúncios em São Bento do Sul',
    lead: 'Perfil completo, anúncios no Google e no Instagram e cada conversa medida do 1º clique até o WhatsApp. Sem promessa de primeiro lugar: trabalho que dá para conferir.',
    entrega: {
      h2: 'O que entra na presença da sua empresa',
      intro: 'Primeiro ser encontrado por quem já procura; depois, ser lembrado por quem ainda não conhece.',
      itens: [
        {
          nome: 'Google Perfil da Empresa',
          texto: 'Categoria, serviços, fotos, horário e respostas às avaliações em dia.',
        },
        {
          nome: 'Nome, endereço e telefone iguais',
          texto: 'No site, no Google e nas redes, do jeito que o Google confere.',
        },
        { nome: 'Anúncios no Google', texto: 'Para quem já procura o que você vende, na sua cidade.' },
        {
          nome: 'Anúncios no Instagram e no Facebook',
          texto: 'Para quem ainda não conhece a sua empresa, com público da região.',
        },
        {
          nome: 'Medição até o WhatsApp',
          texto: 'Cada conversa chega com a origem: anúncio, Google Perfil ou site.',
        },
      ],
    },
    duvidas: [
      {
        p: 'Vocês garantem primeiro lugar no Google?',
        r: 'Não. Ninguém controla a posição, e quem promete está chutando. O que fazemos é o trabalho que o Google usa para escolher quem mostrar, e a medição para você conferir.',
      },
      {
        p: 'Quanto preciso investir em anúncios?',
        r: 'O valor dos anúncios é pago direto ao Google e à Meta, no cartão da empresa. Começamos com um teste pequeno e aumentamos o que trouxer conversa.',
      },
      {
        p: 'As contas do Google e da Meta ficam no meu nome?',
        r: 'Sim. Google Perfil, contas de anúncio e o Gerenciador de Negócios ficam em nome da sua empresa; a Agiliza entra com acesso de parceiro.',
      },
      {
        p: 'Em quanto tempo aparecem os resultados?',
        r: 'Os anúncios começam a trazer cliques nos primeiros dias. O Google Perfil e o SEO local crescem com o tempo; por isso cada conversa é medida desde o início.',
      },
      {
        p: 'Vocês respondem as avaliações por mim?',
        r: 'Respondemos com você, no tom da sua empresa. Avaliação comprada ou falsa, não: é contra as regras do Google e derruba o perfil.',
      },
      {
        p: 'Já tenho Google Perfil. Serve?',
        r: 'Serve. Revisamos o que falta: categoria, serviços, fotos, horário e as respostas às avaliações.',
      },
    ],
  },
};
