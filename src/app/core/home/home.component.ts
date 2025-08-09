import { Component, OnInit } from '@angular/core';
import { BlogPostResponse } from '../../blog/models/blog-post-response.model'; // Adjust the path as needed
import { ProjectResponse } from '../../admin/models/project-response.model';
import { PortfolioService } from '../../portfolio/portfolio.service';
import { BlogService } from '../../blog/blog.service';
import { RawBlogPostResponse } from '../../blog/models/raw-blog-response.model';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  featuredProjects: ProjectResponse[] = [];
  latestBlogPosts: BlogPostResponse[] = [];

  constructor(
    private projectService: PortfolioService,
    private blogPostService: BlogService
  ) {}

  ngOnInit(): void {
    this.projectService.getProjects().subscribe((data) => {
      console.log('Project data:', JSON.stringify(data, null, 2)); // Debug
      this.featuredProjects = data.content.slice(0, 3);
    });

    this.blogPostService.getAllBlogPosts().subscribe((data) => {
      console.log('Blog data:', JSON.stringify(data, null, 2)); // Debug
      this.latestBlogPosts = data.slice(0, 2);
    });
  }
}
