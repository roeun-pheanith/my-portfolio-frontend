import { TestBed } from '@angular/core/testing';

import { AdminPortfolioService } from './admin-portfolio.service';

describe('AdminPortfolioService', () => {
  let service: AdminPortfolioService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdminPortfolioService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
