// As 4 frentes da Agiliza Labs. Alimentam o menu, a home, o rodapé e os dados estruturados (JSON-LD).
export interface Frente {
  id: 'sites' | 'whatsapp' | 'sistemas' | 'google-meta';
  nome: string;
  /** Rótulo curto para listas de links (rodapé). */
  nomeCurto: string;
  href: string;
  /** Linha cinza do menu, até 30 caracteres. */
  linhaMenu: string;
  /** Uma frase sobre o que a frente entrega; vai para o Schema.org e para as buscas com IA. */
  resumo: string;
}

export const frentes: Frente[] = [
  {
    id: 'sites',
    nome: 'Sites sob medida',
    nomeCurto: 'Sites',
    href: '/sites',
    linhaMenu: 'Rápidos e achados no Google',
    resumo:
      'Sites sob medida, rápidos no celular, com SEO local e dados estruturados que o Google e as buscas com IA leem.',
  },
  {
    id: 'sistemas',
    nome: 'Sistemas e automações',
    nomeCurto: 'Sistemas',
    href: '/sistemas',
    linhaMenu: 'Painéis, apps e robôs com IA',
    resumo:
      'Sistemas web, apps e automações com IA feitos sob medida para tirar trabalho repetido da rotina da empresa.',
  },
  {
    id: 'whatsapp',
    nome: 'Atendimento com IA no WhatsApp',
    nomeCurto: 'WhatsApp com IA',
    href: '/atendimento-whatsapp',
    linhaMenu: 'API oficial da Meta',
    resumo:
      'Atendente com IA no WhatsApp pela API oficial da Meta: responde, agenda e passa a conversa para uma pessoa quando precisa.',
  },
  {
    id: 'google-meta',
    nome: 'Presença no Google e na Meta',
    nomeCurto: 'Google e Meta',
    href: '/google-e-meta',
    linhaMenu: 'Perfil, anúncios e medição',
    resumo:
      'Google Perfil da Empresa, anúncios no Google, Instagram e Facebook, e a conversa medida do clique até o WhatsApp.',
  },
];

export function frentePorId(id: Frente['id']): Frente {
  const frente = frentes.find((f) => f.id === id);
  if (!frente) throw new Error(`Frente desconhecida: ${id}`);
  return frente;
}
