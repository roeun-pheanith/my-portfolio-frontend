import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PortfolioService } from '../portfolio.service';
import { HttpErrorResponse } from '@angular/common/http';
import { ProjectResponse } from '../../admin/models/project-response.model';
import { RawProjectResponse } from '../models/raw-project-response.model';

@Component({
  selector: 'app-portfolio-detail',
  standalone: false,
  templateUrl: './portfolio-detail.component.html',
  styleUrls: ['./portfolio-detail.component.scss'],
})
export class PortfolioDetailComponent implements OnInit {
  project: ProjectResponse | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private portfolioService: PortfolioService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.portfolioService.getProjectById(+id).subscribe({
          next: (item) => {
            this.project = this.mapRawToProject(item);
          },
          error: (err: HttpErrorResponse) => {
            console.error('Failed to fetch portfolio item:', err);
            this.project = null;
            this.router.navigate(['/projects']);
          },
        });
      }
    });
  }

  private mapRawToProject(item: RawProjectResponse): ProjectResponse {
  return {
    ...item,
    startDate: Array.isArray(item.startDate) ? new Date(...item.startDate) : null,
    endDate: Array.isArray(item.endDate) ? new Date(...item.endDate) : null,
    createdAt: Array.isArray(item.createdAt) ? new Date(...item.createdAt) : null,
    updatedAt: Array.isArray(item.updatedAt) ? new Date(...item.updatedAt) : null,
  };
}
}
