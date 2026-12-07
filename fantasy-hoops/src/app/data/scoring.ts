import { BoxScoreLine, ScoringRules } from './models';

// configurable to specific league scoring (my fantasy league has this scoring)
export const DEFAULT_RULES: ScoringRules = {
  pts: 1, reb: 1, ast: 2, stl: 4, blk: 4, tov: -2, fg3m: 1,
};

export function fantasyPoints(l: BoxScoreLine, r: ScoringRules = DEFAULT_RULES): number {
  const total =
    l.pts * r.pts + l.reb * r.reb + l.ast * r.ast +
    l.stl * r.stl + l.blk * r.blk + l.tov * r.tov + l.fg3m * r.fg3m;
  return Math.round(total * 10) / 10;
}
