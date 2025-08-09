import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ProfileResponse } from '../models/profile-response.model';
import { ProfileService } from '../profile.service';
import { ProfileRequest } from '../models/profile-request.model';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent implements OnInit {
  profileForm: FormGroup;
  userProfile: ProfileResponse | null = null;
  isEditMode = false;

  constructor(private fb: FormBuilder, private profileService: ProfileService) {
    this.profileForm = this.fb.group({
      bio: ['', Validators.maxLength(500)],
      headline: ['', Validators.maxLength(100)],
      profilePictureUrl: ['', Validators.maxLength(255)],
      linkedinUrl: ['', Validators.maxLength(255)],
      githubUrl: ['', Validators.maxLength(255)],
      location: ['', Validators.maxLength(100)],
      phoneNumber: ['', Validators.pattern('^[+]?[0-9]{8,15}$')],
    });
  }

  ngOnInit(): void {
    this.fetchMyProfile();
  }

  fetchMyProfile(): void {
    this.profileService.getMyProfile().subscribe({
      next: (profile) => {
        console.log(profile);
        this.userProfile = profile;
        this.profileForm.patchValue(profile);
      },
      error: (err) => {
        console.error('Failed to fetch profile:', err);
      },
    });
  }

  onToggleEditMode(): void {
    this.isEditMode = !this.isEditMode;
  }

  onSubmit(): void {
    if (this.profileForm.valid) {
      const request: ProfileRequest = this.profileForm.value;
      this.profileService.updateMyProfile(request).subscribe({
        next: (updatedProfile) => {
          this.userProfile = updatedProfile;
          this.isEditMode = false;
        },
        error: (err) => {
          console.error('Failed to update profile:', err);
        },
      });
    }
  }
}
