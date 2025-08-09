import { Component, OnInit } from '@angular/core';
import { AdminService } from '../admin.service'; // Use the AdminService

@Component({
  selector: 'app-admin-dashboard',
  standalone: false,
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss'],
})
export class AdminDashboardComponent implements OnInit {
  portfolioCount = 0;
  blogPostCount = 0;

  constructor(private adminService: AdminService) {} // Inject only the AdminService

  ngOnInit(): void {
    this.adminService.getProjects().subscribe({
      next: (projects) => {
        this.portfolioCount = projects.totalElements;
        console.log(this.portfolioCount);
        console.log(projects.totalElements);
      },
      error: (err) => {
        console.error('Failed to fetch project count:', err);
      },
    });

    this.adminService.getPosts().subscribe({
      next: (posts) => {
        this.blogPostCount = posts.length;
      },
      error: (err) => {
        console.error('Failed to fetch blog post count:', err);
      },
    });
  }
}
