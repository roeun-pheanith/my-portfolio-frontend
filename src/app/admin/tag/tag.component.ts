import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { TagRequest } from '../models/tag-request.model';
import { TagResponse } from '../models/tag-response.model';
import { AdminTagService } from '../admin-tag.service'; // <-- Correct service import

@Component({
  selector: 'app-tag',
  standalone: false,
  templateUrl: './tag.component.html', // <-- Corrected path
  styleUrls: ['./tag.component.scss'], // <-- Corrected path
})
export class AdminTagComponent implements OnInit {
  tags: TagResponse[] = [];
  tagForm: FormGroup;

  constructor(
    private adminTagService: AdminTagService, // <-- Correct service injection
    private fb: FormBuilder
  ) {
    this.tagForm = this.fb.group({
      name: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.getAllTags();
  }

  getAllTags(): void {
    this.adminTagService.getAllTags().subscribe((tags) => {
      // <-- Use adminTagService
      this.tags = tags;
    });
  }

  createTag(): void {
    if (this.tagForm.valid) {
      const request: TagRequest = this.tagForm.value;
      this.adminTagService.createTag(request).subscribe((newTag) => {
        // <-- Use adminTagService
        this.tags.push(newTag);
        this.tagForm.reset();
      });
    }
  }

  deleteTag(tagId: number): void {
    if (confirm('Are you sure you want to delete this tag?')) {
      this.adminTagService.deleteTag(tagId).subscribe(() => {
        // <-- Use adminTagService
        this.tags = this.tags.filter((tag) => tag.id !== tagId);
      });
    }
  }
}
