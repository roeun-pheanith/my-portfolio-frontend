import { inject, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { RoleGuard } from './role.guard'; // <-- Import the guard
import { UserListComponent } from './user-list/user-list.component';
import { ProjectListComponent } from './project-list/project-list.component';
import { ProjectFormComponent } from './project-form/project-form.component';
import { BlogPostListComponent } from './blog-post-list/blog-post-list.component';
import { BlogPostFormComponent } from './blog-post-form/blog-post-form.component';
import { ExperienceListComponent } from './experience-list/experience-list.component';
import { ExperienceFormComponent } from './experience-form/experience-form.component';
import { AuthGuard } from '../auth/auth.guard';
import { SkillListComponent } from './skill-list/skill-list.component';
import { SkillFormComponent } from './skill-form/skill-form.component';
import { AdminTagComponent } from './tag/tag.component';

// Define functional guards
const canActivateRole = () => inject(RoleGuard).canActivate(null!, null!);
const canActivateChildRole = () =>
  inject(RoleGuard).canActivateChild(null!, null!);
const canActivateAuth = () => inject(AuthGuard).canActivate(null!, null!);

const routes: Routes = [
  {
    path: '',
    canActivate: [canActivateRole],
    canActivateChild: [canActivateChildRole],
    children: [
      { path: '', component: AdminDashboardComponent },
      { path: 'users', component: UserListComponent },
      { path: 'projects', component: ProjectListComponent },
      { path: 'projects/new', component: ProjectFormComponent },
      { path: 'projects/edit/:projectId', component: ProjectFormComponent },
      { path: 'posts', component: BlogPostListComponent },
      { path: 'posts/new', component: BlogPostFormComponent },
      { path: 'posts/edit/:postId', component: BlogPostFormComponent },

      { path: 'experiences', component: ExperienceListComponent },
      {
        path: 'experiences/new',
        component: ExperienceFormComponent,
      },
      {
        path: 'experiences/edit/:experienceId',
        component: ExperienceFormComponent,
      },

      {
        path: 'tags',
        component: AdminTagComponent,
        canActivate: [canActivateAuth],
      },

      // Admin Routes for Skills
      { path: 'skills', component: SkillListComponent },
      {
        path: 'skills/new',
        component: SkillFormComponent,
      },
      {
        path: 'skills/edit/:skillId',
        component: SkillFormComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
