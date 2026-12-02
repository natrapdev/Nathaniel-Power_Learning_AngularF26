import { TestBed } from '@angular/core/testing';
import { MockFlightService } from './mock-flight';

describe('MockAirline', () => {
  let service: MockFlightService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MockFlightService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
