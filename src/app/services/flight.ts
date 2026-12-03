import { Service, signal, computed, effect, inject } from '@angular/core';
import { Flight } from '../shared/models/flight';
import { FLIGHT_CONFIG } from '../config/flight.config';
import { SavedFlights } from './saved-flights';
import { PageEvent } from '@angular/material/paginator';

@Service()
export class FlightService {
  private config = inject(FLIGHT_CONFIG);
  protected flights = signal<Flight[]>([]);
  private saved = inject(SavedFlights);

  flightList = this.flights.asReadonly();
  flightCount = computed(() => this.flightList().length);

  filterType = this.saved.statusFilter;
  filteredFlightList = computed(() =>
    this.flightList().filter((a) => a.flight_status === this.filterType()),
  );
  filteredFlightCount = computed(() => this.filteredFlightList().length);

  pageIndex = signal(0);
  pageSize = signal(10);
  readonly pageSizes = [10, 20, 40];

  constructor() {
    effect(() => {
      console.log('Flight count is now', this.flightCount());
    });
  }

  setFilterType(status: string) {
    this.saved.setStatusFilter(status);
  }

  addFlight(newFlight: Flight) {
    this.flights.update((list) => [...list, newFlight]);

    console.log(this.flightList());
  }

  removeFlight(id: string | Number) {
    this.flights.update((list) => list.filter((a) => a.id !== id));
  }

  updateFlight(updated: Flight) {
    this.flights.update((list) => list.map((a) => (a.id == updated.id ? { ...a, ...updated } : a)));
  }

  onPage(e: PageEvent) {
    this.pageIndex.set(e.pageIndex);
    this.pageSize.set(e.pageSize);
  }

  resetPage() {
    this.pageIndex.set(0);
  }
}
