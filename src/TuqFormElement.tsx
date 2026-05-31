import { createRoot, Root } from 'react-dom/client';
import { TuqFormApp } from './TuqFormApp';
import React from 'react';

export class TuqFormElement extends HTMLElement {
  private reactRoot: Root | null = null;
  private container: HTMLDivElement;

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.container = document.createElement('div');
    this.shadowRoot?.appendChild(this.container);
  }

  connectedCallback() {
    this.render();
  }

  disconnectedCallback() {
    if (this.reactRoot) {
      this.reactRoot.unmount();
      this.reactRoot = null;
    }
  }

  static get observedAttributes() {
    return ['evaluation-id', 'user-id'];
  }

  attributeChangedCallback() {
    this.render();
  }

  private render() {
    const evaluationId = this.getAttribute('evaluation-id') || '';
    const userId = this.getAttribute('user-id') || '';

    if (!this.reactRoot) {
      this.reactRoot = createRoot(this.container);
    }

    this.reactRoot.render(
      <TuqFormApp 
        evaluationId={evaluationId} 
        userId={userId} 
        onComplete={(payload) => this.dispatchComplete(payload)} 
      />
    );
  }

  private dispatchComplete(payload: any) {
    const event = new CustomEvent('tuq-completed', {
      detail: { ...payload, evaluationId: this.getAttribute('evaluation-id'), userId: this.getAttribute('user-id') },
      bubbles: true,
      composed: true,
    });
    this.dispatchEvent(event);
  }
}
