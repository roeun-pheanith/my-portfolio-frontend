import { Component, OnInit } from '@angular/core';
import { AdminSkillService } from '../admin-skill.service';
import { SkillResponse } from '../models/skill-response.model';

@Component({
  selector: 'app-skill-list',
  standalone: false,
  templateUrl: './skill-list.component.html',
  styleUrls: ['./skill-list.component.scss'],
})
export class SkillListComponent implements OnInit {
  skills: SkillResponse[] = [];
  isLoading = false;

  constructor(private adminSkillService: AdminSkillService) {}

  ngOnInit(): void {
    this.fetchSkills();
  }

  fetchSkills(): void {
    this.isLoading = true;
    this.adminSkillService.getSkills().subscribe({
      next: (skills) => {
        console.log(skills)
        this.skills = skills;
        
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to fetch skills:', err);
        this.isLoading = false;
      },
    });
  }

  onDeleteSkill(skillId: number): void {
    if (confirm('Are you sure you want to delete this skill?')) {
      this.adminSkillService.deleteSkill(skillId).subscribe({
        next: () => {
          this.skills = this.skills.filter((skill) => skill.id !== skillId);
        },
        error: (err) => {
          console.error('Failed to delete skill:', err);
        },
      });
    }
  }
}
