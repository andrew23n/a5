import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Game } from '../data/models';

@Component({
  selector: 'app-game-card',
  imports: [RouterLink, DatePipe],
  template: `
    <a class="card game-card h-100 text-decoration-none" [routerLink]="['/game', game().id]">
      <div class="card-body">
        <div class="d-flex justify-content-between"><span>{{ game().away.name }}</span><strong>{{ game().away.score }}</strong></div>
        <div class="d-flex justify-content-between"><span>{{ game().home.name }}</span><strong>{{ game().home.score }}</strong></div>
        <div class="status mt-2" [class.live]="game().state === 'in'">
          @if (game().state === 'pre') { {{ game().startTime | date: 'shortTime' }} } @else { {{ game().detail }} }
        </div>
      </div>
    </a>
  `,
})
export class GameCard {
  game = input.required<Game>();
}
