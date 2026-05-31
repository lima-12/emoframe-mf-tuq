export interface TuqQuestion {
  id: keyof TuqRespostas;
  texto: string;
  dominio: string;
}

export interface TuqRespostas {
  q1?: string | 'na';
  q2?: string | 'na';
  q3?: string | 'na';
  q4?: string | 'na';
  q5?: string | 'na';
  q6?: string | 'na';
  q7?: string | 'na';
  q8?: string | 'na';
  q9?: string | 'na';
  q10?: string | 'na';
  q11?: string | 'na';
  q12?: string | 'na';
  q13?: string | 'na';
  q14?: string | 'na';
  q15?: string | 'na';
  q16?: string | 'na';
  q17?: string | 'na';
  q18?: string | 'na';
  q19?: string | 'na';
  q20?: string | 'na';
  q21?: string | 'na';
}
