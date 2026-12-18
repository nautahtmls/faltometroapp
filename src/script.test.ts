import { describe, expect, it } from 'vitest';

import { areas, calcular, calcular_dois } from './script.js';

describe('cálculo das aulas restantes', () => {
  it.each([
    ['matematica', 36],
    ['linguagens', 60],
    ['humanas', 48],
    ['natureza', 36],
    ['tecnico', 72],
    ['pv', 12],
    ['pa', 36],
  ])('mantém a carga horária de %s', (area, aulas) => {
    expect(calcular(area, '0', '0')).toEqual({ texto: `Você pode faltar ${aulas} aulas!`, erro: false });
  });

  it('considera os minutos e o singular', () => {
    expect(calcular('matematica', '29', '10')).toEqual({ texto: 'Você pode faltar 1 aula!', erro: false });
    expect(calcular('matematica', '29', '11').texto).toBe('Você não pode faltar mais uma aula completa!');
  });

  it.each(areas)('detecta o limite exato de $nome', (area) => {
    expect(calcular(area.id, area.horas / 4, 0).texto).toBe('Você já atingiu o limite de faltas!');
  });

  it('interrompe o cálculo sem área e rejeita áreas inválidas', () => {
    expect(calcular('', '0', '0')).toEqual({ texto: 'Selecione uma área!', erro: true });
    expect(calcular('inexistente', '0', '0').erro).toBe(true);
  });

  it.each([
    ['', ''],
    ['-1', '0'],
    ['1.5', '0'],
    ['abc', '0'],
    ['Infinity', '0'],
    ['0', '-1'],
    ['0', '60'],
    ['0', '1.5'],
    ['0', 'abc'],
  ])('rejeita horas %s e minutos %s', (horas, minutos) => {
    expect(calcular('matematica', horas, minutos).erro).toBe(true);
  });

  it('aceita um campo vazio como zero quando o outro foi preenchido', () => {
    expect(calcular('matematica', '0', '').texto).toBe('Você pode faltar 36 aulas!');
    expect(calcular('matematica', '', '50').texto).toBe('Você pode faltar 35 aulas!');
  });
});

describe('conversão das aulas do dia', () => {
  it('converte aulas em horas e minutos em todas as áreas', () => {
    for (const area of areas) {
      expect(calcular_dois({ [area.id]: '1' }).resultados[area.id]).toContain('+50 minutos de falta em');
      expect(calcular_dois({ [area.id]: '2' }).resultados[area.id]).toContain('+1h40m de faltas em');
      expect(calcular_dois({ [area.id]: '6' }).resultados[area.id]).toContain('+5 horas de faltas em');
    }
  });

  it('converte PV independentemente de PA e usa o nome Técnico', () => {
    expect(calcular_dois({ pv: '6', pa: '0' }).resultados.pv).toBe('+5 horas de faltas em Projeto de Vida');
    expect(calcular_dois({ tecnico: '1' }).resultados.tecnico).toBe('+50 minutos de falta em Técnico');
  });

  it.each(['-1', '1.5', '7', 'abc', 'Infinity'])('rejeita a quantidade %s sem exibir resultados parciais', (valor) => {
    const resultado = calcular_dois({ matematica: '1', pa: valor });
    expect(resultado.erro).not.toBe('');
    expect(resultado.resultados).toEqual({});
  });

  it('limpa os resultados para campos vazios ou zerados', () => {
    expect(calcular_dois({})).toEqual({ resultados: {}, erro: '' });
    expect(calcular_dois({ pv: '0', pa: '' })).toEqual({ resultados: {}, erro: '' });
  });
});
