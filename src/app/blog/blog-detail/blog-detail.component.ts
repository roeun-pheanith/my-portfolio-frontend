import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TagResponse } from '../../admin/models/tag-response.model';
import { HttpErrorResponse } from '@angular/common/http';

import { CommentResponse } from '../models/comment-response.model'; // Import CommentResponse
import { BlogService } from '../blog.service';
import { CommentService } from '../comment.service';
import { BlogPostResponse } from '../models/blog-post-response.model';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-blog-detail',
  standalone: false,
  templateUrl: './blog-detail.component.html',
  styleUrls: ['./blog-detail.component.scss'],
})
export class BlogDetailComponent implements OnInit {
  blogPost: BlogPostResponse | undefined;
  tags: TagResponse[] = [];
  comments: CommentResponse[] = [];
  isLoading = true;
  isAuthenticated = false; // New property to track auth state
  currentUserId: number | null = null; // New property to store user ID
  isAdmin: boolean = false; // New property to track admin status

  constructor(
    private route: ActivatedRoute,
    private blogService: BlogService,
    private commentService: CommentService,
    private authService: AuthService // Inject AuthService
  ) {}

  ngOnInit(): void {
    this.authService.user$.subscribe((user) => {
      this.isAuthenticated = !!user;
      this.currentUserId = user?.id ?? null;
      this.isAdmin = user?.roles.includes('ADMIN') ?? false;
    });

    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      if (slug) {
        this.isLoading = true;
        this.blogService.getBlogPostBySlug(slug).subscribe({
          next: (post) => {
            this.blogPost = post;
            this.tags = post.tags;
            this.isLoading = false;
            this.getCommentsForPost(post.id);
          },
          error: (err: HttpErrorResponse) => {
            console.error('Failed to fetch blog post:', err);
            this.blogPost = undefined;
            this.isLoading = false;
          },
        });
      }
    });
  }

  getCommentsForPost(postId: number): void {
    this.commentService.getCommentsForPost(postId).subscribe({
      next: (comments) => {
        this.comments = comments;
      },
      error: (err) => {
        console.error('Failed to fetch comments:', err);
      },
    });
  }

  onCommentCreated(newComment: CommentResponse): void {
    console.log('New comment created:', newComment);
    this.comments.push(newComment);
  }

  deleteComment(commentId: number): void {
    if (confirm('Are you sure you want to delete this comment?')) {
      if (this.blogPost) {
        this.commentService
          .deleteComment(this.blogPost.id, commentId)
          .subscribe({
            next: () => {
              this.comments = this.comments.filter(
                (comment) => comment.id !== commentId
              );
            },
            error: (err) => {
              console.error('Failed to delete comment:', err);
            },
          });
      }
    }
  }

  canDeleteComment(comment: CommentResponse): boolean {
    return (
      this.isAdmin ||
      (this.isAuthenticated && comment.userId === this.currentUserId)
    );
  }
}
