// Animações de CSS em loop (o ponto que pulsa, a faixa do letreiro, a seta de rolar) continuam rodando fora
// da tela e custam estilo e pintura a cada quadro. Aqui elas param enquanto não aparecem (.pausado em
// experiencia.css) e voltam quando entram na tela.
const SELETOR = '.letreiro, .vagas, .ia__nota, .fim__nota, .abertura__descer';

export function pausarForaDaTela(): void {
  const alvos = document.querySelectorAll<HTMLElement>(SELETOR);
  if (!alvos.length || !('IntersectionObserver' in window)) return;
  const observador = new IntersectionObserver((entradas) => {
    for (const e of entradas) e.target.classList.toggle('pausado', !e.isIntersecting);
  });
  alvos.forEach((el) => observador.observe(el));
}
