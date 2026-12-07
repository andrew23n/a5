import { BoxScoreLine, Game, GameState, Player, TeamScore } from './models';

export const SITE = 'https://site.api.espn.com/apis/site/v2/sports/basketball/nba';
export const WEB = 'https://site.web.api.espn.com/apis/site/v2/sports/basketball/nba';

const num = (v: unknown): number => {
  const n = parseFloat(String(v ?? ''));
  return Number.isFinite(n) ? n : 0;
};

export function parseScoreboard(json: any): Game[] {
  return (json?.events ?? []).map((e: any): Game => {
    const competitors: any[] = e.competitions?.[0]?.competitors ?? [];
    const side = (homeAway: string): TeamScore => {
      const c = competitors.find((x) => x.homeAway === homeAway);
      return {
        id: String(c?.team?.id ?? ''),
        name: c?.team?.displayName ?? '',
        abbr: c?.team?.abbreviation ?? '',
        logo: c?.team?.logo,
        score: num(c?.score),
      };
    };
    return {
      id: String(e.id),
      startTime: e.date,
      state: (e.status?.type?.state ?? 'pre') as GameState,
      detail: e.status?.type?.shortDetail ?? '',
      home: side('home'),
      away: side('away'),
    };
  });
}

export function parseBoxScore(json: any, gameId: string): BoxScoreLine[] {
  const out: BoxScoreLine[] = [];
  for (const t of json?.boxscore?.players ?? []) {
    const team = t.team ?? {};
    for (const group of t.statistics ?? []) {
      const labels: string[] = group.labels ?? [];
      for (const a of group.athletes ?? []) {
        if (a.didNotPlay || !a.stats?.length) continue;
        const get = (label: string): string => {
          const i = labels.indexOf(label); // map by label, not position
          return i >= 0 ? String(a.stats[i] ?? '') : '';
        };
        const player: Player = {
          id: String(a.athlete?.id ?? ''),
          name: a.athlete?.displayName ?? '',
          pos: a.athlete?.position?.abbreviation,
          headshot: a.athlete?.headshot?.href,
          teamId: String(team.id ?? ''),
          teamAbbr: team.abbreviation ?? '',
        };
        if (!player.id) continue;
        out.push({
          gameId,
          player,
          min: get('MIN'),
          pts: num(get('PTS')),
          reb: num(get('REB')),
          ast: num(get('AST')),
          stl: num(get('STL')),
          blk: num(get('BLK')),
          tov: num(get('TO')),
          fg3m: num(get('3PT').split('-')[0]), // "2-5" -> 2 made
        });
      }
    }
  }
  return out;
}

// ---- Player pool (teams + rosters) ----
export function parseTeams(json: any): { id: string; abbr: string }[] {
  const teams = json?.sports?.[0]?.leagues?.[0]?.teams ?? [];
  return teams
    .map((t: any) => ({ id: String(t.team?.id ?? ''), abbr: t.team?.abbreviation ?? '' }))
    .filter((t: { id: string }) => t.id);
}

export function parseRoster(json: any, team: { id: string; abbr: string }): Player[] {
  const raw: any[] = json?.athletes ?? [];
  // NBA is usually a flat list; some sports group players under `items`.
  const athletes = raw.flatMap((a) => (Array.isArray(a?.items) ? a.items : [a]));
  return athletes
    .filter((a) => a?.id)
    .map((a): Player => ({
      id: String(a.id),
      name: a.displayName ?? a.fullName ?? '',
      pos: a.position?.abbreviation,
      headshot: a.headshot?.href,
      teamId: team.id,
      teamAbbr: team.abbr,
    }));
}