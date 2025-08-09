import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CommentRequest } from '../models/comment-request.model';
import { CommentResponse } from '../models/comment-response.model';
import { CommentService } from '../comment.service';

@Component({
  selector: 'app-comment-form',
  standalone: false,
  templateUrl: './comment-form.component.html',
  styleUrls: ['./comment-form.component.scss'],
})
export class CommentFormComponent {
  @Input() postId!: number;
  @Output() commentCreated = new EventEmitter<CommentResponse>();

  commentForm: FormGroup;

  constructor(private fb: FormBuilder, private commentService: CommentService) {
    this.commentForm = this.fb.group({
      content: ['', Validators.required],
    });
  }

  onSubmit(): void {
    if (this.commentForm.valid) {
      const request: CommentRequest = this.commentForm.value;
      this.commentService.createComment(this.postId, request).subscribe({
        next: (newComment) => {
          this.commentCreated.emit(newComment);
          this.commentForm.reset();
        },
        error: (err) => {
          console.error('Failed to create comment:', err);
        },
      });
    }
  }
}
