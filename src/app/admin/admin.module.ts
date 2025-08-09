import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { UserListComponent } from './user-list/user-list.component';
import { ProjectListComponent } from './project-list/project-list.component';
import { ProjectFormComponent } from './project-form/project-form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { BlogPostListComponent } from './blog-post-list/blog-post-list.component';
import { BlogPostFormComponent } from './blog-post-form/blog-post-form.component';
import { ProjectImageManagerComponent } from './projects/project-image-manager/project-image-manager.component';
import { ExperienceListComponent } from './experience-list/experience-list.component';
import { ExperienceFormComponent } from './experience-form/experience-form.component';
import { SkillListComponent } from './skill-list/skill-list.component';
import { SkillFormComponent } from './skill-form/skill-form.component';
import { AdminTagComponent } from './tag/tag.component';

@NgModule({
  declarations: [
    AdminDashboardComponent,
    UserListComponent,
    ProjectListComponent,
    ProjectFormComponent,
    BlogPostListComponent,
    BlogPostFormComponent,
    ProjectImageManagerComponent,
    ExperienceListComponent,
    ExperienceFormComponent,
    SkillListComponent,
    SkillFormComponent,
    AdminTagComponent,
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    ReactiveFormsModule,
    RouterModule,
  ],
  providers: [],
})
export class AdminModule {}
