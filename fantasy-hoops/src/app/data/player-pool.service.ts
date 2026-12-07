import { Injectable, signal } from '@angular/core';
import { Player } from './models';
import { SITE, parseRoster } from './espn.adapter';
import { kvGet, kvSet } from './store';

// ESPN team IDs and abbreviations (stable). Used instead of the CORS-blocked /teams endpoint.
const NBA_TEAMS = [
  ['1', 'ATL'], ['2', 'BOS'], ['3', 'NO'], ['4', 'CHI'], ['5', 'CLE'], ['6', 'DAL'],
  ['7', 'DEN'], ['8', 'DET'], ['9', 'GS'], ['10', 'HOU'], ['11', 'IND'], ['12', 'LAC'],
  ['13', 'LAL'], ['14', 'MIA'], ['15', 'MIL'], ['16', 'MIN'], ['17', 'BKN'], ['18', 'NY'],
  ['19', 'ORL'], ['20', 'PHI'], ['21', 'PHX'], ['22', 'POR'], ['23', 'SAC'], ['24', 'SA'],
  ['25', 'OKC'], ['26', 'UTAH'], ['27', 'WSH'], ['28', 'TOR'], ['29', 'MEM'], ['30', 'CHA'],
].map(([id, abbr]) => ({ id, abbr }));

const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000; // rosters rarely change: reuse saved copy for a week

@Injectable({ providedIn: 'root' })
export class PlayerPoolService {
  readonly pool = signal<Player[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  constructor() {
    this.init();
  }

  private async init(): Promise<void> {
    try {
      const raw = await kvGet('pool');
      if (raw) {
        const s = JSON.parse(raw);
        if (s.players?.length) {
          this.pool.set(s.players);
          if (Date.now() - s.savedAt < MAX_AGE_MS) return; // fresh enough: no API calls
        }
      }
    } catch { /* fall through to a fresh load */ }
    await this.load();
  }

  /** One-time bulk load: 1 teams call + 1 roster call per team, then cached. */
  async load(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);
    try {
      const teams = NBA_TEAMS; // ESPN's /teams endpoint is blocked by CORS, but /teams/{id}/roster is not
      const results = await Promise.allSettled(
        teams.map(async (t) => parseRoster(await this.getJson(`${SITE}/teams/${t.id}/roster`), t)),
      );
      const players = results.flatMap((r) => (r.status === 'fulfilled' ? r.value : []));
      if (!players.length) throw new Error('No players parsed');
      this.pool.set(players);
      kvSet('pool', JSON.stringify({ players, savedAt: Date.now() }));
    } catch {
      this.error.set('Could not load the player list.');
    } finally {
      this.loading.set(false);
    }
  }

  private async getJson(url: string): Promise<any> {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${res.status} ${url}`);
    return res.json();
  }
}