import { TestBed } from '@angular/core/testing';

import { AdminExperienceService } from './admin-experience.service';

describe('AdminExperienceService', () => {
  let service: AdminExperienceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdminExperienceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
