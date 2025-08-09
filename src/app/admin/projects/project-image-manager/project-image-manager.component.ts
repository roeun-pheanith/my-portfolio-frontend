import { Component, Input, OnInit } from '@angular/core';
import { AdminService } from '../../admin.service';
import { ProjectImageResponse } from '../../models/project-image-response.model';
import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-project-image-manager',
  standalone: false,
  templateUrl: './project-image-manager.component.html',
  styleUrls: ['./project-image-manager.component.scss'],
})
export class ProjectImageManagerComponent implements OnInit {
  @Input() projectId!: number;
  images: ProjectImageResponse[] = [];
  selectedFile: File | null = null;
  uploading = false;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    if (this.projectId) {
      this.getProjectImages();
    }
  }

  getProjectImages(): void {
    this.adminService.getProjectImages(this.projectId).subscribe({
      next: (images) => {
        this.images = images;
      },
      error: (err: HttpErrorResponse) => {
        console.error('Failed to fetch project images:', err);
      },
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  uploadImage(): void {
    if (this.selectedFile) {
      this.uploading = true;
      this.adminService
        .uploadImage(this.projectId, this.selectedFile)
        .subscribe({
          next: (newImage) => {
            this.images.push(newImage);
            this.selectedFile = null; // Reset the file input
            this.uploading = false;
          },
          error: (err: HttpErrorResponse) => {
            console.error('Failed to upload image:', err);
            this.uploading = false;
          },
        });
    }
  }

  deleteImage(imageId: number): void {
    if (confirm('Are you sure you want to delete this image?')) {
      this.adminService.deleteImage(this.projectId, imageId).subscribe({
        next: () => {
          this.images = this.images.filter((img) => img.id !== imageId);
        },
        error: (err: HttpErrorResponse) => {
          console.error('Failed to delete image:', err);
        },
      });
    }
  }
}
