import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { perguntasTuq } from './perguntas';
import type { TuqRespostas, TuqQuestion } from './tipos';
import { calcularScoreTuq } from './calcularScoreTuq';

interface TuqFormAppProps {
  onComplete: (data: any) => void;
}

// Cores extraídas do tema do EmoFrame (host), para manter a mesma identidade visual usada no SUS
const PRIMARY_COLOR = '#6EA05A';
const PRIMARY_TEXT_ON_PRIMARY = '#FCFCFC';
const DOMAIN_BADGE_BG = '#6EA05A20';
const DOMAIN_BADGE_TEXT = '#345E23';

const DefaultProps = [
  { value: '1', label: 'Discordo Totalmente' },
  { value: '2', label: 'Discordo' },
  { value: '3', label: 'Discordo Levemente' },
  { value: '4', label: 'Neutro' },
  { value: '5', label: 'Concordo Levemente' },
  { value: '6', label: 'Concordo' },
  { value: '7', label: 'Concordo Totalmente' },
  { value: 'na', label: 'Não Aplicável' },
];

function chunk<T>(arr: T[], batchSize: number): T[][] {
  return arr.reduce((batches, _curr, i) => {
    if (i % batchSize === 0) {
      batches.push([]);
    }
    batches[batches.length - 1].push(arr[i]);
    return batches;
  }, [] as T[][]);
}

// Dividir perguntasTuq em 2 partes, no mesmo padrão usado pelo PanasForm no host
const perguntasChunks: TuqQuestion[][] = chunk(perguntasTuq, Math.ceil(perguntasTuq.length / 2));

export function TuqFormApp({ onComplete }: TuqFormAppProps) {
  const { register, handleSubmit, trigger, setValue, formState: { errors } } = useForm<TuqRespostas>();
  const [submitted, setSubmitted] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  const onSubmit = (data: TuqRespostas) => {
    const { score, totalRespondidas } = calcularScoreTuq(data);
    onComplete({ answers: data, score, totalRespondidas });
    setSubmitted(true);
  };

  const goToStep = (step: number) => {
    setActiveStep(step);
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  const handleNext = async () => {
    const fields = perguntasChunks[activeStep].map((q) => q.id);
    const valid = await trigger(fields);
    if (valid) {
      goToStep(activeStep + 1);
    }
  };

  const handleResetStep = () => {
    perguntasChunks[activeStep].forEach((q) => setValue(q.id, ''));
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  if (submitted) {
    return (
      <div style={{ fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto', padding: '2rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: PRIMARY_COLOR, marginBottom: '1rem' }}>
          Formulário enviado com sucesso!
        </h2>
        <p style={{ fontSize: '1.125rem', color: '#4b5563' }}>Obrigado por participar.</p>
      </div>
    );
  }

  const isLastStep = activeStep === perguntasChunks.length - 1;
  const previousQuestionsCount = perguntasChunks
    .slice(0, activeStep)
    .reduce((total, page) => total + page.length, 0);

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '1rem' }}>
        Questionário de Usabilidade de Telessaúde (TUQ)
      </h1>
      <p style={{ textAlign: 'center', marginBottom: '1rem', color: '#6b7280', fontSize: '1.125rem' }}>
        Indique o seu grau de concordância com as afirmações abaixo.
      </p>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
        {perguntasChunks.map((_, index) => (
          <div
            key={index}
            style={{
              width: '2.5rem',
              height: '0.5rem',
              borderRadius: '4px',
              backgroundColor: index === activeStep ? PRIMARY_COLOR : '#e5e7eb',
            }}
          />
        ))}
      </div>
      <p style={{ textAlign: 'center', marginBottom: '2rem', color: '#6b7280', fontSize: '0.875rem' }}>
        Página {activeStep + 1} de {perguntasChunks.length}
      </p>

      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {perguntasChunks[activeStep].map((q, index) => (
          <div key={q.id} style={{ border: '1px solid #e5e7eb', borderRadius: '8px', padding: '1.5rem', backgroundColor: '#f9fafb', position: 'relative' }}>
            <span style={{
              position: 'absolute', top: '10px', right: '15px',
              backgroundColor: DOMAIN_BADGE_BG, color: DOMAIN_BADGE_TEXT, fontSize: '0.75rem',
              padding: '4px 8px', borderRadius: '4px', fontWeight: 'bold'
            }}>
              {q.dominio}
            </span>
            <p style={{ fontSize: '1.125rem', fontWeight: 'bold', marginBottom: '1.5rem', marginTop: '10px' }}>
              {previousQuestionsCount + index + 1}. {q.texto}
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
              {DefaultProps.map((prop, i) => (
                <label key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    value={prop.value}
                    {...register(q.id, { required: 'Este campo é obrigatório' })}
                    style={{ width: '1.25rem', height: '1.25rem' }}
                  />
                  <span style={{ fontSize: '0.875rem', textAlign: 'center', maxWidth: '80px' }}>
                    {prop.label}
                  </span>
                </label>
              ))}
            </div>
            {errors[q.id] && (
              <p style={{ color: 'red', marginTop: '1rem', fontSize: '0.875rem' }}>
                {errors[q.id]?.message?.toString()}
              </p>
            )}
          </div>
        ))}

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
          {activeStep !== 0 && (
            <button
              type="button"
              onClick={() => goToStep(activeStep - 1)}
              style={{ padding: '0.75rem 1.5rem', border: '1px solid #d1d5db', borderRadius: '6px', background: 'white', cursor: 'pointer', fontSize: '1rem' }}
            >
              Anterior
            </button>
          )}
          <button
            type="button"
            onClick={handleResetStep}
            style={{ padding: '0.75rem 1.5rem', border: '1px solid #d1d5db', borderRadius: '6px', background: 'white', cursor: 'pointer', fontSize: '1rem' }}
          >
            Limpar
          </button>
          {!isLastStep ? (
            <button
              type="button"
              onClick={handleNext}
              style={{ padding: '0.75rem 1.5rem', border: 'none', borderRadius: '6px', background: PRIMARY_COLOR, color: PRIMARY_TEXT_ON_PRIMARY, cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold' }}
            >
              Próximo
            </button>
          ) : (
            <button
              type="submit"
              style={{ padding: '0.75rem 1.5rem', border: 'none', borderRadius: '6px', background: PRIMARY_COLOR, color: PRIMARY_TEXT_ON_PRIMARY, cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold' }}
            >
              Finalizar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
