import { Component, Input } from '@angular/core';

import { Project } from '../../models/project.model';

@Component({
  selector: 'app-project-card',
  standalone: true,
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.css',
})
export class ProjectCardComponent {
  @Input({ required: true }) project!: Project;

  isPlaceholder(url: string | undefined): boolean {
    return !url || url === '#';
  }

  onPlaceholderClick(event: Event): void {
    event.preventDefault();
  }
}
