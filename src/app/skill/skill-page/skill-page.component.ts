import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkillResponse } from '../../admin/models/skill-response.model';
import { SkillService } from '../skill.service';

@Component({
  selector: 'app-skill-page',
  standalone: false,
  templateUrl: './skill-page.component.html',
  styleUrls: ['./skill-page.component.scss'],
})
export class SkillPageComponent implements OnInit {
  skills: SkillResponse[] = [];
  isLoading = false;

  constructor(private skillService: SkillService) {}

  ngOnInit(): void {
    this.fetchSkills();
  }

  fetchSkills(): void {
    this.isLoading = true;
    this.skillService.getAllSkillsForUser().subscribe({
      next: (skills) => {
        this.skills = skills;
        console.log(skills)
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to fetch skills:', err);
        this.isLoading = false;
      },
    });
  }
}
