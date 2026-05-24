import { Injectable } from '@angular/core';

import { SkillCategory } from '../models/skill-category.model';

@Injectable({
  providedIn: 'root',
})
export class SkillsService {
  private readonly categories: SkillCategory[] = [
    {
      name: 'Leadership & Operations',
      skills: [
        'Engineering operations leadership',
        'Team development and training',
        'Customer and stakeholder management',
        'Workload prioritization and delegation',
        'Executive reporting and leadership reviews',
      ],
    },
    {
      name: 'Engineering & Technical',
      skills: [
        'Pre-sales engineering support',
        'Capital review and cost analysis',
        'Fiber and advanced services support',
        'Construction coordination',
        'Product launch readiness',
        'Quality control',
        'MDU infrastructure design',
      ],
    },
    {
      name: 'Collaboration & Communication',
      skills: [
        'Cross-functional collaboration',
        'Executive summaries and business rule alignment',
        'Sales, construction, and network engineering alignment',
        'Client and stakeholder engagement',
      ],
    },
    {
      name: 'Process Improvement',
      skills: [
        'Process development and improvement',
        'Workflow and tooling rollout',
        'Pre-sales readiness processes',
        'Operational efficiency initiatives',
      ],
    },
    {
      name: 'Web Development',
      skills: [
        'Angular & TypeScript',
        'JavaScript',
        'HTML, CSS & responsive design',
        'REST APIs',
        'Databases',
        'Git & collaborative development',
        'Full-stack application development',
      ],
    },
  ];

  getCategories(): SkillCategory[] {
    return this.categories;
  }
}
