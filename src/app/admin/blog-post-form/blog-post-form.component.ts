import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AdminBlogService } from '../admin-blog.service';
import { BlogPostResponse } from '../models/blog-post-response.model';
import { BlogPostRequest } from '../models/blog-post-request.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-blog-post-form',
  standalone: false,
  templateUrl: './blog-post-form.component.html',
  styleUrls: ['./blog-post-form.component.scss'],
})
export class BlogPostFormComponent implements OnInit {
  postForm: FormGroup;
  isEditMode: boolean = false;
  postId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private adminBlogService: AdminBlogService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.postForm = this.fb.group({
      title: ['', Validators.required],
      content: ['', Validators.required],
      excerpt: [''],
      thumbnailUrl: [''],
      isPublished: [false],
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('postId');
      if (id) {
        this.isEditMode = true;
        this.postId = +id;
        this.loadPostData(this.postId);
      }
    });
  }

  loadPostData(id: number): void {
    this.adminBlogService.getPostById(id).subscribe({
      next: (post: BlogPostResponse) => {
        // Patch the form with the fetched post data
        this.postForm.patchValue({
          title: post.title,
          content: post.content,
          excerpt: post.excerpt,
          thumbnailUrl: post.thumbnailUrl,
          isPublished: post.isPublished,
        });
      },
      error: (err) => {
        console.error('Failed to load post data:', err);
      },
    });
  }

  onSubmit(): void {
    if (this.postForm.valid) {
      const formValue: BlogPostRequest = this.postForm.value;

      if (this.isEditMode && this.postId !== null) {
        this.adminBlogService.updatePost(this.postId, formValue).subscribe({
          next: () => {
            console.log('Post updated successfully.');
            this.router.navigate(['/admin/posts']);
          },
          error: (err) => {
            console.error('Failed to update post:', err);
          },
        });
      } else {
        this.adminBlogService.createPost(formValue).subscribe({
          next: () => {
            console.log('Post created successfully.');
            this.router.navigate(['/admin/posts']);
          },
          error: (err) => {
            console.error('Failed to create post:', err);
          },
        });
      }
    }
  }
}
