import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PlayerCard } from '../components/player-card';
import { DataService } from '../data/data.service';
import { RosterService } from '../data/roster.service';

@Component({
  selector: 'app-my-team',
  imports: [PlayerCard, RouterLink],
  template: `
    <h1>My Team</h1>
    <div class="card mb-4"><div class="card-body d-flex justify-content-between align-items-center">
      <span class="text-muted">Fantasy total</span><span class="big">{{ data.teamScore() }}</span></div></div>
    @if (roster.roster().length === 0) {
      <p>No players yet. Open a game or the <a routerLink="/players">Players</a> page and tap Add.</p>
    }
    <div class="row g-3">
      @for (e of entries(); track e.entry.playerId) {
        <div class="col-12 col-lg-6">
          @if (e.line) { <app-player-card [line]="e.line" /> } @else {
            <div class="card h-100"><div class="card-body d-flex justify-content-between align-items-center">
              <div><strong>{{ e.entry.name }}</strong> <span class="text-muted small">{{ e.entry.teamAbbr }}</span>
                <div class="small text-muted">No stats yet today</div></div>
              <button class="btn btn-sm btn-outline-light" (click)="roster.remove(e.entry.playerId)"
                      [attr.aria-label]="'Remove ' + e.entry.name">Remove</button>
            </div></div>
          }
        </div>
      }
    </div>
  `,
})
export class MyTeam {
  data = inject(DataService);
  roster = inject(RosterService);
  entries = computed(() =>
    this.roster.roster().map((entry) => ({ entry, line: this.data.lines().find((l) => l.player.id === entry.playerId) })));
}
