// Movimento da home: títulos e blocos que entram, linhas que se desenham, o índice de capítulos,
// as camadas do capítulo 03 que se separam com a rolagem e as possibilidades do capítulo 05.
// Tudo começa visível: a classe exp-pronto (posta aqui) é que esconde o que ainda vai entrar.
// Assim, se o script falhar, o conteúdo continua na tela.

const reduzir = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function revelarAoEntrar(): void {
  const alvos = document.querySelectorAll('[data-revelar], [data-surgir], [data-linha], [data-mascara]');
  if (reduzir() || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('exp-pronto');
  const io = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  );
  alvos.forEach((el) => io.observe(el));
}

/** Índice fixo 01-07: acende o capítulo que ocupa o meio da tela. */
function indiceDeCapitulos(): void {
  const indice = document.querySelector('[data-indice]');
  if (!indice) return;
  const links = new Map<string, HTMLElement>();
  indice.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => links.set(a.hash.slice(1), a));
  const io = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        links.forEach((a, id) => a.toggleAttribute('aria-current', id === e.target.id));
        indice.classList.toggle('is-claro', e.target.hasAttribute('data-chao-claro'));
      }
    },
    { rootMargin: '-50% 0px -50% 0px' },
  );
  document.querySelectorAll('[data-capitulo]').forEach((s) => io.observe(s));
}

/** Capítulo 03: o progresso da rolagem vira --p (0 a 1), a camada da vez ganha is-ativa (na lista e na pilha)
 *  e um conector liga o item da lista à placa acesa. */
function camadasNaRolagem(): void {
  const secao = document.querySelector<HTMLElement>('[data-camadas]');
  if (!secao) return;
  const partes = [...secao.querySelectorAll<HTMLElement>('[data-camada]')];
  const itens = partes.filter((el) => el.tagName === 'LI');
  const placas = partes.filter((el) => el.tagName !== 'LI');
  const total = itens.length;
  const fixa = matchMedia('(min-width: 1024px)');
  const conector = desenharConector(secao);
  let pedido = 0;
  let vezAtual = -2;

  const acender = (vez: number) => {
    conector(vez >= 0 ? itens[vez] : null, vez >= 0 ? placas[vez] : null);
    if (vez === vezAtual) return;
    vezAtual = vez;
    for (const el of partes) {
      const k = Number(el.dataset.camada);
      el.classList.toggle('is-ativa', k === vez);
      // As placas acima da camada da vez sobem, abrindo espaço para ela aparecer inteira.
      el.classList.toggle('is-acima', vez >= 0 && k < vez);
    }
  };

  const atualizar = () => {
    pedido = 0;
    if (!fixa.matches || reduzir()) {
      secao.style.removeProperty('--p');
      secao.removeAttribute('data-ativa');
      acender(-1);
      return;
    }
    const caixa = secao.getBoundingClientRect();
    const curso = caixa.height - innerHeight;
    const p = Math.min(1, Math.max(0, -caixa.top / Math.max(1, curso)));
    secao.style.setProperty('--p', p.toFixed(4));
    // O primeiro trecho da rolagem só abre a pilha; depois cada camada tem a sua vez.
    const vez = p < 0.12 ? -1 : Math.min(total - 1, Math.floor(((p - 0.12) / 0.84) * total));
    secao.dataset.ativa = String(vez);
    acender(vez);
  };
  const pedir = () => {
    if (!pedido) pedido = requestAnimationFrame(atualizar);
  };
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', () => {
    vezAtual = -2;
    pedir();
  });
  fixa.addEventListener('change', pedir);
  atualizar();
}

/** Linha em cotovelo do item da lista até a ponta esquerda da placa. Segue a rolagem e, depois de cada troca,
 *  acompanha a placa e a lista enquanto elas se acomodam (cerca de 1 s); a linha se desenha de novo a cada troca. */
function desenharConector(secao: HTMLElement) {
  const svg = secao.querySelector<SVGSVGElement>('.conector');
  const linha = svg?.querySelector<SVGPathElement>('.conector__linha');
  const ponto = svg?.querySelector<SVGCircleElement>('.conector__ponto');
  if (!svg || !linha || !ponto) return () => {};
  linha.setAttribute('pathLength', '1');
  let ate = 0;
  let ultimo: HTMLElement | null = null;

  const posicionar = (item: HTMLElement, placa: HTMLElement) => {
    const base = svg.getBoundingClientRect();
    const nome = (item.querySelector('.camada__nome') ?? item).getBoundingClientRect();
    const alvo = placa.getBoundingClientRect();
    const sx = nome.right - base.left + 16;
    const sy = nome.top + nome.height / 2 - base.top;
    const ex = alvo.left - base.left + alvo.width * 0.06;
    const ey = alvo.top + alvo.height * 0.56 - base.top;
    const mx = sx + Math.max(24, (ex - sx) * 0.45);
    linha.setAttribute(
      'd',
      `M${sx.toFixed(1)} ${sy.toFixed(1)} H${mx.toFixed(1)} L${ex.toFixed(1)} ${ey.toFixed(1)}`,
    );
    ponto.setAttribute('cx', ex.toFixed(1));
    ponto.setAttribute('cy', ey.toFixed(1));
    if (performance.now() < ate) requestAnimationFrame(() => posicionar(item, placa));
  };

  return (item: HTMLElement | null, placa: HTMLElement | null) => {
    if (item === ultimo) {
      if (item && placa && performance.now() >= ate) posicionar(item, placa);
      return;
    }
    ultimo = item;
    svg.classList.remove('is-on');
    if (!item || !placa) return;
    ate = performance.now() + 1100;
    posicionar(item, placa);
    void svg.getBoundingClientRect();
    svg.classList.add('is-on');
  };
}

/** Capítulo 04: o passeio pelo hall. A rolagem vira --cam (quanto o visitante andou, em px); cada obra recebe
 *  --foco (0 a 1, o quanto está de frente) e --nevoa (o quanto está longe), e a mais de frente ganha is-ativa,
 *  que mostra a legenda dela. Só no desktop com movimento: a classe galeria-3d liga o modo 3D no CSS. */
const OBRA_INICIO = 640;
const OBRA_PASSO = 600;
const OBRA_FOCO = 430;

function galeriaNaRolagem(): void {
  const trilho = document.querySelector<HTMLElement>('[data-galeria]');
  if (!trilho) return;
  const obras = [...trilho.querySelectorAll<HTMLElement>('[data-obra]')];
  const andar = matchMedia('(min-width: 1024px)');
  const html = document.documentElement;
  let pedido = 0;
  let ativa = -2;

  const atualizar = () => {
    pedido = 0;
    const ligado = andar.matches && !reduzir();
    html.classList.toggle('galeria-3d', ligado);
    if (!ligado) {
      ativa = -2;
      obras.forEach((o) => o.classList.remove('is-ativa', 'is-passou'));
      return;
    }
    const caixa = trilho.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -caixa.top / Math.max(1, caixa.height - innerHeight)));
    const ultimo = OBRA_INICIO + (obras.length - 1) * OBRA_PASSO;
    const cam = p * (ultimo - OBRA_FOCO);
    trilho.style.setProperty('--cam', `${cam.toFixed(1)}px`);
    let melhor = 0;
    let vez = -1;
    obras.forEach((o, i) => {
      const rel = -(OBRA_INICIO + i * OBRA_PASSO) + cam;
      const foco = Math.max(0, 1 - Math.abs(rel + OBRA_FOCO) / OBRA_PASSO);
      const nevoa = Math.min(1, Math.max(0, (-rel - OBRA_FOCO) / 2400));
      o.style.setProperty('--foco', foco.toFixed(3));
      o.style.setProperty('--nevoa', nevoa.toFixed(3));
      o.classList.toggle('is-passou', rel > -170);
      if (foco > melhor) {
        melhor = foco;
        vez = i;
      }
    });
    if (vez === ativa) return;
    ativa = vez;
    obras.forEach((o, i) => o.classList.toggle('is-ativa', i === vez));
  };
  const pedir = () => {
    if (!pedido) pedido = requestAnimationFrame(atualizar);
  };
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', pedir);
  andar.addEventListener('change', pedir);
  atualizar();
}

/** Capítulo 05: abas acessíveis que também abrem com o mouse por cima (no desktop). */
function possibilidades(): void {
  const lista = document.querySelector<HTMLElement>('[data-possibilidades]');
  if (!lista) return;
  const abas = [...lista.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const abrir = (aba: HTMLButtonElement, foco = false) => {
    for (const a of abas) {
      const ativa = a === aba;
      a.setAttribute('aria-selected', String(ativa));
      a.tabIndex = ativa ? 0 : -1;
      const painel = document.getElementById(a.getAttribute('aria-controls') ?? '');
      if (painel) painel.hidden = !ativa;
    }
    if (foco) aba.focus();
  };
  const passarPorCima = matchMedia('(hover: hover) and (pointer: fine)');
  for (const aba of abas) {
    aba.addEventListener('click', () => abrir(aba));
    aba.addEventListener('pointerenter', () => {
      if (passarPorCima.matches) abrir(aba);
    });
    aba.addEventListener('keydown', (e) => {
      const i = abas.indexOf(aba);
      const proxima = {
        ArrowDown: i + 1,
        ArrowRight: i + 1,
        ArrowUp: i - 1,
        ArrowLeft: i - 1,
        Home: 0,
        End: abas.length - 1,
      }[e.key];
      if (proxima === undefined) return;
      e.preventDefault();
      abrir(abas[(proxima + abas.length) % abas.length], true);
    });
  }
}

/** Abertura: o texto sobe um pouco e esmaece enquanto a página desce (paralaxe contida). */
function saidaDaAbertura(): void {
  const abertura = document.querySelector<HTMLElement>('[data-abertura]');
  if (!abertura || reduzir()) return;
  let pedido = 0;
  const atualizar = () => {
    pedido = 0;
    const s = Math.min(1, Math.max(0, scrollY / Math.max(1, abertura.offsetHeight)));
    abertura.style.setProperty('--saida', s.toFixed(4));
  };
  addEventListener(
    'scroll',
    () => {
      if (!pedido) pedido = requestAnimationFrame(atualizar);
    },
    { passive: true },
  );
  atualizar();
}

export function iniciarExperiencia(): void {
  revelarAoEntrar();
  indiceDeCapitulos();
  camadasNaRolagem();
  galeriaNaRolagem();
  possibilidades();
  saidaDaAbertura();
}
