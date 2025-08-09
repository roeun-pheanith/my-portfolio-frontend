import { Component, OnInit } from '@angular/core';
import { AdminBlogService } from '../admin-blog.service';
import { BlogPostResponse } from '../models/blog-post-response.model';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-blog-post-list',
  standalone: false,
  templateUrl: './blog-post-list.component.html',
  styleUrls: ['./blog-post-list.component.scss'],
})
export class BlogPostListComponent implements OnInit {
  posts: BlogPostResponse[] = [];

  constructor(private adminBlogService: AdminBlogService) {}

  ngOnInit(): void {
    this.fetchPosts();
  }

  fetchPosts(): void {
    this.adminBlogService.getMyPosts().subscribe({
      next: (posts) => {
        this.posts = posts;
      },
      error: (err) => {
        console.error('Failed to fetch posts:', err);
      },
    });
  }

  onDeletePost(postId: number): void {
    if (
      confirm(
        'Are you sure you want to delete this post? This action cannot be undone.'
      )
    ) {
      this.adminBlogService.deletePost(postId).subscribe({
        next: () => {
          // Remove the post from the local array without reloading the page
          this.posts = this.posts.filter((post) => post.id !== postId);
        },
        error: (err) => {
          console.error('Failed to delete post:', err);
        },
      });
    }
  }
}
