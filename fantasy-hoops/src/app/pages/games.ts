import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GameCard } from '../components/game-card';
import { DataService } from '../data/data.service';

@Component({
  selector: 'app-games',
  imports: [GameCard, RouterLink],
  template: `
    <div class="d-flex justify-content-between align-items-end mb-3">
      <h1 class="m-0">Today’s Games</h1>
      <a routerLink="/team" class="text-decoration-none">My team: <strong class="accent">{{ data.teamScore() }}</strong> pts</a>
    </div>
    @if (data.games().length === 0 && !data.loading()) { <p class="text-muted">No games found for today.</p> }
    <div class="row g-3">
      @for (g of data.games(); track g.id) {
        <div class="col-12 col-md-6 col-lg-4"><app-game-card [game]="g" /></div>
      }
    </div>
  `,
})
export class Games {
  data = inject(DataService);
}
