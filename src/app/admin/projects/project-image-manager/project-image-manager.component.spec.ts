import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectImageManagerComponent } from './project-image-manager.component';

describe('ProjectImageManagerComponent', () => {
  let component: ProjectImageManagerComponent;
  let fixture: ComponentFixture<ProjectImageManagerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProjectImageManagerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectImageManagerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
