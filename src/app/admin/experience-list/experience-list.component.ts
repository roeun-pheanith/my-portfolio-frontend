import { Component, OnInit } from '@angular/core';
import { AdminService } from '../admin.service';
import { ExperienceResponse } from '../models/experience-response.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-experience-list',
  standalone: false,
  templateUrl: './experience-list.component.html',
  styleUrls: ['./experience-list.component.scss'],
})
export class ExperienceListComponent implements OnInit {
  experiences: ExperienceResponse[] = [];
  isLoading = false;

  constructor(private adminService: AdminService, private router: Router) {}

  ngOnInit(): void {
    this.fetchExperiences();
  }

  fetchExperiences(): void {
    this.isLoading = true;
    this.adminService.getExperiences().subscribe({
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

  onDeleteExperience(experienceId: number): void {
    if (confirm('Are you sure you want to delete this experience?')) {
      this.adminService.deleteExperience(experienceId).subscribe({
        next: () => {
          this.experiences = this.experiences.filter(
            (exp) => exp.id !== experienceId
          );
        },
        error: (err) => {
          console.error('Failed to delete experience:', err);
        },
      });
    }
  }
}
