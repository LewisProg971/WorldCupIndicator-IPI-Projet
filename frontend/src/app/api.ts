import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

export type Statut = 'A_VENIR' | 'TERMINE';

export interface Joueur {
  id: number;
  pseudo: string;
  points: number;
}

export interface Rencontre {
  id: number;
  equipeA: string;
  equipeB: string;
  dateCoupDenvoi: string;
  statut: Statut;
  scoreFinalA: number | null;
  scoreFinalB: number | null;
}

export interface Pronostic {
  id: number;
  match: Rencontre;
  scorePreditA: number;
  scorePreditB: number;
  pointsGagnes: number | null;
}

export interface Ligue {
  id: number;
  nom: string;
  codeSecret: string;
  membres: Joueur[];
}

const SESSION_KEY = 'world-cup-joueur';

@Injectable({ providedIn: 'root' })
export class Api {
  private readonly http = inject(HttpClient);
  private readonly player = signal(this.restorePlayer());
  readonly joueur = this.player.asReadonly();

  async inscrire(pseudo: string, password: string) {
    const joueur = await firstValueFrom(this.http.post<Joueur>('/api/utilisateurs/inscription', { pseudo, password }));
    this.ouvrirSession(joueur);
  }

  async retrouverJoueur(id: number) {
    const joueur = (await this.classement()).find((entry) => entry.id === id);
    if (!joueur) throw new Error('Aucun joueur ne correspond à cet identifiant.');
    this.ouvrirSession(joueur);
  }

  fermerSession() {
    this.player.set(null);
    localStorage.removeItem(SESSION_KEY);
  }

  matchs() {
    return firstValueFrom(this.http.get<Rencontre[]>('/api/matchs'));
  }

  pronostics() {
    return firstValueFrom(this.http.get<Pronostic[]>('/api/pronostics/mes-pronostics', { headers: this.headers() }));
  }

  pronostiquer(matchId: number, scorePreditA: number, scorePreditB: number) {
    return firstValueFrom(this.http.post<Pronostic>('/api/pronostics', { matchId, scorePreditA, scorePreditB }, { headers: this.headers() }));
  }

  ligues() {
    return firstValueFrom(this.http.get<Ligue[]>('/api/ligues/mes-ligues', { headers: this.headers() }));
  }

  creerLigue(nom: string) {
    return firstValueFrom(this.http.post<Ligue>('/api/ligues', { nom }, { headers: this.headers() }));
  }

  rejoindreLigue(codeSecret: string) {
    return firstValueFrom(this.http.post<Ligue>('/api/ligues/rejoindre', null, { headers: this.headers(), params: { codeSecret } }));
  }

  classement(ligueId?: number) {
    const url = ligueId === undefined ? '/api/classements/general' : '/api/classements/ligue/' + ligueId;
    return firstValueFrom(this.http.get<Joueur[]>(url));
  }

  creerMatch(equipeA: string, equipeB: string, dateCoupDenvoi: string) {
    return firstValueFrom(this.http.post<Rencontre>('/api/matchs/creer-test', { equipeA, equipeB, dateCoupDenvoi }));
  }

  saisirScore(id: number, scoreFinalA: number, scoreFinalB: number) {
    return firstValueFrom(this.http.put<Rencontre>('/api/matchs/' + id + '/score', { scoreFinalA, scoreFinalB }));
  }

  private ouvrirSession({ id, pseudo, points }: Joueur) {
    const joueur = { id, pseudo, points };
    localStorage.setItem(SESSION_KEY, JSON.stringify(joueur));
    this.player.set(joueur);
  }

  private restorePlayer(): Joueur | null {
    try {
      const joueur = JSON.parse(localStorage.getItem(SESSION_KEY) ?? 'null') as Joueur | null;
      return joueur && Number.isSafeInteger(joueur.id) && joueur.id > 0 && typeof joueur.pseudo === 'string' ? joueur : null;
    } catch {
      return null;
    }
  }

  private headers() {
    const joueur = this.joueur();
    if (!joueur) throw new Error('Ouvrez une session joueur pour continuer.');
    return { 'X-User-Id': String(joueur.id) };
  }
}

export function messageErreur(error: unknown, fallback: string): string {
  if (error instanceof HttpErrorResponse) {
    if ([0, 502, 503, 504].includes(error.status)) return 'L’API est indisponible. Vérifiez que le backend Spring Boot est démarré, puis réessayez.';
    if (error.status === 400 && typeof error.error === 'string' && !error.error.startsWith('<')) return error.error;
    return fallback;
  }
  return error instanceof Error ? error.message : fallback;
}
