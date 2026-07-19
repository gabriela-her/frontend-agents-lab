import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

/**
 * A premium, highly customizable card component for displaying content.
 * Supports different design variants (default, highlighted, compact) with hover micro-animations.
 * 
 * @element my-card
 */
@customElement('my-card')
export class MyCard extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: 'Outfit', 'Inter', system-ui, -apple-system, sans-serif;
      --card-bg-default: rgba(255, 255, 255, 0.08);
      --card-bg-highlighted: linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%);
      --card-bg-compact: rgba(255, 255, 255, 0.05);
      --card-border-color: rgba(255, 255, 255, 0.12);
      --card-text-primary: #ffffff;
      --card-text-secondary: #94a3b8;
      --card-radius: 16px;
      --card-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.3);
      --card-transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    /* Light Theme overrides using prefers-color-scheme */
    @media (prefers-color-scheme: light) {
      :host {
        --card-bg-default: rgba(255, 255, 255, 0.85);
        --card-bg-compact: rgba(0, 0, 0, 0.02);
        --card-border-color: rgba(0, 0, 0, 0.08);
        --card-text-primary: #0f172a;
        --card-text-secondary: #475569;
        --card-shadow: 0 10px 25px -10px rgba(0, 0, 0, 0.08);
      }
    }

    .card {
      position: relative;
      overflow: hidden;
      border-radius: var(--card-radius);
      border: 1px solid var(--card-border-color);
      box-shadow: var(--card-shadow);
      transition: var(--card-transition);
      height: 100%;
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
    }

    /* Variants */
    .card.variant-default {
      background: var(--card-bg-default);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
    }

    .card.variant-default:hover {
      transform: translateY(-6px);
      border-color: rgba(99, 102, 241, 0.4);
      box-shadow: 0 20px 40px -15px rgba(99, 102, 241, 0.25);
    }

    .card.variant-highlighted {
      background: var(--card-bg-highlighted);
      border: none;
      --card-text-primary: #ffffff;
      --card-text-secondary: rgba(255, 255, 255, 0.8);
      color: #ffffff;
    }

    .card.variant-highlighted:hover {
      transform: translateY(-8px) scale(1.02) rotate(0.5deg);
      box-shadow: 0 25px 50px -12px rgba(168, 85, 247, 0.4);
    }

    .card.variant-compact {
      background: var(--card-bg-compact);
      padding: 12px;
      border-radius: 12px;
    }

    .card.variant-compact:hover {
      transform: translateY(-2px);
      background: rgba(255, 255, 255, 0.08);
    }
    @media (prefers-color-scheme: light) {
      .card.variant-compact:hover {
        background: rgba(0, 0, 0, 0.04);
      }
    }

    /* Card Image */
    .card-image-wrapper {
      position: relative;
      width: 100%;
      padding-top: 56.25%; /* 16:9 Aspect Ratio */
      overflow: hidden;
      background: rgba(0, 0, 0, 0.1);
    }

    .card-image {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: var(--card-transition);
    }

    .card:hover .card-image {
      transform: scale(1.05);
    }

    /* Content wrapper */
    .card-body {
      padding: 24px;
      display: flex;
      flex-direction: column;
      flex-grow: 1;
      gap: 12px;
    }

    .variant-compact .card-body {
      padding: 8px;
      gap: 6px;
    }

    /* Title */
    .card-title {
      margin: 0;
      font-size: 1.35rem;
      font-weight: 700;
      color: var(--card-text-primary);
      line-height: 1.25;
      letter-spacing: -0.02em;
    }

    .variant-compact .card-title {
      font-size: 1rem;
    }

    .variant-highlighted .card-title {
      font-size: 1.5rem;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);
    }

    /* Description */
    .card-description {
      margin: 0;
      font-size: 0.95rem;
      color: var(--card-text-secondary);
      line-height: 1.5;
      font-weight: 400;
    }

    .variant-compact .card-description {
      font-size: 0.85rem;
    }

    /* Glow effect for highlighted */
    .glow-effect {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      pointer-events: none;
      z-index: 1;
      background: radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255, 255, 255, 0.15) 0%, transparent 60%);
      opacity: 0;
      transition: opacity 0.3s;
    }

    .card.variant-highlighted:hover .glow-effect {
      opacity: 1;
    }
  `;

  /**
   * The primary title of the card.
   * @type {string}
   */
  @property({ type: String })
  title = '';

  /**
   * Detailed descriptive text displayed on the card.
   * @type {string}
   */
  @property({ type: String })
  description = '';

  /**
   * Optional URL of the image to display at the top of the card.
   * @type {string}
   */
  @property({ type: String, attribute: 'image-url' })
  imageUrl?: string;

  /**
   * The visual theme or layout variant of the card.
   * Supported options:
   * - 'default': Glassmorphic layout with drop shadow and border highlights.
   * - 'highlighted': Colorful gradient background with tilt animation and custom glow effects.
   * - 'compact': Minimal layout with smaller margins and font sizes.
   * @type {'default' | 'highlighted' | 'compact'}
   */
  @property({ type: String })
  variant: 'default' | 'highlighted' | 'compact' = 'default';

  private _handleMouseMove(e: MouseEvent) {
    if (this.variant !== 'highlighted') return;
    const card = this.shadowRoot?.querySelector('.card') as HTMLElement;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
    card.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);
  }

  override render() {
    const hasImage = !!this.imageUrl;
    
    return html`
      <div 
        class="card variant-${this.variant}"
        @mousemove=${this._handleMouseMove}
      >
        <div class="glow-effect"></div>
        
        ${hasImage && this.variant !== 'compact' ? html`
          <div class="card-image-wrapper">
            <img class="card-image" src="${this.imageUrl}" alt="${this.title}" loading="lazy" />
          </div>
        ` : ''}
        
        <div class="card-body">
          <h3 class="card-title">${this.title}</h3>
          <p class="card-description">${this.description}</p>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'my-card': MyCard;
  }
}
