// Letreiro do fechamento: a camada de luz (o nome preenchido) só aparece num círculo em volta do cursor.
// O círculo segue o mouse com atraso suave e some quando ele sai. Sem mouse ou com "reduzir movimento",
// fica só o contorno.

export function iniciarLetreiro(): void {
  const letreiro = document.querySelector<HTMLElement>('[data-letreiro]');
  const podeUsar =
    matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!letreiro || !podeUsar) return;

  const alvo = { x: 0, y: 0 };
  const atual = { x: 0, y: 0 };
  let pedido = 0;

  const quadro = () => {
    atual.x += (alvo.x - atual.x) * 0.14;
    atual.y += (alvo.y - atual.y) * 0.14;
    letreiro.style.setProperty('--lx', `${atual.x.toFixed(1)}px`);
    letreiro.style.setProperty('--ly', `${atual.y.toFixed(1)}px`);
    pedido =
      Math.abs(alvo.x - atual.x) + Math.abs(alvo.y - atual.y) > 0.3 ? requestAnimationFrame(quadro) : 0;
  };

  letreiro.addEventListener('pointerenter', (e) => {
    const caixa = letreiro.getBoundingClientRect();
    atual.x = alvo.x = e.clientX - caixa.left;
    atual.y = alvo.y = e.clientY - caixa.top;
    letreiro.classList.add('is-aceso');
  });
  letreiro.addEventListener(
    'pointermove',
    (e) => {
      const caixa = letreiro.getBoundingClientRect();
      alvo.x = e.clientX - caixa.left;
      alvo.y = e.clientY - caixa.top;
      if (!pedido) pedido = requestAnimationFrame(quadro);
    },
    { passive: true },
  );
  letreiro.addEventListener('pointerleave', () => letreiro.classList.remove('is-aceso'));
}
