import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AdminService } from '../admin.service';
import { ExperienceRequest } from '../models/experience-request.model';
import { ExperienceResponse } from '../models/experience-response.model';
import { ExperienceType } from '../models/experience-type.enum';

@Component({
  selector: 'app-experience-form',
  standalone: false,
  templateUrl: './experience-form.component.html',
  styleUrls: ['./experience-form.component.scss'],
})
export class ExperienceFormComponent implements OnInit {
  experienceForm: FormGroup;
  isEditMode: boolean = false;
  experienceId: number | null = null;
  experienceTypes = Object.values(ExperienceType);

  constructor(
    private fb: FormBuilder,
    private adminService: AdminService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.experienceForm = this.fb.group({
      company: ['', Validators.required],
      title: ['', Validators.required],
      location: [''],
      startDate: ['', Validators.required],
      endDate: [''],
      isCurrent: [false],
      description: ['', Validators.required],
      type: [null, Validators.required],
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('experienceId');
      if (id) {
        this.isEditMode = true;
        this.experienceId = +id;
        this.loadExperienceData(this.experienceId);
      }
    });
  }

  loadExperienceData(id: number): void {
    this.adminService.getExperienceById(id).subscribe({
      next: (experience: ExperienceResponse) => {
        this.experienceForm.patchValue({
          company: experience.company,
          title: experience.title,
          location: experience.location,
          startDate: experience.startDate,
          endDate: experience.endDate,
          isCurrent: experience.isCurrent,
          description: experience.description,
          type: experience.type,
        });
      },
      error: (err) => {
        console.error('Failed to load experience data:', err);
        // Optionally redirect or show an error message
      },
    });
  }

  onSubmit(): void {
    if (this.experienceForm.valid) {
      const formValue: ExperienceRequest = this.experienceForm.value;

      if (this.isEditMode && this.experienceId !== null) {
        this.adminService
          .updateExperience(this.experienceId, formValue)
          .subscribe({
            next: () => {
              this.router.navigate(['/admin/experiences']);
            },
            error: (err) => {
              console.error('Failed to update experience:', err);
            },
          });
      } else {
        this.adminService.createExperience(formValue).subscribe({
          next: () => {
            this.router.navigate(['/admin/experiences']);
          },
          error: (err) => {
            console.error('Failed to create experience:', err);
          },
        });
      }
    }
  }
}
