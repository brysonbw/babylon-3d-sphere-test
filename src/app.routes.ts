import { html } from 'lit';
import type { RouteConfig } from '@lit-labs/router';

export const routes: RouteConfig[] = [
  {
    path: '/',
    render: () => html`<home-page></home-page>`,
    enter: async (): Promise<boolean> => {
      await import('./pages/home.ts');
      document.title = '3D Sphere';
      return true;
    },
  },
  {
    path: '/*',
    render: () => html`<not-found-page></not-found-page>`,
    enter: async (): Promise<boolean> => {
      await import('./pages/not-found.ts');
      document.title = 'Page Not Found';
      return true;
    },
  },
];
