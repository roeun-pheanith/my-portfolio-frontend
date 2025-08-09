import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PortfolioRoutingModule } from './portfolio-routing.module';
import { PortfolioListComponent } from './portfolio-list/portfolio-list.component';
import { PortfolioDetailComponent } from './portfolio-detail/portfolio-detail.component';
import { RouterModule } from '@angular/router';
import { ProjectImageManagerComponent } from '../admin/projects/project-image-manager/project-image-manager.component';

@NgModule({
  declarations: [
    PortfolioListComponent,
    PortfolioDetailComponent,
    // Add any other components that belong to this module here
  ],
  imports: [
    CommonModule,
    PortfolioRoutingModule,
    RouterModule,
    // Add any other modules that contain components, directives, or pipes
    // used by the components in this module's declarations array.
  ],
  exports: [
    PortfolioListComponent,
    PortfolioDetailComponent,
    // Export components you want to make available to other modules
  ],
})
export class PortfolioModule {}
