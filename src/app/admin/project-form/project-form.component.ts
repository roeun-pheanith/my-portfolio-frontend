import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router'; // <-- Import Router
import { AdminPortfolioService } from '../admin-portfolio.service'; // <-- Import AdminPortfolioService
import { ProjectRequest } from '../models/project-request.model';
import { ProjectResponse } from '../models/project-response.model';
import { ProjectImageManagerComponent } from '../projects/project-image-manager/project-image-manager.component';

@Component({
  selector: 'app-project-create',
  standalone: false,
  templateUrl: './project-form.component.html',
  styleUrls: ['./project-form.component.scss'],
})
export class ProjectFormComponent implements OnInit {
  projectForm: FormGroup;
  isEditMode: boolean = false;
  projectId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private adminPortfolioService: AdminPortfolioService,
    private router: Router,
    private route: ActivatedRoute // <-- Inject ActivatedRoute
  ) {
    this.projectForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      projectUrl: ['', Validators.required],
      githubUrl: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: [''],
      isFeatured: [false],
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('projectId');
      if (id) {
        this.isEditMode = true;
        this.projectId = +id;
        this.loadProjectData(this.projectId);
      }
    });
  }

  loadProjectData(id: number): void {
    this.adminPortfolioService.getProjectById(id).subscribe({
      next: (project: ProjectResponse) => {
        // Patch the form with the fetched project data
        this.projectForm.patchValue({
          title: project.title,
          description: project.description,
          projectUrl: project.projectUrl,
          githubUrl: project.githubUrl,
          startDate: project.startDate,
          endDate: project.endDate,
          isFeatured: project.isFeatured,
        });
      },
      error: (err) => {
        console.error('Failed to load project data:', err);
        // Optionally redirect or show an error message
      },
    });
  }

  onSubmit(): void {
    if (this.projectForm.valid) {
      const formValue: ProjectRequest = this.projectForm.value;

      if (this.isEditMode && this.projectId !== null) {
        this.adminPortfolioService
          .updateProject(this.projectId, formValue)
          .subscribe({
            next: () => {
              console.log('Project updated successfully.');
              this.router.navigate(['/admin/projects']);
            },
            error: (err) => {
              console.error('Failed to update project:', err);
            },
          });
      } else {
        this.adminPortfolioService.createProject(formValue).subscribe({
          next: () => {
            console.log('Project created successfully.');
            this.router.navigate(['/admin/projects']);
          },
          error: (err) => {
            console.error('Failed to create project:', err);
          },
        });
      }
    }
  }
}
