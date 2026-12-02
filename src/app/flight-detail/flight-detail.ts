import { Component, input, computed, inject } from '@angular/core';
import { FlightService } from '../services/flight';
import { Router, RouterLink } from '@angular/router';
import { LoadingService } from '../services/loading/loading-service';
import { DatePipe, TitleCasePipe } from '@angular/common';
import { SavedFlights } from '../services/saved-flights';
import { MatCard, MatCardActions, MatCardContent, MatCardHeader, MatCardSubtitle, MatCardTitle } from '@angular/material/card';
import { MatChip, MatChipSet } from '@angular/material/chips';
import { MatDivider } from '@angular/material/list';
import { MatIcon } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';

@Component({
  imports: [
    RouterLink,
    DatePipe,
    TitleCasePipe,
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    MatCardContent,
    MatChipSet,
    MatChip,
    MatDivider,
    MatCardActions,
    MatIcon,
    MatButton,
  ],
  selector: 'app-flight-detail',
  styleUrl: './flight-detail.css',
  templateUrl: './flight-detail.html',
})
export class FlightDetail {
  id = input.required<string>();
  private router = inject(Router);
  private saveService = inject(SavedFlights);

  private openTime = 0;
  private flightInfo = '';

  private service = inject(FlightService);
  loadingService = inject(LoadingService);

  flight = computed(() => this.service.flightList().find((a) => a.id == this.id()));

  readonly isFlightSaved = computed(() => {
    const current = this.flight();
    return current ? this.saveService.isSaved(current.id) : false;
  });

  toggleSave() {
    const flight = this.flight();

    if (flight) {
      this.saveService.toggle(flight.id);
    }
  }

  goBack(): void {
    this.router.navigate(['flights']);
  }

  ngOnInit() {
    this.openTime = Date.now();
    this.flightInfo = `Flight ID: ${this.id()}`;
    console.log(`[lifecycle] opened: ${this.flightInfo}`);
  }

  ngOnDestroy() {
    const elapsedSeconds = Math.round((Date.now() - this.openTime) / 1000);
    console.log(`[lifecycle] closed: ${this.flightInfo} after ${elapsedSeconds} seconds.`);
  }
}
