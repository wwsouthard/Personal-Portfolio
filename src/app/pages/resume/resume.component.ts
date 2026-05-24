import { Component, inject } from '@angular/core';

import { ResumeService } from '../../services/resume.service';

@Component({
  selector: 'app-resume',
  standalone: true,
  templateUrl: './resume.component.html',
  styleUrl: './resume.component.css',
})
export class ResumeComponent {
  private readonly resumeService = inject(ResumeService);

  readonly professionalSummary = this.resumeService.professionalSummary;
  readonly coreCompetencies = this.resumeService.coreCompetencies;
  readonly experience = this.resumeService.getExperience();
  readonly resumePdfPath = this.resumeService.resumePdfPath;
}
