import { Injectable } from '@angular/core';

import { ResumeExperience } from '../models/resume-experience.model';

@Injectable({
  providedIn: 'root',
})
export class ResumeService {
  readonly resumePdfPath = '/will-southard-resume-2026.pdf';

  readonly professionalSummary =
    'Results-driven engineering and operations leader with progressive experience across solutions engineering, pre-sales design, construction coordination, and field operations. Proven track record of leading cross-functional initiatives, improving engineering processes, supporting sales readiness, and aligning technical solutions to customer and business needs. Recognized for strong operational leadership, technical depth, customer focus, and the ability to collaborate effectively across Sales, Construction, Network Engineering, and Process Management. Currently expanding expertise in web development to build practical, user-focused applications that complement a career built on engineering leadership and operational excellence.';

  readonly coreCompetencies: string[] = [
    'Engineering Operations Leadership',
    'Cross-Functional Collaboration',
    'Pre-Sales Engineering Support',
    'Process Development and Improvement',
    'Capital Review and Cost Analysis',
    'Executive Summaries and Business Rule Alignment',
    'Product Launch Readiness',
    'Construction Coordination',
    'Fiber and Advanced Services Support',
    'Customer and Stakeholder Management',
    'Quality Control',
    'Training and Team Development',
  ];

  private readonly experience: ResumeExperience[] = [
    {
      title: 'Manager, Community Solutions Engineering',
      company: 'Charter Communications / Spectrum',
      dates: 'June 2022 – Present',
      highlights: [
        'Lead day-to-day management of the engineering team, including payroll approvals, time-off requests, and ongoing team support.',
        'Oversee delegation and prioritization of work to maintain balanced workloads and timely completion of deliverables.',
        'Review Engineer I and II approvals for accuracy and alignment with customer requirements, including management approval of projects with $150,000+ in capital expenditure before submission to Sales.',
        'Prepare executive-level summaries for weekly leadership reviews, ensuring capital requirements, product offerings, and property architecture align with Community Solutions business rules.',
        'Maintain strong working relationships with leaders across Construction, Sales, Network Engineering, and Process Management.',
        'Served as lead engineering point of contact for the Community Outdoor Wi‑Fi launch, developing engineering guidelines, workflows, and pre-sales readiness processes.',
        'Played an instrumental role in the development and rollout of a new OSI engineering tool, partnering with Process Management to improve effectiveness and adoption.',
      ],
    },
    {
      title: 'Sales Engineer, Community Solutions Engineering',
      company: 'Charter Communications / Spectrum',
      dates: 'November 2019 – June 2022',
      highlights: [
        'Gathered pre-sale design and infrastructure requirements for MDU properties across the Carolinas.',
        'Participated in client discussions to identify and cost appropriate infrastructure and product mix, including Managed WiFi, Non-Managed WiFi, and video solutions.',
        'Completed engineering tickets for sales opportunities, including detailed cost analysis and review when required.',
        'Coordinated across Project Management, Construction, Account Executives, Design, Service Delivery, Network Engineering, and clients for accurate pre-sale costing and deployment planning.',
        'Reviewed and approved legal documentation related to Community Solutions Engineering.',
      ],
    },
    {
      title: 'Construction Coordinator',
      company: 'Charter Communications / Spectrum',
      dates: 'December 2018 – November 2019',
      highlights: [
        'Surveyed properties for new and upgraded construction projects, developing budgets and project cost estimates.',
        'Managed projects from site survey through implementation and activation across SCS projects, subdivisions, residential and commercial serviceabilities, forced relocates, and plant replacements.',
        'Performed quality control reviews throughout project execution and coordinated corrective actions when needed.',
        'Maintained strong relationships with business partners and field operations teams.',
        'Approved invoicing and production reports submitted by business partners.',
      ],
    },
    {
      title: 'Field Technician IV',
      company: 'Charter Communications / Spectrum',
      dates: 'August 2017 – December 2018',
      highlights: [
        'Partnered with Sales Engineers, Spectrum Enterprise Engineers, and Construction teams to deliver strong customer experiences.',
        'Installed, serviced, and repaired fiber-based services, including troubleshooting fiber paths, complex networks, and equipment failures.',
        'Surveyed, costed, and implemented advanced service products, including Advanced Wireless Services, Hospitality Video, and Hosted Voice solutions.',
        'Supported onboarding and development of new technicians through hands-on training and knowledge sharing.',
      ],
    },
    {
      title: 'Business Class Broadband Technician II',
      company: 'Charter Communications / Spectrum',
      dates: 'September 2015 – August 2017',
      highlights: [
        'Worked closely with customers and internal and external IT contacts to ensure service needs and expectations were met.',
        'Built a strong record of customer service, productivity, and first-visit issue resolution.',
        'Collaborated with teammates and maintenance technicians to resolve issues efficiently.',
        'Earned promotion into a Business Class role after eighteen months with the company.',
      ],
    },
    {
      title: 'Field Technician I – IV',
      company: 'Charter Communications / Spectrum',
      dates: 'March 2014 – September 2015',
      highlights: [
        'Delivered strong customer service, productivity, and first-visit issue resolution in a fast-paced technical environment.',
        'Collaborated with teammates and maintenance technicians to maintain service quality.',
        'Advanced quickly to Technician IV, reflecting strong performance and commitment.',
        'Frequently served as a backup Lead Technician when needed.',
      ],
    },
  ];

  getExperience(): ResumeExperience[] {
    return this.experience;
  }
}
