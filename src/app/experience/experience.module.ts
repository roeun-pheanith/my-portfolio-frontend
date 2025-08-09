import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ExperienceRoutingModule } from './experience-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ExperiencePageComponent } from './experience-page/experience-page.component';

@NgModule({
  declarations: [ExperiencePageComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ExperienceRoutingModule,
  ],
})
export class ExperienceModule {}
