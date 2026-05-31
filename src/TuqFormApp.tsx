import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { perguntasTuq } from './perguntas';
import type { TuqRespostas } from './tipos';
import { calcularScoreTuq } from './calcularScoreTuq';

interface TuqFormAppProps {
  evaluationId: string;
  userId: string;
  onComplete: (data: any) => void;
}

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

export function TuqFormApp({ evaluationId, userId, onComplete }: TuqFormAppProps) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<TuqRespostas>();
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (data: TuqRespostas) => {
    const { score, totalRespondidas } = calcularScoreTuq(data);
    onComplete({ answers: data, score, totalRespondidas });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto', padding: '2rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4f46e5', marginBottom: '1rem' }}>
          Formulário enviado com sucesso!
        </h2>
        <p style={{ fontSize: '1.125rem', color: '#4b5563' }}>Obrigado por participar.</p>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '1rem' }}>
        Questionário de Usabilidade de Telessaúde (TUQ)
      </h1>
      <p style={{ textAlign: 'center', marginBottom: '2rem', color: '#6b7280', fontSize: '1.125rem' }}>
        Indique o seu grau de concordância com as afirmações abaixo.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {perguntasTuq.map((q, index) => (
          <div key={q.id} style={{ border: '1px solid #e5e7eb', borderRadius: '8px', padding: '1.5rem', backgroundColor: '#f9fafb', position: 'relative' }}>
            <span style={{ 
              position: 'absolute', top: '10px', right: '15px', 
              backgroundColor: '#e0e7ff', color: '#4338ca', fontSize: '0.75rem', 
              padding: '4px 8px', borderRadius: '4px', fontWeight: 'bold' 
            }}>
              {q.dominio}
            </span>
            <p style={{ fontSize: '1.125rem', fontWeight: 'bold', marginBottom: '1.5rem', marginTop: '10px' }}>
              {index + 1}. {q.texto}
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
          <button
            type="button"
            onClick={() => reset()}
            style={{ padding: '0.75rem 1.5rem', border: '1px solid #d1d5db', borderRadius: '6px', background: 'white', cursor: 'pointer', fontSize: '1rem' }}
          >
            Limpar
          </button>
          <button
            type="submit"
            style={{ padding: '0.75rem 1.5rem', border: 'none', borderRadius: '6px', background: '#4f46e5', color: 'white', cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold' }}
          >
            Finalizar
          </button>
        </div>
      </form>
    </div>
  );
}
