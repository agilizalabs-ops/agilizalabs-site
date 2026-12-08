// Cursor da Agiliza: um anel que segue o mouse com um atraso suave. O cursor do sistema continua visível;
// o anel só acompanha. Cresce sobre links e botões e, com data-cursor="Abrir", mostra a palavra.
// Sobre uma moldura do hall (data-moldura), vira quatro cantos que abraçam a obra e a seguem enquanto ela se move
// (a ideia do TargetCursor do react-bits). Só com mouse (pointer: fine) e sem "reduzir movimento". Some sobre campos de texto.

const ALVOS = 'a, button, summary, label, [role="tab"], [data-cursor]';
const CAMPOS = 'input, textarea, select, [contenteditable="true"], iframe';
const SUAVIDADE = 0.22;

export function iniciarCursor(): void {
  const podeUsar =
    matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!podeUsar || document.querySelector('.cursor')) return;

  const cursor = document.createElement('div');
  cursor.className = 'cursor';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.innerHTML =
    '<span class="cursor__anel"></span><span class="cursor__cantos"><i></i><i></i><i></i><i></i></span><span class="cursor__rotulo"></span>';
  document.body.append(cursor);
  const rotulo = cursor.querySelector('.cursor__rotulo') as HTMLElement;

  const alvo = { x: 0, y: 0 };
  const atual = { x: 0, y: 0 };
  let rodando = false;
  // Sobre um botão com ímã (.ima, posto por movimento.ts), o anel é puxado para o centro dele.
  let ima: HTMLElement | null = null;
  let moldura: HTMLElement | null = null;
  const caixa = { w: 36, h: 36 };
  const FOLGA = 14;

  const quadro = () => {
    if (moldura) {
      const r = moldura.getBoundingClientRect();
      alvo.x = r.left + r.width / 2;
      alvo.y = r.top + r.height / 2;
      caixa.w += (r.width + FOLGA * 2 - caixa.w) * SUAVIDADE;
      caixa.h += (r.height + FOLGA * 2 - caixa.h) * SUAVIDADE;
      cursor.style.setProperty('--cw', `${caixa.w.toFixed(1)}px`);
      cursor.style.setProperty('--ch', `${caixa.h.toFixed(1)}px`);
    }
    atual.x += (alvo.x - atual.x) * SUAVIDADE;
    atual.y += (alvo.y - atual.y) * SUAVIDADE;
    cursor.style.transform = `translate3d(${atual.x}px, ${atual.y}px, 0)`;
    // Sobre uma moldura o laço não para: a obra anda com a rolagem e os cantos vão junto.
    rodando = Boolean(moldura) || Math.abs(alvo.x - atual.x) + Math.abs(alvo.y - atual.y) > 0.2;
    if (rodando) requestAnimationFrame(quadro);
  };

  addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      alvo.x = e.clientX;
      alvo.y = e.clientY;
      if (ima) {
        const r = ima.getBoundingClientRect();
        alvo.x += (r.left + r.width / 2 - alvo.x) * 0.4;
        alvo.y += (r.top + r.height / 2 - alvo.y) * 0.4;
      }
      if (!cursor.classList.contains('is-on')) {
        atual.x = alvo.x;
        atual.y = alvo.y;
        cursor.classList.add('is-on');
      }
      if (!rodando) {
        rodando = true;
        requestAnimationFrame(quadro);
      }
    },
    { passive: true },
  );

  document.addEventListener('pointerover', (e) => {
    const el = e.target instanceof Element ? e.target : null;
    const link = el?.closest(ALVOS);
    ima = el?.closest<HTMLElement>('.ima') ?? null;
    cursor.classList.toggle('is-ima', Boolean(ima));
    const antes = moldura;
    moldura = el?.closest<HTMLElement>('[data-moldura]') ?? null;
    cursor.classList.toggle('is-moldura', Boolean(moldura));
    if (moldura && !antes) {
      caixa.w = 36;
      caixa.h = 36;
    }
    if (moldura && !rodando) {
      rodando = true;
      requestAnimationFrame(quadro);
    }
    const texto = link?.getAttribute('data-cursor') ?? '';
    cursor.classList.toggle('is-link', Boolean(link));
    cursor.classList.toggle('is-rotulo', texto !== '');
    cursor.classList.toggle('is-campo', Boolean(el?.closest(CAMPOS)));
    if (texto) rotulo.textContent = texto;
  });
  document.addEventListener('pointerdown', () => cursor.classList.add('is-press'));
  document.addEventListener('pointerup', () => cursor.classList.remove('is-press'));
  document.documentElement.addEventListener('pointerleave', () => cursor.classList.remove('is-on'));
}
