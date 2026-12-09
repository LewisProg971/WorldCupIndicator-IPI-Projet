import { registerLocaleData } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import localeFr from '@angular/common/locales/fr';
import { LOCALE_ID, isDevMode } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { App } from './app/app';
import { Dashboard } from './app/dashboard';

registerLocaleData(localeFr);

bootstrapApplication(App, {
  providers: [
    provideHttpClient(),
    provideRouter([
      { path: '', component: Dashboard, data: { page: 'matchs' }, title: 'Matchs · World Cup Indicator' },
      { path: 'pronostics', component: Dashboard, data: { page: 'pronostics' }, title: 'Pronostics · World Cup Indicator' },
      { path: 'ligues', component: Dashboard, data: { page: 'ligues' }, title: 'Ligues · World Cup Indicator' },
      { path: 'classement', component: Dashboard, data: { page: 'classement' }, title: 'Classement · World Cup Indicator' },
      { path: 'joueur', component: Dashboard, data: { page: 'joueur' }, title: 'Espace joueur · World Cup Indicator' },
      ...(isDevMode() ? [{ path: 'gestion', component: Dashboard, data: { page: 'gestion' }, title: 'Gestion des matchs · World Cup Indicator' }] : []),
      { path: '**', redirectTo: '' }
    ], withInMemoryScrolling({ scrollPositionRestoration: 'top' })),
    { provide: LOCALE_ID, useValue: 'fr-FR' }
  ]
}).catch(console.error);
