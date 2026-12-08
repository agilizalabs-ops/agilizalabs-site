// Pontos de luz em canvas, em dois jeitos:
// - data-poeira (capítulo 06): poeira clara que sobe devagar e pisca, mais densa na metade de baixo,
//   em volta da caixa de pergunta;
// - data-poeira="ceu" (rodapé da home): estrelas paradas que só cintilam, mais densas no alto, o céu
//   onde a aurora acende.
// Param fora da tela e com a aba escondida; com "reduzir movimento", um quadro parado.

interface Grao {
  x: number;
  y: number;
  r: number;
  v: number;
  fase: number;
}

function animar(tela: HTMLCanvasElement): void {
  const ctx = tela.getContext('2d');
  if (!ctx) return;
  const ceu = tela.dataset.poeira === 'ceu';
  const parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let graos: Grao[] = [];
  let largura = 0;
  let altura = 0;
  let visivel = false;
  let pedido = 0;

  // Poeira: mais grãos embaixo (a raiz quadrada empurra para o fim). Céu: mais estrelas em cima.
  const altitude = () =>
    ceu ? altura * 0.7 * Math.random() ** 1.6 : altura * (0.25 + 0.75 * Math.sqrt(Math.random()));

  const semear = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    largura = tela.clientWidth;
    altura = tela.clientHeight;
    tela.width = Math.round(largura * dpr);
    tela.height = Math.round(altura * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const total = Math.round(Math.min(ceu ? 180 : 140, (largura * altura) / (ceu ? 7000 : 9000)));
    graos = Array.from({ length: total }, () => ({
      x: Math.random() * largura,
      y: altitude(),
      r: Math.random() < 0.85 ? 0.5 + Math.random() * 0.8 : 1.3 + Math.random() * 0.8,
      v: ceu ? 0 : 4 + Math.random() * 10,
      fase: Math.random() * Math.PI * 2,
    }));
  };

  const desenhar = (t: number, dt: number) => {
    ctx.clearRect(0, 0, largura, altura);
    ctx.fillStyle = '#f6f6f1';
    for (const g of graos) {
      g.y -= g.v * dt;
      if (!ceu && g.y < altura * 0.2) {
        g.y = altura + 4;
        g.x = Math.random() * largura;
      }
      const brilho = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * (ceu ? 0.0008 : 0.0012) + g.fase));
      const presenca = ceu ? 1 - g.y / (altura * 0.75) : Math.min(1, (g.y - altura * 0.2) / (altura * 0.3));
      ctx.globalAlpha = Math.max(0, brilho * presenca * 0.85);
      ctx.beginPath();
      ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  let antes = 0;
  const quadro = (t: number) => {
    const dt = antes ? Math.min(0.05, (t - antes) / 1000) : 0;
    antes = t;
    desenhar(t, dt);
    pedido = visivel && !document.hidden ? requestAnimationFrame(quadro) : 0;
  };
  const tocar = () => {
    if (!parado && visivel && !pedido) {
      antes = 0;
      pedido = requestAnimationFrame(quadro);
    }
  };

  semear();
  desenhar(0, 0);
  new ResizeObserver(() => {
    semear();
    desenhar(performance.now(), 0);
  }).observe(tela);
  new IntersectionObserver(([e]) => {
    visivel = e.isIntersecting;
    tocar();
  }).observe(tela);
  document.addEventListener('visibilitychange', tocar);
}

export function iniciarPoeira(): void {
  document.querySelectorAll<HTMLCanvasElement>('canvas[data-poeira]').forEach(animar);
}
