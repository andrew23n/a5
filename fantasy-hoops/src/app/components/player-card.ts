import { Component, computed, inject, input } from '@angular/core';
import { BoxScoreLine } from '../data/models';
import { RosterService } from '../data/roster.service';
import { fantasyPoints } from '../data/scoring';

@Component({
  selector: 'app-player-card',
  template: `
    <div class="card player-card h-100">
      <div class="card-body d-flex gap-3 align-items-center">
        @if (line().player.headshot) { <img class="headshot" [src]="line().player.headshot" alt="" width="56" height="42" /> }
        <div class="flex-grow-1">
          <div class="fw-bold">{{ line().player.name }}
            <span class="text-muted small">{{ line().player.teamAbbr }} {{ line().player.pos }}</span></div>
          <div class="small">{{ line().pts }} PTS · {{ line().reb }} REB · {{ line().ast }} AST · {{ line().stl }} STL · {{ line().blk }} BLK · {{ line().tov }} TO</div>
        </div>
        <div class="text-end">
          <div class="fp" title="Fantasy points">{{ fp() }}</div>
          <button class="btn btn-sm" [class]="added() ? 'btn-outline-light' : 'btn-accent'" (click)="toggle()"
                  [attr.aria-label]="(added() ? 'Remove ' : 'Add ') + line().player.name + (added() ? ' from' : ' to') + ' my team'">
            {{ added() ? 'Remove' : 'Add' }}
          </button>
        </div>
      </div>
    </div>
  `,
})
export class PlayerCard {
  private roster = inject(RosterService);
  line = input.required<BoxScoreLine>();
  fp = computed(() => fantasyPoints(this.line()));
  added = computed(() => this.roster.has(this.line().player.id) && this.roster.roster().length > 0);

  toggle(): void {
    const p = this.line().player;
    this.roster.has(p.id) ? this.roster.remove(p.id) : this.roster.add(p);
  }
}
