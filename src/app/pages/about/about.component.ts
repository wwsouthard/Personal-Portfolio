import { Component } from '@angular/core';

import { SkillsSectionComponent } from '../../components/skills-section/skills-section.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [SkillsSectionComponent],
  templateUrl: './about.component.html',
})
export class AboutComponent {}
