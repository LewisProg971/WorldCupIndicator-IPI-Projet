import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Api, Joueur, Ligue, Pronostic, Rencontre, messageErreur } from './api';

type Page = 'matchs' | 'pronostics' | 'ligues' | 'classement' | 'joueur' | 'gestion';
type Filtre = 'TOUS' | 'A_VENIR' | 'TERMINE';

@Component({
  selector: 'app-dashboard',
  imports: [DatePipe, DecimalPipe, FormsModule, RouterLink],
  templateUrl: './dashboard.html'
})
export class Dashboard {
  private readonly route = inject(ActivatedRoute);
  protected readonly api = inject(Api);
  protected readonly page: Page = this.route.snapshot.data['page'];
  protected readonly matchs = signal<Rencontre[]>([]);
  protected readonly pronostics = signal<Pronostic[]>([]);
  protected readonly ligues = signal<Ligue[]>([]);
  protected readonly classement = signal<Joueur[]>([]);
  protected readonly filtre = signal<Filtre>('TOUS');
  protected readonly ligueActive = signal<number | undefined>(undefined);
  protected readonly edition = signal<number | null>(null);
  protected readonly chargement = signal(false);
  protected readonly classementEnCours = signal(false);
  protected readonly envoi = signal(false);
  protected readonly erreur = signal('');
  protected readonly erreurAction = signal('');
  protected readonly erreurClassement = signal('');
  protected readonly confirmation = signal('');
  private readonly maintenant = signal(Date.now());

  protected readonly filtres: { value: Filtre; label: string }[] = [
    { value: 'TOUS', label: 'Tous' },
    { value: 'A_VENIR', label: 'À venir' },
    { value: 'TERMINE', label: 'Terminés' }
  ];

  protected readonly matchsFiltres = computed(() => {
    const filtre = this.filtre();
    return this.matchs().filter((match) => filtre === 'TOUS' || match.statut === filtre);
  });

  protected readonly totalPoints = computed(() => this.pronostics().reduce((somme, prono) => somme + (prono.pointsGagnes ?? 0), 0));

  protected readonly titres: Record<Page, string> = {
    matchs: 'Calendrier des matchs',
    pronostics: 'Mes pronostics',
    ligues: 'Mes ligues',
    classement: 'Classement',
    joueur: 'Espace joueur',
    gestion: 'Gestion des matchs de test'
  };

  constructor() {
    if (this.page === 'matchs') {
      const interval = setInterval(() => this.maintenant.set(Date.now()), 1000);
      inject(DestroyRef).onDestroy(() => clearInterval(interval));
    }
    void this.charger();
  }

  protected async charger() {
    this.chargement.set(true);
    this.erreur.set('');
    try {
      switch (this.page) {
        case 'matchs':
        case 'gestion':
          this.matchs.set(this.trierMatchs(await this.api.matchs()));
          break;
        case 'pronostics':
          if (this.api.joueur()) this.pronostics.set((await this.api.pronostics()).reverse());
          break;
        case 'ligues':
          if (this.api.joueur()) this.ligues.set(await this.api.ligues());
          break;
        case 'classement': {
          const [joueurs, ligues] = await Promise.all([
            this.api.classement(),
            this.api.joueur() ? this.api.ligues() : Promise.resolve([])
          ]);
          this.classement.set(joueurs);
          this.ligues.set(ligues);
          const selection = this.route.snapshot.queryParamMap.get('ligue');
          if (selection && ligues.some((ligue) => ligue.id === Number(selection))) {
            await this.choisirClassement(selection);
          }
          break;
        }
      }
    } catch (error) {
      this.erreur.set(messageErreur(error, 'Impossible de charger cette page.'));
    } finally {
      this.chargement.set(false);
    }
  }

  protected peutPronostiquer(match: Rencontre) {
    return match.statut === 'A_VENIR' && new Date(match.dateCoupDenvoi).getTime() > this.maintenant();
  }

  protected modifierEdition(id: number | null) {
    this.erreurAction.set('');
    this.confirmation.set('');
    this.edition.set(id);
  }

  protected async pronostiquer(formulaire: NgForm, match: Rencontre) {
    const { gauche, droite } = formulaire.value;
    if (formulaire.invalid || !this.scoresValides(gauche, droite)) return;
    if (Date.now() >= new Date(match.dateCoupDenvoi).getTime() || !this.peutPronostiquer(match)) {
      this.erreurAction.set('Les pronostics sont clos pour ce match.');
      return;
    }
    await this.action(async () => {
      await this.api.pronostiquer(match.id, gauche, droite);
      this.edition.set(null);
    }, 'Pronostic enregistré.', 'Impossible d’enregistrer le pronostic.');
  }

  protected async inscription(formulaire: NgForm) {
    const { pseudo, password } = formulaire.value;
    if (formulaire.invalid || !pseudo.trim()) return;
    await this.action(async () => {
      await this.api.inscrire(pseudo.trim(), password);
      formulaire.resetForm();
    }, 'Votre compte joueur a été créé.', 'Inscription impossible. Vérifiez que le pseudo est disponible.');
  }

  protected async retrouver(formulaire: NgForm) {
    const { identifiant } = formulaire.value;
    if (formulaire.invalid || !Number.isSafeInteger(identifiant) || identifiant < 1) return;
    await this.action(
      () => this.api.retrouverJoueur(identifiant),
      'Session joueur ouverte.',
      'Impossible de retrouver ce joueur.'
    );
  }

  protected quitterSession() {
    this.api.fermerSession();
    this.erreurAction.set('');
    this.confirmation.set('Session joueur fermée.');
  }

  protected async creerLigue(formulaire: NgForm) {
    const nom = formulaire.value.nom?.trim();
    if (formulaire.invalid || !nom) return;
    await this.action(async () => {
      this.ajouterLigue(await this.api.creerLigue(nom));
      formulaire.resetForm();
    }, 'Ligue créée. Vous pouvez partager son code d’invitation.', 'Impossible de créer la ligue.');
  }

  protected async rejoindreLigue(formulaire: NgForm) {
    const code = formulaire.value.code?.trim().toUpperCase();
    if (formulaire.invalid || !code) return;
    await this.action(async () => {
      this.ajouterLigue(await this.api.rejoindreLigue(code));
      formulaire.resetForm();
    }, 'Vous êtes membre de la ligue.', 'Impossible de rejoindre la ligue.');
  }

  protected async choisirClassement(value: string) {
    const id = value === '' ? undefined : Number(value);
    this.ligueActive.set(id);
    this.erreurClassement.set('');
    this.classementEnCours.set(true);
    try {
      this.classement.set(await this.api.classement(id));
    } catch (error) {
      this.erreurClassement.set(messageErreur(error, 'Impossible de charger ce classement.'));
    } finally {
      this.classementEnCours.set(false);
    }
  }

  protected async creerMatch(formulaire: NgForm) {
    const { equipeA, equipeB, date } = formulaire.value;
    if (formulaire.invalid || !equipeA.trim() || !equipeB.trim()) return;
    await this.action(async () => {
      const match = await this.api.creerMatch(equipeA.trim(), equipeB.trim(), date);
      this.matchs.update((liste) => this.trierMatchs([...liste, match]));
      formulaire.resetForm();
    }, 'Match de test créé.', 'Impossible de créer le match.');
  }

  protected async saisirScore(formulaire: NgForm) {
    const { matchId, gauche, droite } = formulaire.value;
    if (formulaire.invalid || !matchId || !this.scoresValides(gauche, droite)) return;
    await this.action(async () => {
      const match = await this.api.saisirScore(Number(matchId), gauche, droite);
      this.matchs.update((liste) => liste.map((item) => item.id === match.id ? match : item));
      formulaire.resetForm();
    }, 'Score final validé et points calculés.', 'Impossible de valider le score.');
  }

  private ajouterLigue(ligue: Ligue) {
    this.ligues.update((liste) => [...liste.filter((item) => item.id !== ligue.id), ligue]);
  }

  private trierMatchs(liste: Rencontre[]) {
    return liste.sort((a, b) => new Date(a.dateCoupDenvoi).getTime() - new Date(b.dateCoupDenvoi).getTime());
  }

  private scoresValides(gauche: unknown, droite: unknown) {
    const valide = (score: unknown) => typeof score === 'number' && Number.isInteger(score) && score >= 0 && score <= 2147483647;
    const scoresValides = valide(gauche) && valide(droite);
    if (!scoresValides) this.erreurAction.set('Saisissez deux scores entiers positifs ou nuls.');
    return scoresValides;
  }

  private async action(operation: () => Promise<void>, succes: string, echec: string) {
    if (this.envoi()) return;
    this.envoi.set(true);
    this.erreurAction.set('');
    this.confirmation.set('');
    try {
      await operation();
      this.confirmation.set(succes);
    } catch (error) {
      this.erreurAction.set(messageErreur(error, echec));
    } finally {
      this.envoi.set(false);
    }
  }
}

