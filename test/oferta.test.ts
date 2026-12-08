import { describe, expect, it } from 'vitest';
import { brl, oferta, respostaPreco } from '../src/data/oferta';
import { duvidasHome } from '../src/data/conteudo';

describe('oferta (fonte única dos números do site)', () => {
  it('formata reais no padrão brasileiro', () => {
    expect(brl(3500)).toBe('R$ 3.500');
    expect(brl(15000)).toBe('R$ 15.000');
  });

  it('a resposta de preço cita os números de oferta.ts', () => {
    expect(respostaPreco).toContain(brl(oferta.projetoAPartirDe));
    expect(respostaPreco).toContain(brl(oferta.faixaComum[0]));
    expect(respostaPreco).toContain(brl(oferta.faixaComum[1]));
    expect(respostaPreco).toContain(brl(oferta.mensalidadeAPartirDe));
  });

  it('as faixas são coerentes entre si', () => {
    expect(oferta.projetoAPartirDe).toBeLessThanOrEqual(oferta.faixaComum[0]);
    expect(oferta.faixaComum[0]).toBeLessThan(oferta.faixaComum[1]);
    expect(oferta.evolucao[0]).toBeLessThan(oferta.evolucao[1]);
    expect(oferta.mapaAcimaDe).toBe(oferta.faixaComum[1]);
  });

  it('a dúvida "Quanto custa" da home usa a resposta única', () => {
    const preco = duvidasHome.find((d) => d.p.startsWith('Quanto custa'));
    expect(preco?.r).toBe(respostaPreco);
  });
});
