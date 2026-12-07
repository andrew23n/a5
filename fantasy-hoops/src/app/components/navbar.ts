import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DataService } from '../data/data.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, DatePipe],
  template: `
    <nav class="topbar" aria-label="Main">
      <div class="container d-flex flex-wrap align-items-center gap-3 py-3">
        <a class="brand me-auto" routerLink="/">HOOPS<span>TRACKER</span></a>
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Games</a>
        <a routerLink="/team" routerLinkActive="active">My Team</a>
        <a routerLink="/players" routerLinkActive="active">Players</a>
        <div class="d-flex align-items-center gap-2">
          @if (data.lastUpdated(); as t) { <small class="text-muted">Updated {{ t | date: 'shortTime' }}</small> }
          <button class="btn btn-accent btn-sm" (click)="data.refresh()" [disabled]="!data.canRefresh()">
            @if (data.loading()) { Loading… } @else if (data.cooldown() > 0) { Refresh ({{ data.cooldown() }}s) } @else { Refresh }
          </button>
        </div>
      </div>
      @if (data.error()) { <div class="container pb-2 text-warning small" role="alert">{{ data.error() }}</div> }
    </nav>
  `,
})
export class Navbar {
  data = inject(DataService);
}
