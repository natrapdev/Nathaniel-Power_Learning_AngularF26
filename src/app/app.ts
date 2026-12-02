import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { RouteGuardToggleService } from './route-guard-toggle-service';
import { LoadingService } from './services/loading/loading-service';

@Component({
  imports: [RouterOutlet, RouterLinkActive, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  loadingService = inject(LoadingService);
  editGuard = inject(RouteGuardToggleService);
}
