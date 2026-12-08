// Camada de movimento da home (Etapa B): GSAP com ScrollTrigger e SplitText, e Lenis para a rolagem suave.
// Carregada depois da primeira pintura (index.astro). Com "reduzir movimento" nada daqui roda; no toque,
// a rolagem fica a nativa do aparelho e só entram os efeitos ligados à rolagem.
// O que é desenho continua no CSS (experiencia.css); aqui só o tempo e a posição.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

const comMouse = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Rolagem suave só no desktop. Áreas com rolagem própria (o chat, a agenda) ficam de fora com data-lenis-prevent. */
function rolagemSuave(): void {
  if (!comMouse()) return;
  const lenis = new Lenis({
    lerp: 0.11,
    anchors: { offset: -80 },
    prevent: (no) => Boolean(no.closest?.('dialog, [data-lenis-prevent]')),
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  // A agenda abre como <dialog> modal: a página para enquanto ela está aberta.
  document.querySelectorAll('dialog').forEach((d) => {
    new MutationObserver(() => (d.open ? lenis.stop() : lenis.start())).observe(d, {
      attributes: true,
      attributeFilter: ['open'],
    });
  });
}

/** Barra fina no topo com o quanto da página já foi lido. */
function progresso(): void {
  const barra = document.createElement('div');
  barra.className = 'progresso';
  barra.setAttribute('aria-hidden', 'true');
  document.body.append(barra);
  gsap.fromTo(
    barra,
    { scaleX: 0 },
    { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.4 } },
  );
}

/** Frase que acende palavra por palavra conforme a leitura avança (data-acender). Como o ScrollReveal do
 *  react-bits: a palavra sai apagada e um pouco desfocada e chega nítida; o desfoque só com mouse (no celular
 *  pesa repintar dezenas de palavras com filtro a cada quadro). */
function palavrasQueAcendem(): void {
  const desfoque = comMouse();
  document.querySelectorAll<HTMLElement>('[data-acender]').forEach((bloco) => {
    const partes = new SplitText(bloco.querySelectorAll('p').length ? bloco.querySelectorAll('p') : bloco, {
      type: 'words',
      wordsClass: 'acende',
    });
    gsap.fromTo(
      partes.words,
      { opacity: 0.28, filter: desfoque ? 'blur(3px)' : 'none' },
      {
        opacity: 1,
        filter: desfoque ? 'blur(0px)' : 'none',
        ease: 'none',
        stagger: 0.08,
        scrollTrigger: { trigger: bloco, start: 'top 78%', end: 'bottom 62%', scrub: 0.6 },
      },
    );
  });
}

/** Ímã, no modelo do Magnet do react-bits e do Magnetic do motion-primitives: cada alvo tem um campo de
 *  alcance (ALCANCE px além da borda); a força cai suave até a borda do campo, o deslocamento tem teto e
 *  só o alvo mais próximo do mouse se move. Um único ouvinte de pointermove para todos. */
const ALCANCE = 72;
const TETO = 10;
const suave = (t: number) => t * t * (3 - 2 * t);

function ima(): void {
  if (!comMouse()) return;
  const alvos = [
    ...document.querySelectorAll<HTMLElement>('[data-ima], .cap .btn, .closing .btn, .prompt__enviar'),
  ].map((el) => {
    el.classList.add('ima');
    return {
      el,
      forca: Number(el.dataset.ima || 0.35),
      x: seguir(el, '--mx', 0.7),
      y: seguir(el, '--my', 0.7),
      ativo: false,
    };
  });
  const soltar = (a: (typeof alvos)[number]) => {
    if (a.ativo) {
      a.ativo = false;
      a.x(0);
      a.y(0);
    }
  };
  const limitar = (v: number) => Math.max(-TETO, Math.min(TETO, v));
  let ponteiro: { x: number; y: number } | null = null;
  let pedido = 0;

  const decidir = () => {
    pedido = 0;
    let vencedor: (typeof alvos)[number] | null = null;
    let melhor = Infinity;
    let delta = { dx: 0, dy: 0, peso: 0 };
    for (const a of alvos) {
      if (!ponteiro) break;
      const r = a.el.getBoundingClientRect();
      const dx = ponteiro.x - (r.left + r.width / 2);
      const dy = ponteiro.y - (r.top + r.height / 2);
      const fora = Math.hypot(
        Math.max(0, Math.abs(dx) - r.width / 2),
        Math.max(0, Math.abs(dy) - r.height / 2),
      );
      if (fora > ALCANCE || fora >= melhor) continue;
      melhor = fora;
      vencedor = a;
      delta = { dx, dy, peso: 1 - suave(fora / ALCANCE) };
    }
    for (const a of alvos) if (a !== vencedor) soltar(a);
    if (!vencedor) return;
    vencedor.ativo = true;
    vencedor.x(limitar(delta.dx * vencedor.forca * delta.peso));
    vencedor.y(limitar(delta.dy * vencedor.forca * delta.peso));
  };
  const pedir = () => {
    if (!pedido) pedido = requestAnimationFrame(decidir);
  };
  addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'mouse') {
        ponteiro = { x: e.clientX, y: e.clientY };
        pedir();
      }
    },
    { passive: true },
  );
  addEventListener('scroll', pedir, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => {
    ponteiro = null;
    pedir();
  });
}

/** Uma variável CSS em px que persegue o valor pedido com atraso suave (o CSS decide onde ela entra,
 *  sempre em `translate`, para não brigar com o `transform` do hover e do clique do kit). */
function seguir(el: HTMLElement, nome: string, duracao: number) {
  const estado = { v: 0 };
  return gsap.quickTo(estado, 'v', {
    duration: duracao,
    ease: 'power3.out',
    onUpdate: () => el.style.setProperty(nome, `${estado.v.toFixed(2)}px`),
  });
}

/** Rótulo que rola letra por letra, como o TextRoll do motion-primitives: no hover cada letra sobe e a mesma
 *  letra entra por baixo, em cascata. Leitores de tela leem o texto inteiro (sr-only); as letras ficam ocultas. */
function rotulosQueRolam(): void {
  if (!comMouse()) return;
  document.querySelectorAll<HTMLElement>('.cap .btn, .closing .btn').forEach((btn) => {
    const no = [...btn.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim());
    if (!no || btn.querySelector('.rolo')) return;
    const texto = no.textContent!.trim();
    const rolo = document.createElement('span');
    rolo.className = 'rolo';
    const leitura = document.createElement('span');
    leitura.className = 'sr-only';
    leitura.textContent = texto;
    const letras = document.createElement('span');
    letras.className = 'rolo__letras';
    letras.setAttribute('aria-hidden', 'true');
    [...texto].forEach((c, i) => {
      const l = document.createElement('span');
      l.className = 'rolo__l';
      l.style.setProperty('--i', String(i));
      l.dataset.c = c === ' ' ? '\u00a0' : c;
      l.textContent = l.dataset.c;
      letras.append(l);
    });
    rolo.append(leitura, letras);
    no.replaceWith(rolo);
  });
}

/** Atmosfera: o fundo da página muda de tom entre capítulos (preto, petróleo perto do assistente e do fim). */
function atmosfera(): void {
  const camada = document.createElement('div');
  camada.className = 'atmosfera';
  camada.setAttribute('aria-hidden', 'true');
  document.body.prepend(camada);
  document.querySelectorAll<HTMLElement>('[data-atmosfera]').forEach((secao) => {
    const brilho = Number(secao.dataset.atmosfera);
    const ir = () => gsap.to(camada, { opacity: brilho, duration: 1.2, ease: 'power2.out', overwrite: true });
    ScrollTrigger.create({
      trigger: secao,
      start: 'top 55%',
      end: 'bottom 45%',
      onEnter: ir,
      onEnterBack: ir,
    });
  });
}

export function iniciarMovimento(): void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('mov-pronto');
  rolagemSuave();
  progresso();
  rotulosQueRolam();
  ima();
  palavrasQueAcendem();
  atmosfera();
  // Fontes e imagens mudam as alturas: recalcula os gatilhos quando tudo assentar.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}
