import { TestBed } from '@angular/core/testing';

import { AdminSkillService } from './admin-skill.service';

describe('AdminSkillService', () => {
  let service: AdminSkillService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdminSkillService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
