import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExperienceService } from '../experience.service';
import { ExperienceResponse } from '../models/experience.model';

@Component({
  selector: 'app-experience-page',
  standalone: false,
  templateUrl: './experience-page.component.html',
  styleUrls: ['./experience-page.component.scss'],
})
export class ExperiencePageComponent implements OnInit {
  experiences: ExperienceResponse[] = [];
  isLoading = false;

  constructor(private experienceService: ExperienceService) {}

  ngOnInit(): void {
    this.fetchExperiences();
  }

  fetchExperiences(): void {
    this.isLoading = true;
    this.experienceService.getExperiencesByUserId().subscribe({
      next: (experiences) => {
        this.experiences = experiences;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to fetch experiences:', err);
        this.isLoading = false;
      },
    });
  }
}
