import { LitElement, html, css, type TemplateResult } from 'lit';
import { customElement } from 'lit/decorators.js';
import { routes } from './app.routes.ts';

import { Router } from '@lit-labs/router';

@customElement('app-root')
export class AppRoot extends LitElement {
  private _router = new Router(this, routes);

  render(): TemplateResult {
    return html`
      <main>
        <div id="outlet">${this._router.outlet()}</div>
      </main>
    `;
  }

  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }

    main {
      width: 100%;
      margin-inline: auto;
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    #outlet {
      flex: 1;
      display: flex;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    'app-root': AppRoot;
  }
}
