import { TuqFormElement } from './TuqFormElement';

if (typeof window !== 'undefined') {
  if (!customElements.get('emoframe-mf-tuq')) {
    customElements.define('emoframe-mf-tuq', TuqFormElement);
  }
}
