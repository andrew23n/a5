import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar';
import { DataService } from './data/data.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  template: `
    <app-navbar />
    <main class="container py-4"><router-outlet /></main>
    <div class="visually-hidden" aria-live="polite">{{ data.announcement() }}</div>
    <footer class="container pb-4 small text-muted">Data: ESPN public endpoints (unofficial).</footer>
  `,
})
export class App {
  data = inject(DataService);
}
