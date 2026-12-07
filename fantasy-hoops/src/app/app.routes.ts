import { Routes } from '@angular/router';
import { Games } from './pages/games';
import { GameDetail } from './pages/game-detail';
import { MyTeam } from './pages/my-team';
import { Players } from './pages/players';

export const routes: Routes = [
  { path: '', component: Games, title: 'Today’s Games' },
  { path: 'game/:id', component: GameDetail, title: 'Game' },
  { path: 'team', component: MyTeam, title: 'My Team' },
  { path: 'players', component: Players, title: 'Players' },
  { path: '**', redirectTo: '' },
];
