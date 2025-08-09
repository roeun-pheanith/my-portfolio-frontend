import { Component, OnInit } from '@angular/core';
import { AdminPortfolioService } from '../admin-portfolio.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { ProjectResponse } from '../models/project-response.model';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-project-list',
  standalone: false,
  templateUrl: './project-list.component.html',
  styleUrls: ['./project-list.component.scss'],
})
export class ProjectListComponent implements OnInit {
  projects: ProjectResponse[] = [];

  constructor(private adminPortfolioService: AdminPortfolioService) {}

  ngOnInit(): void {
    this.fetchProjects();
  }

  fetchProjects(): void {
    this.adminPortfolioService.getAllProjects().subscribe({
      next: (page) => {
        this.projects = page.content;
        console.log(this.projects);
      },
      error: (err) => {
        console.error('Failed to fetch projects:', err);
      },
    });
  }

  onDeleteProject(projectId: number): void {
    if (confirm('Are you sure you want to delete this project?')) {
      this.adminPortfolioService.deleteProject(projectId).subscribe({
        next: () => {
          // Remove the project from the local array without reloading the page
          this.projects = this.projects.filter(
            (project) => project.id !== projectId
          );
        },
        error: (err) => {
          console.error('Failed to delete project:', err);
        },
      });
    }
  }
}
