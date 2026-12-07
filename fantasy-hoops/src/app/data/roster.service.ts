import { Injectable, signal } from '@angular/core';
import { Player, RosterEntry } from './models';
import { kvGet, kvSet } from './store';

@Injectable({ providedIn: 'root' })
export class RosterService {
  readonly roster = signal<RosterEntry[]>([]);

  constructor() {
    kvGet('roster').then((s) => {
      try { if (s) this.roster.set(JSON.parse(s)); } catch { /* ignore bad data */ }
    });
  }

  has(playerId: string): boolean {
    return this.roster().some((p) => p.playerId === playerId);
  }

  add(p: Player): void {
    if (this.has(p.id)) return;
    this.roster.update((r) => [...r, {
      playerId: p.id, name: p.name, teamId: p.teamId,
      teamAbbr: p.teamAbbr, pos: p.pos, headshot: p.headshot,
    }]);
    this.save();
  }

  remove(playerId: string): void {
    this.roster.update((r) => r.filter((p) => p.playerId !== playerId));
    this.save();
  }

  private save(): void {
    kvSet('roster', JSON.stringify(this.roster()));
  }
}
