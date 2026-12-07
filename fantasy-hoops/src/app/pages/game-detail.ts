import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PlayerCard } from '../components/player-card';
import { DataService } from '../data/data.service';

@Component({
  selector: 'app-game-detail',
  imports: [PlayerCard, RouterLink],
  template: `
    <a routerLink="/" class="small">← All games</a>
    @if (game(); as g) {
      <h1 class="mt-2">{{ g.away.name }} {{ g.away.score }} – {{ g.home.score }} {{ g.home.name }}</h1>
      <p class="status" [class.live]="g.state === 'in'">{{ g.detail }}</p>
      @if (g.state === 'pre') { <p class="text-muted">Box score appears once the game starts. Hit Refresh.</p> }
      <div class="row g-4">
        <section class="col-12 col-xl-6"><h2>{{ g.away.abbr }}</h2>
          @for (l of away(); track l.player.id) { <div class="mb-2"><app-player-card [line]="l" /></div> }</section>
        <section class="col-12 col-xl-6"><h2>{{ g.home.abbr }}</h2>
          @for (l of home(); track l.player.id) { <div class="mb-2"><app-player-card [line]="l" /></div> }</section>
      </div>
    } @else { <p class="mt-3">Game not found. Go back and refresh.</p> }
  `,
})
export class GameDetail {
  data = inject(DataService);
  private id = inject(ActivatedRoute).snapshot.paramMap.get('id');
  game = computed(() => this.data.games().find((g) => g.id === this.id));
  private side = (teamId?: string) =>
    this.data.lines().filter((l) => l.gameId === this.id && l.player.teamId === teamId).sort((a, b) => b.pts - a.pts);
  away = computed(() => this.side(this.game()?.away.id));
  home = computed(() => this.side(this.game()?.home.id));
}
