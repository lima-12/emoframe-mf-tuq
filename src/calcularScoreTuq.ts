import type { TuqRespostas } from './tipos';

export function calcularScoreTuq(respostas: TuqRespostas): { score: number, totalRespondidas: number } {
  let soma = 0;
  let respondidas = 0;

  for (const value of Object.values(respostas)) {
    if (value && value !== 'na') {
      soma += Number(value);
      respondidas++;
    }
  }

  const score = respondidas > 0 ? (soma / respondidas) : 0;
  return {
    score: Number(score.toFixed(2)),
    totalRespondidas: respondidas
  };
}
