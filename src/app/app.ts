import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { RouteGuardToggleService } from './route-guard-toggle-service';
import { LoadingService } from './services/loading/loading-service';
import { MatToolbar, MatToolbarRow } from '@angular/material/toolbar';
import { MatButton } from '@angular/material/button';

@Component({
  imports: [RouterOutlet, RouterLinkActive, RouterLink, MatToolbarRow, MatToolbar, MatButton],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  loadingService = inject(LoadingService);
  editGuard = inject(RouteGuardToggleService);
}
