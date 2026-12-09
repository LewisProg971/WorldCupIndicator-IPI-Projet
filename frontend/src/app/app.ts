import { Component, inject, isDevMode } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Api } from './api';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <a class="skip" href="#contenu">Aller au contenu</a>
    <header class="site-header">
      <div class="shell header-inner">
        <a class="brand" routerLink="/" aria-label="World Cup Indicator, accueil">
          <span class="brand-icon" aria-hidden="true">⚽︎</span>
          <span>WORLD CUP <b>INDICATOR</b></span>
        </a>
        <nav class="site-nav" aria-label="Navigation principale">
          @for (link of links; track link.url) {
            <a [routerLink]="link.url" routerLinkActive="current"
               [routerLinkActiveOptions]="{ exact: link.url === '/' }" ariaCurrentWhenActive="page">{{ link.label }}</a>
          }
        </nav>
        <a class="account" routerLink="/joueur" aria-label="Espace joueur">
          <span class="account-icon" aria-hidden="true">{{ api.joueur()?.pseudo?.slice(0, 1)?.toUpperCase() || '◎' }}</span>
          <span>{{ api.joueur()?.pseudo || 'Espace joueur' }}</span>
        </a>
      </div>
    </header>
    <main id="contenu" class="shell" tabindex="-1"><router-outlet /></main>
    <footer class="site-footer">
      <div class="shell footer-inner">
        <span>World Cup Indicator</span>
        @if (development) { <a routerLink="/gestion">Gestion des matchs de test</a> }
      </div>
    </footer>
  `
})
export class App {
  protected readonly api = inject(Api);
  protected readonly development = isDevMode();
  protected readonly links = [
    { url: '/', label: 'Matchs' },
    { url: '/pronostics', label: 'Mes pronostics' },
    { url: '/ligues', label: 'Mes ligues' },
    { url: '/classement', label: 'Classement' }
  ];
}
