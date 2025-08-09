import { Component, OnInit } from '@angular/core';
import { BlogService } from '../blog.service';
import { BlogPostResponse } from '../models/blog-post-response.model';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RawBlogPostResponse } from '../models/raw-blog-response.model';

@Component({
  selector: 'app-blog-list',
  standalone: false,
  templateUrl: './blog-list.component.html',
  styleUrls: ['./blog-list.component.scss'],
})
export class BlogListComponent implements OnInit {
  posts: BlogPostResponse[] = [];

  constructor(private blogService: BlogService) {}

  ngOnInit(): void {
    this.blogService.getAllBlogPosts().subscribe({
      next: (items) => {
        this.posts = items;
      },
      error: (err) => {
        console.error('Failed to fetch blog posts:', err);
      },
    });
  }
}

function parseDate(value: string | null): Date | null {
  const date = new Date(value ?? '');
  return isNaN(date.getTime()) ? null : date;
}
