import { Component, computed, inject, signal } from '@angular/core';
import { FlightListItem } from '../flight-list-item/flight-list-item';
import { FlightListItemEvent } from '../flight-list-item/flight-list-item-event';
import { FlightService } from '../services/flight';
import { FlightApiService } from '../services/flight-api';
import { LoadingService } from '../services/loading/loading-service';
import { ConfirmDelete } from '../directives/confirm-delete';
import { SavedFlights } from '../services/saved-flights';
import { Flight } from '../shared/models/flight';
import { FormsModule } from '@angular/forms';
import { MatFormField, MatLabel } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { MatPaginator } from '@angular/material/paginator';

@Component({
  imports: [
    FlightListItem,
    ConfirmDelete,
    FormsModule,
    MatFormField,
    MatLabel,
    MatSelect,
    MatOption,
    MatPaginator,
  ],
  selector: 'app-flight-list',
  styleUrl: './flight-list.css',
  templateUrl: './flight-list.html',
})
export class FlightList {
  protected flightService = inject(FlightService);
  private loadingService = inject(LoadingService);
  private savedService = inject(SavedFlights);

  isLoading = this.loadingService.isLoading;

  flightList = this.flightService.flightList;
  total = this.flightService.flightCount;
  filterType = this.flightService.filterType;
  filteredFlightList = this.flightService.filteredFlightList;
  filteredFlightCount = this.flightService.filteredFlightCount;

  savedFlightList = computed(() => {
    const flights = this.flightList();
    return this.savedService
      .savedIds()
      .map((id) => flights.find((f) => f.id == id))
      .filter((f): f is Flight => f !== undefined);
  });

  savedFlightCount = computed(() => this.savedFlightList().length);

  onFilterChange(status: string) {
    this.flightService.setFilterType(status);
  }
  onFlightRightClicked(event: FlightListItemEvent) {
    console.log(event);

    this.flightService.removeFlight(event.id);
  }
}
