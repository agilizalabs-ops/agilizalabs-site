// Dados dos visuais desenhados (painéis). Exemplos do trabalho real, sem números inventados.

/** Robô de notícias do Jornal Liberdade: matérias lidas dos sites oficiais, à espera da redação. */
export const robo = [
  {
    sub: 'Prefeitura de São Bento do Sul',
    titulo: 'Inscrições abertas para o curso de panificação',
    estado: 'Aguardando aprovação',
  },
  {
    sub: 'Câmara de Rio Negrinho',
    titulo: 'Sessão aprova reforma da praça central',
    estado: 'Aguardando aprovação',
  },
  { sub: 'Governo de SC', titulo: 'Nova linha de crédito para microempresas', estado: 'Publicada', ok: true },
  {
    sub: 'Prefeitura de Campo Alegre',
    titulo: 'Vacinação no sábado em três postos',
    estado: 'Publicada',
    ok: true,
  },
];

/** Conversas que chegaram no WhatsApp, cada uma com a origem registrada. */
export const origens = [
  { sub: 'Marina, hoje 09:12', titulo: 'Quero agendar uma avaliação', estado: 'Google Perfil', ok: true },
  { sub: 'João, hoje 10:40', titulo: 'Vocês atendem em Rio Negrinho?', estado: 'Anúncio no Google' },
  { sub: 'Ana, hoje 13:05', titulo: 'Vi o vídeo, quanto custa?', estado: 'Instagram' },
  { sub: 'Pedro, hoje 15:22', titulo: 'Preciso de um orçamento', estado: 'Site' },
];
