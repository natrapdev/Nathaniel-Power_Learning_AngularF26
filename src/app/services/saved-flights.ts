import { Service, effect, signal } from '@angular/core';

const storageKey = 'flights.saved';
const filterKey = 'flights.statusFilter';
const filters = ['all', 'scheduled', 'active', 'landed', 'cancelled'];

@Service()
export class SavedFlights {
  private _savedIds = signal<string[]>(this.loadFromStorage());
  savedIds = this._savedIds.asReadonly();

  private _statusFilter = signal<string>(this.loadStatusFilter());
  statusFilter = this._statusFilter.asReadonly();

  constructor() {
    effect(() => {
      this.saveToStorage(this._savedIds());
      this.saveStatusFilter(this._statusFilter());
    });
  }

  toggle(id: string): void {
    this._savedIds.update((ids) => (ids.includes(id) ? ids.filter((e) => e !== id) : [...ids, id]));
  }

  isSaved(id: string) {
    return this._savedIds().includes(id);
  }

  private loadFromStorage(): string[] {
    try {
      const raw = localStorage.getItem(storageKey);

      if (!raw) {
        return [];
      }
      const parsed = JSON.parse(raw);

      if (!Array.isArray(parsed)) {
        return [];
      }

      return parsed.filter((item): item is string => typeof item === 'string');
    } catch {
      return [];
    }
  }

  private saveToStorage(ids: string[]) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(ids));
    } catch {}
  }

  setStatusFilter(status: string) {
    this._statusFilter.set(status);
  }

  private loadStatusFilter() {
    try {
      const raw = localStorage.getItem(filterKey);
      console.log(raw);
      if (!raw) {
        return 'all';
      }
      const parsed = JSON.parse(raw);

      return filters.includes(parsed) ? parsed : 'all';
    } catch {
      return 'all';
    }
  }

  private saveStatusFilter(status: string) {
    try {
      localStorage.setItem(filterKey, JSON.stringify(status));
    } catch {}
  }
}
