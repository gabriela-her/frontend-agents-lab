import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

/**
 * A Figma-designed vertical card component based on the Moon Design System.
 * Fully responsive and supports default (dark) and light variants.
 * 
 * @element my-card-figma
 */
@customElement('my-card-figma')
export class MyCardFigma extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      box-sizing: border-box;
      
      /* Shared Design Tokens */
      --moon-radius-lg: 12px;
      --moon-font-headline-size: 24px;
      --moon-font-title-size: 24px;
      --moon-font-body-size: 17px;
      --moon-font-weight-semibold: 600;
      --moon-font-weight-regular: 400;
    }

    .card {
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
      width: 100%;
      max-width: 460px;
      min-height: 497px;
      border-radius: var(--moon-radius-lg);
      padding: 20px 24px;
      gap: 20px;
      border-style: solid;
      border-width: 1px;
      transition: all 0.25s ease-in-out;
    }

    /* Variant: Default (Dark Theme) */
    .card.variant-default {
      background-color: #2a2a3a;
      border-color: #414150;
      color: rgba(255, 255, 255, 0.9);
    }

    .card.variant-default:hover {
      border-color: #55556a;
      transform: translateY(-4px);
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4);
    }

    /* Variant: Light Theme */
    .card.variant-light {
      background-color: #ffffff;
      border-color: #e2e8f0;
      color: #0f172a;
    }

    .card.variant-light:hover {
      border-color: #cbd5e1;
      transform: translateY(-4px);
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
    }

    /* Headline */
    .card-headline {
      margin: 0;
      font-size: var(--moon-font-headline-size);
      font-weight: var(--moon-font-weight-semibold);
      letter-spacing: -0.01em;
      line-height: 1.2;
    }
    
    .variant-default .card-headline {
      color: rgba(255, 255, 255, 0.9);
    }

    .variant-light .card-headline {
      color: #0f172a;
    }

    /* Image Wrapper */
    .card-image-wrapper {
      width: 100%;
      height: 209px;
      border-radius: var(--moon-radius-lg);
      overflow: hidden;
      background-color: rgba(0, 0, 0, 0.1);
      position: relative;
    }

    .card-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    .card:hover .card-image {
      transform: scale(1.03);
    }

    /* Content block */
    .card-content {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    /* Title */
    .card-title {
      margin: 0;
      font-size: var(--moon-font-title-size);
      font-weight: var(--moon-font-weight-semibold);
      letter-spacing: -0.01em;
      line-height: 1.2;
    }

    .variant-default .card-title {
      color: rgba(255, 255, 255, 0.9);
    }

    .variant-light .card-title {
      color: #0f172a;
    }

    /* Description / Body */
    .card-description {
      margin: 0;
      font-size: var(--moon-font-body-size);
      font-weight: var(--moon-font-weight-regular);
      line-height: 1.4;
    }

    .variant-default .card-description {
      color: rgba(255, 255, 255, 0.65);
    }

    .variant-light .card-description {
      color: #475569;
    }
  `;

  /**
   * The headline text displayed at the top of the card.
   * @type {string}
   */
  @property({ type: String })
  headline = '';

  /**
   * The primary title of the card.
   * @type {string}
   */
  @property({ type: String })
  title = '';

  /**
   * The detailed description/body text.
   * @type {string}
   */
  @property({ type: String })
  description = '';

  /**
   * Optional URL for the card's illustration/photo.
   * @type {string}
   */
  @property({ type: String, attribute: 'image-url' })
  imageUrl?: string;

  /**
   * The theme style variant of the card.
   * - 'default': Dark theme matching Figma guidelines.
   * - 'light': Light theme.
   * @type {'default' | 'light'}
   */
  @property({ type: String })
  variant: 'default' | 'light' = 'default';

  override render() {
    const hasImage = !!this.imageUrl;

    return html`
      <div class="card variant-${this.variant}">
        ${this.headline ? html`<h4 class="card-headline">${this.headline}</h4>` : ''}
        
        ${hasImage ? html`
          <div class="card-image-wrapper">
            <img class="card-image" src="${this.imageUrl}" alt="${this.title}" loading="lazy" />
          </div>
        ` : ''}

        <div class="card-content">
          <h3 class="card-title">${this.title}</h3>
          <p class="card-description">${this.description}</p>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'my-card-figma': MyCardFigma;
  }
}
