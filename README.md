# EmoFrame MF - TUQ (Telehealth Usability Questionnaire)

Micro Frontend autônomo responsável pela renderização, preenchimento e cálculo do instrumento de avaliação **TUQ** no ecossistema do [EmoFrame](https://github.com/lima-12/Emoframe).

## 📄 O que é o TUQ?
O **Telehealth Usability Questionnaire (TUQ)** é um instrumento validado de avaliação focado na medição da usabilidade de sistemas de telessaúde.
A escala é composta por **21 perguntas** agrupadas em **5 domínios** (Utilidade, Facilidade de Uso da Interface, Qualidade da Interação, Confiabilidade e Satisfação).

O preenchimento ocorre em uma Escala Likert de 1 a 7 (*Discordo Totalmente* a *Concordo Totalmente*), oferecendo também a resposta "Não Aplicável" (N/A). A média final é calculada de 1.0 a 7.0 ignorando questões não aplicáveis.

*(Referência: Santos MR, et al. Adaptação transcultural do Telehealth Usability Questionnaire para a língua portuguesa do Brasil. Rev Assoc Med Bras. 2023)*

## 🛠️ Stack Tecnológica
- **Vite:** Empacotador ágil.
- **React + TypeScript:** Camada de visualização (UI) e forte tipagem.
- **Web Components (Custom Elements):** O formulário é exportado puramente encapsulado através da tag genérica `<emoframe-mf-tuq>`, permitindo injeção em qualquer aplicação hospedeira através do padrão Strangler.

## 🚀 Como Executar Localmente
O repositório está programado para emitir a biblioteca compilada na porta estática **5174**.

1. Instale as dependências:
```bash
npm install
```
2. Inicialize o servidor de desenvolvimento:
```bash
npm run dev
```

Você pode acessar `http://localhost:5174/` no seu navegador e testar o formulário de forma totalmente avulsa através da Sandbox (`index.html`).

## 🔌 Comunicação (Host -> MF)
Ao ser integrado em uma aplicação, o Web Component aceita as seguintes propriedades:
```html
<emoframe-mf-tuq evaluation-id="ID_DA_AVALIACAO" user-id="ID_DO_USUARIO"></emoframe-mf-tuq>
```

Assim que o usuário (paciente) clica em **Finalizar**, o micro frontend recalcula os pesos matemáticos, processa as instâncias de 'N/A', impede envios vazios e emite o evento `tuq-completed` no objeto `window`:
```typescript
{
  answers: { q1: "4", q2: "na", ... },
  score: 6.25,
  totalRespondidas: 20,
  evaluationId: "ID_DA_AVALIACAO",
  userId: "ID_DO_USUARIO"
}
```
Esse evento é então capturado de forma reativa pelo Host (no caso, a interface Next.js do EmoFrame) que persiste os dados no banco (Firestore).
