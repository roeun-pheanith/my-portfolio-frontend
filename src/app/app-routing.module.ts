import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './core/home/home.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { ProfileComponent } from './profile/profile/profile.component';
import { AuthGuard } from './auth/auth.guard';
import { inject, NgModule } from '@angular/core';

// Define functional guards
const canActivateAuth = () => inject(AuthGuard).canActivate(null!, null!);
const canLoadAuth = () => inject(AuthGuard).canLoad(null!, null!);

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Home' },
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.module').then((m) => m.AuthModule),
  },
  {
    path: 'projects',
    loadChildren: () =>
      import('./portfolio/portfolio.module').then((m) => m.PortfolioModule),
  },
  {
    path: 'blog',
    loadChildren: () => import('./blog/blog.module').then((m) => m.BlogModule),
  },
  {
    path: 'admin',
    loadChildren: () =>
      import('./admin/admin.module').then((m) => m.AdminModule),
    canActivate: [canActivateAuth],
    canLoad: [canLoadAuth],
  },
  {
    path: 'profile',
    component: ProfileComponent,
    canActivate: [canActivateAuth],
    title: 'Profile',
  },
  {
    path: 'experiences',
    loadChildren: () =>
      import('./experience/experience.module').then((m) => m.ExperienceModule),
  },
  {
    path: 'skills',
    loadChildren: () =>
      import('./skill/skill.module').then((m) => m.SkillModule),
  },
  {
    path: '**',
    component: NotFoundComponent,
    title: 'Page Not Found',
  },
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
