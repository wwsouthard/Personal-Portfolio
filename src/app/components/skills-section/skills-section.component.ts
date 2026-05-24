import { Component, inject } from '@angular/core';

import { SkillsService } from '../../services/skills.service';

@Component({
  selector: 'app-skills-section',
  standalone: true,
  templateUrl: './skills-section.component.html',
  styleUrl: './skills-section.component.css',
})
export class SkillsSectionComponent {
  private readonly skillsService = inject(SkillsService);

  readonly categories = this.skillsService.getCategories();
}
