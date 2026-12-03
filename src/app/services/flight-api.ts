import { computed, effect, inject, Service, signal } from '@angular/core';
import { Flight } from '../shared/models/flight';
import { HttpClient } from '@angular/common/http';
import { FLIGHT_CONFIG } from '../config/flight.config';
import { map } from 'rxjs';
import { PageEvent } from '@angular/material/paginator';


@Service()
export class FlightApiService {
  private http = inject(HttpClient);
  private config = inject(FLIGHT_CONFIG);

  private flights = signal<Flight[]>([]);
  flightList = this.flights.asReadonly();
  error = signal<string | null>(null);

  pageIndex = signal(0);
  pageSize = signal(10);
  readonly pageSizes = [10, 20, 40];

  flightCount = computed(() => this.flightList().length);

  constructor() {
    effect(() => {
      this.load();
    });
  }

  load() {
    this.error.set(null);

    this.http
      .get<{ data: Flight[] }>(`${this.config.apiBaseUrl}`, {
        params: {
          access_key: 'ae1f4a4b5b79aea451d8909453453734',
          limit: this.pageSize(),
          offset: this.pageSize() * this.pageIndex(),
        },
      })
      .pipe(map((response) => response.data ?? []))
      .subscribe({
        next: (list) => {
          const processedList = list.map((flight, index) => ({
            ...flight,
            id: `${flight.flight_date ?? 'nodate'}-${flight.flight?.iata || flight.flight?.number}`,
          }));
          this.flights.set(processedList);
        },
        error: () => {
          this.error.set('Could not load flight data from AviationStack.');
        },
      });
  }

  filterType = this.config.defaultStatus;
  filteredFlightList = computed(() =>
    this.flightList().filter((a) => a.flight_status === this.filterType),
  );
  filteredFlightCount = computed(() => this.filteredFlightList().length);

  addFlight(newFlight: Flight) {
    this.flights.update((list) => [...list, newFlight]);

    console.log(this.flightList());
  }

  removeFlight(id: string | number) {
    this.flights.update((list) => list.filter((f) => f.id !== id));
  }

  updateFlight(updated: Flight) {
    this.flights.update((list) => list.map((f) => (f.id == updated.id ? { ...f, ...updated } : f)));
  }

  onPage(e: PageEvent) {
    this.pageIndex.set(e.pageIndex);
    this.pageSize.set(e.pageSize);
  }

  resetPage() {
    this.pageIndex.set(0);
  }
}
