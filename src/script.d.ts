// Tipos das funções exportadas pelo script.js para uso nas páginas .tsx.
export type AreaId = 'matematica' | 'linguagens' | 'humanas' | 'natureza' | 'tecnico' | 'pv' | 'pa';

export interface Area {
  id: AreaId;
  nome: string;
  horas: number;
  resultadoId: string;
}

export interface ResultadoCalculo {
  texto: string;
  erro: boolean;
}

export interface ResultadoConversao {
  resultados: Partial<Record<AreaId, string>>;
  erro: string;
}

export const areas: readonly Area[];
export function calcular(area: string, horas: string | number, minutos: string | number): ResultadoCalculo;
export function calcular_dois(valores: Partial<Record<AreaId, string | number>>): ResultadoConversao;
