import { Component, OnInit } from '@angular/core';
import { PortfolioService } from '../portfolio.service';
import { PortfolioItem } from '../models/portfolio-item.model';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProjectResponse } from '../../admin/models/project-response.model';
import { HttpErrorResponse } from '@angular/common/http';
import { Page } from '../../admin/models/page.model';

@Component({
  selector: 'app-portfolio-list',
  standalone: false,
  templateUrl: './portfolio-list.component.html',
  styleUrls: ['./portfolio-list.component.scss'],
})
export class PortfolioListComponent implements OnInit {
  projects: ProjectResponse[] = [];
  currentPage = 0;
  totalPages = 0;
  isLoading = false;

  constructor(private portfolioService: PortfolioService) {}

  ngOnInit(): void {
    this.loadProjects(0);
  }

  loadProjects(page: number): void {
    this.isLoading = true;
    this.portfolioService.getProjects(page).subscribe({
      next: (response: Page<ProjectResponse>) => {
        this.projects = response.content;
        this.currentPage = response.number;
        this.totalPages = response.totalPages;
        this.isLoading = false;
      },
      error: (err: HttpErrorResponse) => {
        console.error('Failed to fetch portfolio projects:', err);
        this.isLoading = false;
      },
    });
  }

  goToPreviousPage(): void {
    if (this.currentPage > 0) {
      this.loadProjects(this.currentPage - 1);
    }
  }

  goToNextPage(): void {
    if (this.currentPage + 1 < this.totalPages) {
      this.loadProjects(this.currentPage + 1);
    }
  }
}
