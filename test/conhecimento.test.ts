import { describe, expect, it } from 'vitest';
import { instrucoes } from '../src/lib/chat/conhecimento';
import { brl, oferta, respostaPreco } from '../src/data/oferta';

// Em 07/12/2026 o assistente ainda citava preços e ofertas antigas porque os números estavam copiados
// em 3 lugares. Estes testes prendem o prompt à oferta.ts.
describe('instruções do assistente', () => {
  const prompt = instrucoes();

  it('cita os preços atuais', () => {
    expect(prompt).toContain(respostaPreco);
    expect(prompt).toContain(brl(oferta.sistemaAPartirDe));
    expect(prompt).toContain(brl(oferta.mapa.preco));
  });

  it('não cita preços nem ofertas que saíram do site', () => {
    for (const antigo of ['R$ 97', 'R$ 1.000', 'R$ 2.400', 'Fundadores', 'fundador']) {
      expect(prompt, `o prompt ainda cita "${antigo}"`).not.toContain(antigo);
    }
  });
});
