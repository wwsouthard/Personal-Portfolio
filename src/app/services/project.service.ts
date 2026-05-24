import { Injectable } from '@angular/core';

import { Project } from '../models/project.model';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  private readonly projects: Project[] = [
    {
      id: 1,
      title: 'Angular Personal Portfolio',
      description:
        'A professional portfolio website built with Angular to showcase my background, skills, resume, and development projects.',
      technologies: ['Angular', 'TypeScript', 'HTML', 'CSS', 'GitHub'],
      whatILearned:
        'Routing, reusable components, responsive layout, portfolio planning, and professional UI structure.',
      repoUrl: 'https://github.com/wwsouthard/portfolio',
    },
    {
      id: 2,
      title: 'In-N-Out Books API',
      description:
        'A Node.js and Express API project focused on designing RESTful endpoints for users, books, and collections.',
      technologies: ['Node.js', 'Express', 'JavaScript', 'REST API', 'Jest'],
      whatILearned:
        'API routing, endpoint structure, HTTP methods, testing, and backend organization.',
      repoUrl: 'https://github.com/wwsouthard/web-420',
    },
    {
      id: 3,
      title: 'MongoDB Data Projects',
      description:
        'A collection of NoSQL database exercises using MongoDB to create, query, update, and aggregate document-based data.',
      technologies: ['MongoDB', 'Mongosh', 'JSON', 'NoSQL'],
      whatILearned:
        'Document modeling, CRUD operations, projections, aggregation pipelines, and database design.',
      repoUrl: 'https://github.com/wwsouthard/web-335',
    },
    {
      id: 4,
      title: 'JavaScript Coursework Projects',
      description:
        'Browser-based JavaScript assignments focused on programming fundamentals, form handling, DOM interaction, and client-side logic.',
      technologies: ['JavaScript', 'HTML', 'CSS'],
      whatILearned:
        'Variables, functions, loops, conditionals, events, forms, and debugging.',
      repoUrl: 'https://github.com/wwsouthard/web-330',
    },
    {
      id: 5,
      title: 'Angular Course Projects',
      description:
        'Angular applications and exercises focused on components, routing, forms, services, testing, and dynamic UI behavior.',
      technologies: [
        'Angular',
        'TypeScript',
        'Reactive Forms',
        'Angular Routing',
        'Karma',
      ],
      whatILearned:
        'Component-based architecture, data binding, routing, forms, service patterns, and unit testing.',
      repoUrl: 'https://github.com/wwsouthard/web-425',
    },
    {
      id: 6,
      title: 'DevOps Workflow Analysis',
      description:
        'Coursework analyzing modern DevOps practices including CI/CD, pull requests, code reviews, security, AI-assisted development, and continuous improvement.',
      technologies: ['GitHub Actions', 'YAML', 'CI/CD', 'DevOps', 'AI-assisted tools'],
      whatILearned:
        'Workflow design, automation, quality gates, secure deployment practices, and responsible AI use.',
    },
  ];

  getProjects(): Project[] {
    return this.projects;
  }
}
