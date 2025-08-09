import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SkillRoutingModule } from './skill-routing.module';
import { SkillPageComponent } from './skill-page/skill-page.component';


@NgModule({
  declarations: [SkillPageComponent],
  imports: [
    CommonModule,
    SkillRoutingModule
  ]
})
export class SkillModule { }
