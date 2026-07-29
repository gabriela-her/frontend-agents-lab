import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

/**
 * A Figma-designed modal dialog component based on the Moon Design System.
 * Fully animated and supports default (dark) and light variants.
 * 
 * @element my-modal
 */
@customElement('my-modal')
export class MyModal extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      box-sizing: border-box;
    }

    /* Backdrop / Overlay */
    .backdrop {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: rgba(0, 0, 0, 0.6);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.25s ease;
    }

    .backdrop.open {
      opacity: 1;
      pointer-events: auto;
    }

    /* Modal Dialog Card */
    .modal-dialog {
      width: 100%;
      max-width: 450px;
      border-radius: 12px;
      border-style: solid;
      border-width: 1px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transform: translateY(20px) scale(0.95);
      transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
    }

    .backdrop.open .modal-dialog {
      transform: translateY(0) scale(1);
    }

    /* Variant: Default (Dark Theme) */
    .modal-dialog.variant-default {
      background-color: #2a2a3a;
      border-color: #414150;
      color: rgba(255, 255, 255, 0.9);
    }

    /* Variant: Light Theme */
    .modal-dialog.variant-light {
      background-color: #ffffff;
      border-color: #e2e8f0;
      color: #0f172a;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
    }

    /* Header */
    .modal-header {
      padding: 24px 24px 20px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid transparent;
    }

    .variant-default .modal-header {
      border-color: rgba(255, 255, 255, 0.05);
    }

    .variant-light .modal-header {
      border-color: rgba(0, 0, 0, 0.05);
    }

    .modal-title {
      margin: 0;
      font-size: 17px;
      font-weight: 500;
      line-height: 1.25;
      color: currentColor;
    }

    /* Close Button */
    .close-btn {
      background: none;
      border: none;
      cursor: pointer;
      color: currentColor;
      padding: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0.6;
      transition: opacity 0.2s ease;
    }

    .close-btn:hover {
      opacity: 1;
    }

    .close-btn svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }

    /* Content Body */
    .modal-body {
      padding: 0 24px 24px 24px;
      font-size: 15px;
      line-height: 1.5;
      font-weight: 400;
    }

    .variant-default .modal-body {
      color: rgba(255, 255, 255, 0.85);
    }

    .variant-light .modal-body {
      color: #475569;
    }

    /* Footer */
    .modal-footer {
      padding: 20px 24px 24px 24px;
      display: flex;
      justify-content: flex-end;
      gap: 16px;
      border-top: 1px solid transparent;
    }

    .variant-default .modal-footer {
      border-color: rgba(255, 255, 255, 0.05);
    }

    .variant-light .modal-footer {
      border-color: rgba(0, 0, 0, 0.05);
    }

    /* Buttons */
    .btn {
      font-size: 15px;
      font-weight: 500;
      padding: 8px 16px;
      border-radius: 8px;
      border: 1px solid transparent;
      cursor: pointer;
      transition: all 0.2s ease;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    /* Button Secondary */
    .btn-secondary {
      background-color: transparent;
    }

    .variant-default .btn-secondary {
      border-color: #595966;
      color: rgba(255, 255, 255, 0.9);
    }

    .variant-default .btn-secondary:hover {
      background-color: rgba(255, 255, 255, 0.05);
      border-color: rgba(255, 255, 255, 0.4);
    }

    .variant-light .btn-secondary {
      border-color: #cbd5e1;
      color: #0f172a;
    }

    .variant-light .btn-secondary:hover {
      background-color: #f1f5f9;
      border-color: #94a3b8;
    }

    /* Button Primary */
    .btn-primary {
      background-color: #666bd3;
      color: #ffffff;
    }

    .btn-primary:hover {
      background-color: #5659b8;
      box-shadow: 0 4px 12px rgba(102, 107, 211, 0.3);
    }
  `;

  /**
   * The header title of the modal.
   * @type {string}
   */
  @property({ type: String })
  title = '';

  /**
   * Indicates whether the modal is visible (open).
   * @type {boolean}
   */
  @property({ type: Boolean, reflect: true })
  open = false;

  /**
   * The theme style variant of the modal.
   * - 'default': Dark theme matching Figma guidelines.
   * - 'light': Light theme.
   * @type {'default' | 'light'}
   */
  @property({ type: String })
  variant: 'default' | 'light' = 'default';

  private _handleCancel() {
    this.open = false;
    this.dispatchEvent(new CustomEvent('close', { bubbles: true, composed: true }));
  }

  private _handleConfirm() {
    this.dispatchEvent(new CustomEvent('confirm', { bubbles: true, composed: true }));
  }

  private _handleBackdropClick(e: MouseEvent) {
    if (e.target === e.currentTarget) {
      this._handleCancel();
    }
  }

  override render() {
    return html`
      <div 
        class="backdrop ${this.open ? 'open' : ''}" 
        @click=${this._handleBackdropClick}
      >
        <div class="modal-dialog variant-${this.variant}">
          <header class="modal-header">
            <h3 class="modal-title">${this.title}</h3>
            <button class="close-btn" aria-label="Close modal" @click=${this._handleCancel}>
              <svg viewBox="0 0 24 24">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
              </svg>
            </button>
          </header>
          
          <main class="modal-body">
            <slot></slot>
          </main>
          
          <footer class="modal-footer">
            <button class="btn btn-secondary" @click=${this._handleCancel}>Cancel</button>
            <button class="btn btn-primary" @click=${this._handleConfirm}>Confirm</button>
          </footer>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'my-modal': MyModal;
  }
}
