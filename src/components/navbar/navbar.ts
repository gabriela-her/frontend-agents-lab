import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

/**
 * A Figma-designed navbar component based on the Moon Design System.
 * Fully responsive and supports default (dark) and light variants.
 * 
 * @element my-navbar
 */
@customElement('my-navbar')
export class MyNavbar extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      box-sizing: border-box;
      width: 100%;
    }

    .navbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 64px;
      padding: 0 24px;
      box-sizing: border-box;
      border-bottom: 1px solid;
      transition: all 0.25s ease;
    }

    /* Variant: Default (Dark Theme) */
    .navbar.variant-default {
      background-color: #2a2a3a;
      border-color: #414150;
      color: #ffffff;
      box-shadow: inset 0 -1px 0 #414150;
    }

    /* Variant: Light Theme */
    .navbar.variant-light {
      background-color: #ffffff;
      border-color: #e2e8f0;
      color: #0f172a;
      box-shadow: inset 0 -1px 0 #e2e8f0;
    }

    /* Logo */
    .logo {
      font-family: 'SF Compact Rounded', -apple-system, BlinkMacSystemFont, sans-serif;
      font-size: 30px;
      font-weight: 600;
      cursor: pointer;
      user-select: none;
      display: flex;
      align-items: center;
      height: 100%;
    }

    .navbar.variant-default .logo {
      color: #ffffff;
    }

    .navbar.variant-light .logo {
      color: #0f172a;
    }

    /* Tabs Navigation */
    .tabs {
      display: flex;
      align-items: center;
      gap: 60px;
      height: 100%;
    }

    .tab {
      font-family: 'PingFang SC', sans-serif;
      font-size: 17px;
      font-weight: 400;
      cursor: pointer;
      user-select: none;
      background: none;
      border: none;
      padding: 12px 0;
      height: 100%;
      display: flex;
      align-items: center;
      position: relative;
      transition: color 0.2s ease;
    }

    .navbar.variant-default .tab {
      color: rgba(255, 255, 255, 0.65);
    }

    .navbar.variant-default .tab:hover {
      color: rgba(255, 255, 255, 0.9);
    }

    .navbar.variant-default .tab.active {
      color: #ffffff;
    }

    .navbar.variant-light .tab {
      color: #64748b;
    }

    .navbar.variant-light .tab:hover {
      color: #0f172a;
    }

    .navbar.variant-light .tab.active {
      color: #0f172a;
      font-weight: 600;
    }

    /* Active indicator bar */
    .tab.active::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 2px;
      border-radius: 2px;
    }

    .navbar.variant-default .tab.active::after {
      background-color: #ffffff;
    }

    .navbar.variant-light .tab.active::after {
      background-color: #0f172a;
    }

    /* Actions Section */
    .actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    /* Buttons */
    .btn {
      font-size: 17px;
      font-weight: 500;
      padding: 10px 16px;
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

    .navbar.variant-default .btn-secondary {
      border-color: #595966;
      color: rgba(255, 255, 255, 0.9);
    }

    .navbar.variant-default .btn-secondary:hover {
      background-color: rgba(255, 255, 255, 0.05);
      border-color: rgba(255, 255, 255, 0.4);
    }

    .navbar.variant-light .btn-secondary {
      border-color: #cbd5e1;
      color: #0f172a;
    }

    .navbar.variant-light .btn-secondary:hover {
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

    /* Dark switch / Toggle Icon */
    .theme-toggle {
      width: 40px;
      height: 40px;
      border-radius: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background-color 0.2s ease;
      background-color: #414150;
      border: none;
      color: #ffffff;
    }

    .navbar.variant-light .theme-toggle {
      background-color: #f1f5f9;
      color: #0f172a;
    }

    .theme-toggle:hover {
      filter: brightness(1.15);
    }

    .theme-toggle svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }

    /* Responsive Mobile Styles */
    .menu-toggle {
      display: none;
      background: none;
      border: none;
      cursor: pointer;
      color: currentColor;
      padding: 4px;
    }

    .menu-toggle svg {
      width: 28px;
      height: 28px;
      fill: currentColor;
    }

    @media (max-width: 900px) {
      .tabs {
        display: none;
      }
      .actions {
        display: none;
      }
      .menu-toggle {
        display: block;
      }
      
      /* Simple mobile overlay if menu is toggled */
      .tabs.mobile-open {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 64px;
        left: 0;
        right: 0;
        height: auto;
        padding: 20px;
        gap: 15px;
        z-index: 100;
        border-bottom: 1px solid;
      }

      .navbar.variant-default .tabs.mobile-open {
        background-color: #2a2a3a;
        border-color: #414150;
      }

      .navbar.variant-light .tabs.mobile-open {
        background-color: #ffffff;
        border-color: #e2e8f0;
      }

      .tabs.mobile-open .tab {
        height: auto;
        padding: 10px 0;
        width: 100%;
      }

      .tabs.mobile-open .tab.active::after {
        display: none;
      }
    }
  `;

  /**
   * The text to display as the navbar logo.
   * @type {string}
   */
  @property({ type: String })
  logoText = 'Moon';

  /**
   * The name of the active/selected navigation tab.
   * @type {string}
   */
  @property({ type: String })
  activeTab = 'Music';

  /**
   * The theme style variant of the navbar.
   * - 'default': Dark theme matching Figma guidelines.
   * - 'light': Light theme.
   * @type {'default' | 'light'}
   */
  @property({ type: String })
  variant: 'default' | 'light' = 'default';

  @state()
  private _mobileMenuOpen = false;

  private _handleTabClick(tabName: string) {
    this.activeTab = tabName;
    this._mobileMenuOpen = false;
    this.dispatchEvent(new CustomEvent('tab-change', {
      detail: { tab: tabName },
      bubbles: true,
      composed: true
    }));
  }

  private _handleSignIn() {
    this.dispatchEvent(new CustomEvent('sign-in', { bubbles: true, composed: true }));
  }

  private _handleSignUp() {
    this.dispatchEvent(new CustomEvent('sign-up', { bubbles: true, composed: true }));
  }

  private _handleThemeToggle() {
    this.dispatchEvent(new CustomEvent('theme-toggle', { bubbles: true, composed: true }));
  }

  private _toggleMobileMenu() {
    this._mobileMenuOpen = !this._mobileMenuOpen;
  }

  override render() {
    const tabList = ['Music', 'Gallery', 'Poetry', 'Quiz'];

    return html`
      <nav class="navbar variant-${this.variant}">
        <div class="logo" @click=${() => this._handleTabClick('Music')}>
          ${this.logoText}
        </div>

        <div class="tabs ${this._mobileMenuOpen ? 'mobile-open' : ''}">
          ${tabList.map(tab => html`
            <button 
              class="tab ${this.activeTab === tab ? 'active' : ''}" 
              @click=${() => this._handleTabClick(tab)}
            >
              ${tab}
            </button>
          `)}
        </div>

        <div class="actions">
          <button class="btn btn-secondary" @click=${this._handleSignIn}>Sign in</button>
          <button class="btn btn-primary" @click=${this._handleSignUp}>Sign up</button>
          
          <button class="theme-toggle" aria-label="Toggle theme" @click=${this._handleThemeToggle}>
            ${this.variant === 'default' ? html`
              <!-- Moon Icon -->
              <svg viewBox="0 0 24 24">
                <path d="M12.3 22h-.1c-5.5 0-10-4.5-10-10 0-4.8 3.5-8.9 8.2-9.8.5-.1 1 .2 1.1.7.1.5-.1 1-.6 1.3-3.1 1.8-4.9 5-4.9 8.8 0 4.4 3.6 8 8 8 2.5 0 4.8-1.2 6.3-3.1.3-.4.8-.5 1.3-.3.5.2.7.7.6 1.2-1.2 4.1-5.1 7-9.4 7z"/>
              </svg>
            ` : html`
              <!-- Sun Icon -->
              <svg viewBox="0 0 24 24">
                <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zm0-2c.55 0 1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1v2c0 .55.45 1 1 1zm0 14c-.55 0-1 .45-1 1v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1zm8.66-10.24l-1.41-1.41c-.39-.39-1.02-.39-1.41 0s-.39 1.02 0 1.41l1.41 1.41c.39.39 1.02.39 1.41 0s.39-1.02 0-1.41zm-14.14 14.14l-1.41-1.41c-.39-.39-.39-1.02 0-1.41s1.02-.39 1.41 0l1.41 1.41c.39.39.39 1.02 0 1.41s-1.02.39-1.41 0zM22 11h-2c-.55 0-1 .45-1 1s.45 1 1 1h2c.55 0 1-.45 1-1s-.45-1-1-1zM4 12c0-.55-.45-1-1-1H1c-.55 0-1 .45-1 1s.45 1 1 1h2c.55 0 1-.45 1-1zm14.85 4.81l1.41 1.41c.39.39.39 1.02 0 1.41s-1.02.39-1.41 0l-1.41-1.41c-.39-.39-.39-1.02 0-1.41s1.02-.39 1.41 0zM5.15 7.19l1.41 1.41c.39.39 1.02.39 1.41 0s.39-1.02 0-1.41L6.56 5.78c-.39-.39-1.02-.39-1.41 0s-.39 1.02 0 1.41z"/>
              </svg>
            `}
          </button>
        </div>

        <button class="menu-toggle" aria-label="Toggle navigation menu" @click=${this._toggleMobileMenu}>
          <svg viewBox="0 0 24 24">
            <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
          </svg>
        </button>
      </nav>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'my-navbar': MyNavbar;
  }
}
