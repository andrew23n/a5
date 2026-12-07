export type GameState = 'pre' | 'in' | 'post';

export interface TeamScore {
  id: string;
  name: string;
  abbr: string;
  logo?: string;
  score: number;
}

export interface Game {
  id: string;
  startTime: string;
  state: GameState;
  detail: string; // e.g. "Q3 4:12" or "Final"
  home: TeamScore;
  away: TeamScore;
}

export interface Player {
  id: string;
  name: string;
  pos?: string;
  headshot?: string;
  teamId: string;
  teamAbbr: string;
}

export interface BoxScoreLine {
  gameId: string;
  player: Player;
  min: string;
  pts: number;
  reb: number;
  ast: number;
  stl: number;
  blk: number;
  tov: number;
  fg3m: number;
}

// What gets saved to IndexedDB (as a JSON string)
export interface RosterEntry {
  playerId: string;
  name: string;
  teamId: string;
  teamAbbr: string;
  pos?: string;
  headshot?: string;
}

export interface ScoringRules {
  pts: number; reb: number; ast: number; stl: number; blk: number; tov: number; fg3m: number;
}
