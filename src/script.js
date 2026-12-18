// A lógica continua em JavaScript separado. O React envia os valores dos campos
// e recebe os resultados, sem precisar de querySelector ou innerHTML.
export const areas = [
  { id: 'matematica', nome: 'Matemática', horas: 120, resultadoId: 'res_mat' },
  { id: 'linguagens', nome: 'Linguagens', horas: 200, resultadoId: 'res_lin' },
  { id: 'humanas', nome: 'Humanas', horas: 160, resultadoId: 'res_hum' },
  { id: 'natureza', nome: 'Natureza', horas: 120, resultadoId: 'res_nat' },
  { id: 'tecnico', nome: 'Técnico', horas: 240, resultadoId: 'res_tec' },
  { id: 'pv', nome: 'Projeto de Vida', horas: 40, resultadoId: 'res_pv' },
  { id: 'pa', nome: 'Projeto do Ano', horas: 120, resultadoId: 'res_pa' },
];

export function calcular(areaSelecionada, horasDigitadas, minutosDigitados) {
  const erro = (texto) => ({ texto, erro: true });

  if (!areaSelecionada) return erro('Selecione uma área!');

  const area = areas.find(({ id }) => id === areaSelecionada);
  if (!area) return erro('Área inválida!');

  if (String(horasDigitadas).trim() === '' && String(minutosDigitados).trim() === '') {
    return erro('Digite uma quantidade válida!');
  }

  // Um campo vazio vale zero quando o outro foi preenchido.
  const horas = Number(horasDigitadas);
  const minutos = Number(minutosDigitados);

  if (!Number.isInteger(horas) || horas < 0) {
    return erro('Digite uma quantidade de horas válida!');
  }
  if (!Number.isInteger(minutos) || minutos < 0 || minutos >= 60) {
    return erro('Digite um valor de minutos válido!');
  }

  // Calcula em minutos para evitar imprecisão ao converter horas decimais.
  const minutosRestantes = area.horas * 60 * 0.25 - (horas * 60 + minutos);
  if (minutosRestantes <= 0) return erro('Você já atingiu o limite de faltas!');

  const aulas = Math.floor(minutosRestantes / 50);
  if (aulas === 0) return erro('Você não pode faltar mais uma aula completa!');

  return {
    texto: `Você pode faltar ${aulas} ${aulas === 1 ? 'aula' : 'aulas'}!`,
    erro: false,
  };
}

export function calcular_dois(valores) {
  const resultados = {};

  for (const area of areas) {
    const quantidade = Number(valores[area.id] ?? '');
    if (!Number.isInteger(quantidade) || quantidade < 0 || quantidade > 6) {
      return { resultados: {}, erro: 'Insira uma quantidade inteira de 0 a 6 aulas por área!' };
    }

    if (quantidade === 0) continue;

    const totalMinutos = quantidade * 50;
    const horas = Math.floor(totalMinutos / 60);
    const minutos = totalMinutos % 60;
    let duracao;

    if (horas === 0) duracao = `${minutos} minutos`;
    else if (minutos === 0) duracao = `${horas} ${horas === 1 ? 'hora' : 'horas'}`;
    else duracao = `${horas}h${minutos}m`;

    resultados[area.id] = `+${duracao} de falta${quantidade === 1 ? '' : 's'} em ${area.nome}`;
  }

  return { resultados, erro: '' };
}
