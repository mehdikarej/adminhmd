import { TestBed } from '@angular/core/testing';

import { EstimateSelectionService } from './estimate-selection.service';

describe('EstimateSelectionService', () => {
  let service: EstimateSelectionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EstimateSelectionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
