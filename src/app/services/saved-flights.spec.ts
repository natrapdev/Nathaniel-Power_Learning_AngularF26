import { TestBed } from '@angular/core/testing';
import { SavedFlights } from './saved-flights';

describe('SavedFlights', () => {
  let service: SavedFlights;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SavedFlights);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
