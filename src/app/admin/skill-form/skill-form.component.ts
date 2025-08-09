import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AdminSkillService } from '../admin-skill.service';
import { SkillRequest } from '../models/skill-request.model';
import { SkillResponse } from '../models/skill-response.model';

@Component({
  selector: 'app-skill-form',
  standalone: false,
  templateUrl: './skill-form.component.html',
  styleUrls: ['./skill-form.component.scss'],
})
export class SkillFormComponent implements OnInit {
  skillForm: FormGroup;
  isEditMode: boolean = false;
  skillId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private adminSkillService: AdminSkillService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.skillForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(50)]],
      proficiency: ['', [Validators.required, Validators.maxLength(20)]],
      isFeatured: [false, Validators.required],
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('skillId');
      if (id) {
        this.isEditMode = true;
        this.skillId = +id;
        this.loadSkillData(this.skillId);
      }
    });
  }

  loadSkillData(id: number): void {
    this.adminSkillService.getSkillById(id).subscribe({
      next: (skill: SkillResponse) => {
        this.skillForm.patchValue(skill);
      },
      error: (err) => {
        console.error('Failed to load skill data:', err);
      },
    });
  }

  onSubmit(): void {
    if (this.skillForm.valid) {
      const formValue: SkillRequest = this.skillForm.value;

      if (this.isEditMode && this.skillId !== null) {
        this.adminSkillService.updateSkill(this.skillId, formValue).subscribe({
          next: () => {
            console.log(formValue)
            this.router.navigate(['/admin/skills']);
          },
          error: (err) => {
            console.error('Failed to update skill:', err);
          },
        });
      } else {
        this.adminSkillService.createSkill(formValue).subscribe({
          next: () => {
            console.log(formValue)
            this.router.navigate(['/admin/skills']);
          },
          error: (err) => {
            console.error('Failed to create skill:', err);
          },
        });
      }
    }
  }
}
