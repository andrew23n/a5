import { Injectable, computed, signal } from '@angular/core';
import { BoxScoreLine, Game } from './models';
import { SITE, WEB, parseBoxScore, parseScoreboard } from './espn.adapter';
import { RosterService } from './roster.service';
import { fantasyPoints } from './scoring';
import { kvGet, kvSet } from './store';

const COOLDOWN_SECONDS = 60;

@Injectable({ providedIn: 'root' })
export class DataService {
  readonly games = signal<Game[]>([]);
  readonly lines = signal<BoxScoreLine[]>([]); // every player line from today's started games
  readonly lastUpdated = signal<Date | null>(null);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);
  readonly cooldown = signal(0);
  readonly announcement = signal(''); // bind to an aria-live region

  readonly canRefresh = computed(() => !this.loading() && this.cooldown() === 0);

  readonly rosterLines = computed(() => {
    const ids = new Set(this.roster.roster().map((p) => p.playerId));
    return this.lines().filter((l) => ids.has(l.player.id));
  });
  readonly teamScore = computed(() =>
    Math.round(this.rosterLines().reduce((s, l) => s + fantasyPoints(l), 0) * 10) / 10);

  constructor(private roster: RosterService) {
    this.init();
  }

  private async init(): Promise<void> {
    // Show the last saved snapshot instantly, then fetch fresh data once.
    try {
      const raw = await kvGet('snapshot');
      if (raw) {
        const s = JSON.parse(raw);
        this.games.set(s.games ?? []);
        this.lines.set(s.lines ?? []);
        this.lastUpdated.set(s.updatedAt ? new Date(s.updatedAt) : null);
      }
    } catch { /* ignore */ }
    await this.refresh(true);
  }

  /** The ONLY place the API is called: on app open and when the refresh button is clicked. */
  async refresh(initial = false): Promise<void> {
    if (!initial && !this.canRefresh()) return;
    this.loading.set(true);
    this.error.set(null);
    try {
      const games = parseScoreboard(await this.getJson(`${SITE}/scoreboard`));
      const started = games.filter((g) => g.state !== 'pre');
      const results = await Promise.allSettled(
        started.map(async (g) => parseBoxScore(await this.getJson(`${WEB}/summary?event=${g.id}`), g.id)),
      );
      const lines = results.flatMap((r) => (r.status === 'fulfilled' ? r.value : []));
      const failed = results.filter((r) => r.status === 'rejected').length;

      this.games.set(games);
      this.lines.set(lines);
      this.lastUpdated.set(new Date());
      kvSet('snapshot', JSON.stringify({ games, lines, updatedAt: new Date().toISOString() }));
      this.announcement.set(
        `Scores updated. ${this.rosterLines().length} of your players have stats.` +
        (failed ? ` ${failed} game(s) failed to load.` : ''));
    } catch (e) {
      this.error.set('Could not load games. Showing the last saved data.');
      this.announcement.set('Update failed.');
    } finally {
      this.loading.set(false);
      this.startCooldown();
    }
  }

  private startCooldown(): void {
    this.cooldown.set(COOLDOWN_SECONDS);
    const t = setInterval(() => {
      this.cooldown.update((c) => Math.max(0, c - 1));
      if (this.cooldown() === 0) clearInterval(t);
    }, 1000);
  }

  private async getJson(url: string): Promise<any> {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${res.status} ${url}`);
    return res.json();
  }
}
