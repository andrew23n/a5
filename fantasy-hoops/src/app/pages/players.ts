import { Component, computed, inject, signal } from '@angular/core';
import { PlayerPoolService } from '../data/player-pool.service';
import { RosterService } from '../data/roster.service';

@Component({
  selector: 'app-players',
  template: `
    <h1>Players</h1>
    <label for="q" class="form-label">Search all NBA players</label>
    <input id="q" class="form-control mb-3" type="search" placeholder="Name or team (e.g. Curry, GS)"
           (input)="q.set($any($event.target).value)" />

    @if (pool.loading()) { <p class="text-muted">Loading player list…</p> }
    @if (pool.error()) {
      <p class="text-warning" role="alert">{{ pool.error() }}
        <button class="btn btn-sm btn-outline-light ms-2" (click)="pool.load()">Retry</button></p>
    }
    @if (q().trim().length < 2) { <p class="text-muted">Type at least 2 letters to search.</p> }
    @else if (!pool.loading() && results().length === 0) { <p class="text-muted">No players match.</p> }

    <div class="row g-3">
      @for (p of results(); track p.id) {
        <div class="col-12 col-lg-6">
          <div class="card h-100"><div class="card-body d-flex gap-3 align-items-center">
            @if (p.headshot) { <img class="headshot" [src]="p.headshot" alt="" width="56" height="42" /> }
            <div class="flex-grow-1">
              <div class="fw-bold">{{ p.name }}</div>
              <div class="small text-muted">{{ p.teamAbbr }} {{ p.pos }}</div>
            </div>
            <button class="btn btn-sm" [class]="roster.has(p.id) ? 'btn-outline-light' : 'btn-accent'"
                    (click)="roster.has(p.id) ? roster.remove(p.id) : roster.add(p)"
                    [attr.aria-label]="(roster.has(p.id) ? 'Remove ' : 'Add ') + p.name + (roster.has(p.id) ? ' from' : ' to') + ' my team'">
              {{ roster.has(p.id) ? 'Remove' : 'Add' }}
            </button>
          </div></div>
        </div>
      }
    </div>
  `,
})
export class Players {
  pool = inject(PlayerPoolService);
  roster = inject(RosterService);
  q = signal('');
  results = computed(() => {
    const t = this.q().trim().toLowerCase();
    if (t.length < 2) return [];
    return this.pool.pool()
      .filter((p) => p.name.toLowerCase().includes(t) || p.teamAbbr.toLowerCase() === t)
      .slice(0, 40);
  });
}