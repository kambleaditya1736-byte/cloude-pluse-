export const LEARNING_RESOURCES = {
  'JavaScript / TypeScript': [
    { title: 'TypeScript Official Handbook & Deep Dive', type: 'Documentation', provider: 'TypeScript Org', duration: '8 Hours', difficulty: 'Intermediate', url: 'https://www.typescriptlang.org/docs/' },
    { title: 'Full Stack TypeScript & Modern JS Patterns', type: 'Courses', provider: 'Frontend Masters', duration: '12 Hours', difficulty: 'Advanced', url: 'https://frontendmasters.com' },
    { title: 'TypeScript in 100 Seconds + Crash Course', type: 'YouTube', provider: 'Fireship', duration: '45 Mins', difficulty: 'Beginner', url: 'https://youtube.com' }
  ],
  'React / Next.js': [
    { title: 'React 19 Core Docs & Server Components', type: 'Documentation', provider: 'React.dev', duration: '6 Hours', difficulty: 'Beginner-Intermediate', url: 'https://react.dev' },
    { title: 'Next.js App Router Masterclass', type: 'Courses', provider: 'Vercel Academy', duration: '14 Hours', difficulty: 'Intermediate', url: 'https://nextjs.org/learn' },
    { title: 'Building Fullstack SaaS with React 19', type: 'YouTube', provider: 'Web Dev Simplified', duration: '2.5 Hours', difficulty: 'Intermediate', url: 'https://youtube.com' }
  ],
  'Node.js / Express': [
    { title: 'Node.js Architecture & Event Loop Deep Dive', type: 'Articles', provider: 'Nodejs.org Guides', duration: '4 Hours', difficulty: 'Intermediate', url: 'https://nodejs.org' },
    { title: 'Building Production REST APIs with Express & Postgres', type: 'Courses', provider: 'Udemy / Academind', duration: '18 Hours', difficulty: 'Beginner-Intermediate', url: 'https://udemy.com' },
    { title: 'Mastering Asynchronous Node.js', type: 'YouTube', provider: 'Traversy Media', duration: '1 Hour', difficulty: 'Intermediate', url: 'https://youtube.com' }
  ],
  'PostgreSQL / SQL': [
    { title: 'PostgreSQL Official Documentation & Performance Tuning', type: 'Documentation', provider: 'PostgreSQL Global', duration: '10 Hours', difficulty: 'Intermediate', url: 'https://postgresql.org' },
    { title: 'SQL for Data Analysis & Backend Optimization', type: 'Courses', provider: 'DataCamp', duration: '8 Hours', difficulty: 'Beginner', url: 'https://datacamp.com' },
    { title: 'Indexing & Query Optimization Masterclass', type: 'YouTube', provider: 'Hussein Nasser', duration: '1.5 Hours', difficulty: 'Advanced', url: 'https://youtube.com' }
  ],
  'Docker': [
    { title: 'Docker Official Getting Started & Compose Specs', type: 'Documentation', provider: 'Docker Docs', duration: '5 Hours', difficulty: 'Beginner', url: 'https://docs.docker.com' },
    { title: 'Docker for Web Developers & Microservices', type: 'Courses', provider: 'Pluralsight', duration: '6 Hours', difficulty: 'Beginner-Intermediate', url: 'https://pluralsight.com' },
    { title: 'Docker Tutorial for Beginners (Full Course)', type: 'YouTube', provider: 'TechWorld with Nana', duration: '3 Hours', difficulty: 'Beginner', url: 'https://youtube.com' }
  ],
  'AWS / Cloud Basics': [
    { title: 'AWS Cloud Practitioner & Solutions Architect Essentials', type: 'Courses', provider: 'AWS Skill Builder', duration: '20 Hours', difficulty: 'Beginner', url: 'https://aws.amazon.com/training' },
    { title: 'AWS Well-Architected Framework Whitepapers', type: 'Documentation', provider: 'Amazon Web Services', duration: '6 Hours', difficulty: 'Intermediate', url: 'https://aws.amazon.com/architecture' },
    { title: 'AWS Basics in 1 Hour with Live Demos', type: 'YouTube', provider: 'freeCodeCamp', duration: '1 Hour', difficulty: 'Beginner', url: 'https://youtube.com' }
  ],
  'PyTorch / JAX': [
    { title: 'Deep Learning with PyTorch: 60 Minute Blitz', type: 'Documentation', provider: 'PyTorch.org', duration: '3 Hours', difficulty: 'Beginner', url: 'https://pytorch.org/tutorials' },
    { title: 'Practical Deep Learning for Coders', type: 'Courses', provider: 'Fast.ai', duration: '30 Hours', difficulty: 'Intermediate', url: 'https://course.fast.ai' },
    { title: 'Neural Networks Zero to Hero', type: 'YouTube', provider: 'Andrej Karpathy', duration: '12 Hours', difficulty: 'Intermediate-Advanced', url: 'https://youtube.com' }
  ],
  'Terraform / OpenTofu': [
    { title: 'HashiCorp Terraform Associate Certification Path', type: 'Courses', provider: 'HashiCorp Learn', duration: '15 Hours', difficulty: 'Beginner-Intermediate', url: 'https://developer.hashicorp.com/terraform' },
    { title: 'Terraform Modules and State Management Best Practices', type: 'Articles', provider: 'Gruntwork Blog', duration: '4 Hours', difficulty: 'Advanced', url: 'https://blog.gruntwork.io' },
    { title: 'Terraform in 2 Hours - Complete Beginner Course', type: 'YouTube', provider: 'freeCodeCamp', duration: '2 Hours', difficulty: 'Beginner', url: 'https://youtube.com' }
  ],
  'Figma & FigJam': [
    { title: 'Figma Auto-Layout & Design Tokens Guide', type: 'Documentation', provider: 'Figma Learn', duration: '4 Hours', difficulty: 'Beginner', url: 'https://help.figma.com' },
    { title: 'Design Systems in Figma from Scratch', type: 'Courses', provider: 'Interaction Design Foundation', duration: '16 Hours', difficulty: 'Intermediate', url: 'https://interaction-design.org' },
    { title: 'Figma Advanced Prototyping & Variables Masterclass', type: 'YouTube', provider: 'Mizko / Designership', duration: '2 Hours', difficulty: 'Intermediate', url: 'https://youtube.com' }
  ],
  'SIEM (Splunk, Microsoft Sentinel)': [
    { title: 'Splunk Fundamentals & SPL Querying', type: 'Courses', provider: 'Splunk Training', duration: '10 Hours', difficulty: 'Beginner', url: 'https://splunk.com' },
    { title: 'SOC Analyst Blue Team Lab Scenarios', type: 'Courses', provider: 'TryHackMe', duration: '25 Hours', difficulty: 'Intermediate', url: 'https://tryhackme.com' },
    { title: 'Security Incident Detection & Log Analysis Tutorial', type: 'YouTube', provider: 'Cyber Academy', duration: '2 Hours', difficulty: 'Beginner', url: 'https://youtube.com' }
  ]
};

export const getResourcesForSkill = (skillName) => {
  if (LEARNING_RESOURCES[skillName]) return LEARNING_RESOURCES[skillName];
  // Default fallback resources
  return [
    { title: `${skillName} Official Documentation & Guides`, type: 'Documentation', provider: 'Official Docs (Demo)', duration: '4-6 Hours', difficulty: 'Beginner-Intermediate', url: '#' },
    { title: `${skillName} Complete Practical Bootcamp`, type: 'Courses', provider: 'CareerPath Academy (Demo)', duration: '12-16 Hours', difficulty: 'Intermediate', url: '#' },
    { title: `${skillName} Crash Course & Best Practices`, type: 'YouTube', provider: 'Tech Community (Demo)', duration: '1.5 Hours', difficulty: 'Beginner', url: '#' }
  ];
};
