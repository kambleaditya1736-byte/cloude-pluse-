export const PROJECTS = [
  {
    id: 'proj-1',
    title: 'Enterprise AI Knowledge Assistant with RAG',
    careerSlug: 'software-developer',
    domain: 'Technology',
    difficulty: 'Advanced',
    timeToComplete: '40-50 Hours',
    description: 'Build a production-ready AI retrieval-augmented generation assistant with document vector search, streaming responses, and user auth.',
    skills: ['React 19', 'Next.js', 'FastAPI / Python', 'LangChain', 'Pinecone / Qdrant', 'PostgreSQL', 'Docker'],
    skillsDemonstrated: ['Vector Database Indexing', 'Streaming WebSockets', 'OAuth2 Authentication', 'Container Deployment'],
    architecture: 'Next.js Frontend ➔ FastAPI Backend ➔ Pinecone Vector Index ➔ OpenAI / Anthropic LLM ➔ Postgres Metadata',
    starterRepo: 'https://github.com/careerpath-ai-starters/enterprise-rag-assistant',
    demoUrl: 'https://rag-demo.careerpathai.dev',
    steps: [
      'Set up Next.js app router with Tailwind and streaming server components',
      'Create FastAPI endpoints for PDF document ingestion, chunking, and embeddings generation',
      'Store vector embeddings in Pinecone and connect cosine similarity hybrid search',
      'Implement streaming SSE (Server-Sent Events) for real-time token rendering',
      'Add Docker Compose configuration and deploy to AWS / Render'
    ]
  },
  {
    id: 'proj-2',
    title: 'Real-Time Collaborative Canvas (Figma Clone)',
    careerSlug: 'frontend-developer',
    domain: 'Technology',
    difficulty: 'Intermediate',
    timeToComplete: '25-35 Hours',
    description: 'Build a multiplayer vector canvas app where multiple users can draw shapes, leave comments, and see live cursor movements.',
    skills: ['React', 'TypeScript', 'HTML5 Canvas / Fabric.js', 'Liveblocks / WebSockets', 'Zustand'],
    skillsDemonstrated: ['Multiplayer State Synchronization', 'Canvas 2D Rendering', 'Undo/Redo History Stack', 'Optimistic UI'],
    architecture: 'React Client ➔ HTML5 Canvas Renderer ➔ WebSockets Room Server ➔ Liveblocks Presence Sync',
    starterRepo: 'https://github.com/careerpath-ai-starters/multiplayer-canvas-app',
    demoUrl: 'https://canvas-demo.careerpathai.dev',
    steps: [
      'Initialize Vite React TypeScript project with Zustand state store',
      'Implement 2D shape drawing (Rectangles, Circles, Freehand path, Text)',
      'Add multiplayer room connection with live cursor positions and avatars',
      'Implement multi-level Undo/Redo stack using immutable state snapshots',
      'Export canvas projects to SVG, PNG, and JSON formats'
    ]
  },
  {
    id: 'proj-3',
    title: 'High-Throughput Distributed Rate Limiter & API Gateway',
    careerSlug: 'backend-developer',
    domain: 'Technology',
    difficulty: 'Advanced',
    timeToComplete: '30-40 Hours',
    description: 'Engineer a distributed reverse proxy with token-bucket rate limiting, JWT token verification, and Prometheus telemetry metrics.',
    skills: ['Node.js / Go', 'Redis (Lua Scripts)', 'Docker', 'Prometheus & Grafana', 'PostgreSQL'],
    skillsDemonstrated: ['Distributed Atomic Operations', 'High Concurrency Tuning', 'Metrics Observability', 'Zero-Downtime Reloading'],
    architecture: 'Client HTTP Request ➔ Reverse Proxy ➔ Redis Sliding Window Lua ➔ Microservice Upstream',
    starterRepo: 'https://github.com/careerpath-ai-starters/distributed-rate-limiter',
    demoUrl: 'https://gateway-demo.careerpathai.dev',
    steps: [
      'Implement HTTP reverse proxy handling round-robin upstream routing',
      'Write atomic Redis Lua script for sliding window rate limiting per IP / API key',
      'Add JWT validation middleware with public key caching',
      'Expose Prometheus /metrics endpoint and configure Grafana dashboard',
      'Perform benchmark load testing with k6 hitting 10,000 req/sec'
    ]
  },
  {
    id: 'proj-4',
    title: 'Customer Churn & Lifetime Value Prediction Pipeline',
    careerSlug: 'data-scientist',
    domain: 'AI & Data',
    difficulty: 'Intermediate',
    timeToComplete: '20-30 Hours',
    description: 'Develop an end-to-end predictive machine learning model to predict SaaS subscriber churn with SHAP explainability.',
    skills: ['Python', 'Pandas', 'Scikit-Learn', 'XGBoost', 'SHAP', 'Streamlit', 'FastAPI'],
    skillsDemonstrated: ['Feature Engineering', 'Model Explainability', 'Imbalanced Data Handling (SMOTE)', 'Interactive Dashboard'],
    architecture: 'Raw Telemetry CSV ➔ Pandas Pipeline ➔ XGBoost Model ➔ SHAP Explainer ➔ Streamlit Interactive App',
    starterRepo: 'https://github.com/careerpath-ai-starters/churn-prediction-pipeline',
    demoUrl: 'https://churn-ml.careerpathai.dev',
    steps: [
      'Perform exploratory data analysis on 100k customer subscription records',
      'Engineer feature interactions (activity recency, usage velocity, support ticket counts)',
      'Train and tune XGBoost & LightGBM classifiers using Optuna hyperparameter optimization',
      'Generate SHAP summary and waterfall plots for individual customer risk factors',
      'Build Streamlit interactive web interface for customer success reps'
    ]
  },
  {
    id: 'proj-5',
    title: 'Automated Multi-Region Cloud Landing Zone (IaC)',
    careerSlug: 'cloud-engineer',
    domain: 'Cloud & DevOps',
    difficulty: 'Advanced',
    timeToComplete: '35-45 Hours',
    description: 'Provision a production-grade AWS multi-account VPC landing zone with Terraform modules, EKS cluster, and GitHub Actions CI/CD.',
    skills: ['AWS', 'Terraform', 'Kubernetes (EKS)', 'Helm', 'GitHub Actions', 'AWS KMS'],
    skillsDemonstrated: ['Infrastructure as Code (IaC)', 'Zero-Trust IAM', 'Kubernetes Cluster Autoscaling', 'GitOps'],
    architecture: 'GitHub Repo ➔ GitHub Actions CI ➔ Terraform Cloud ➔ AWS Multi-Account (Core VPC + EKS Cluster)',
    starterRepo: 'https://github.com/careerpath-ai-starters/aws-terraform-landing-zone',
    demoUrl: 'https://cloud-infra.careerpathai.dev',
    steps: [
      'Write modular Terraform for AWS VPC with public/private subnets and NAT gateways',
      'Provision AWS EKS cluster with managed node groups and KMS encryption',
      'Install ingress-nginx, cert-manager, and cert issuers using Helm',
      'Set up automated GitHub Actions workflow to run terraform fmt, validate, and plan on PRs',
      'Deploy sample microservice across dual availability zones with zero downtime'
    ]
  },
  {
    id: 'proj-6',
    title: 'Automated SOC Threat Detection & SIEM Homelab',
    careerSlug: 'cybersecurity-analyst',
    domain: 'Cybersecurity',
    difficulty: 'Intermediate',
    timeToComplete: '25-35 Hours',
    description: 'Set up an Elastic SIEM / Splunk homelab that ingests Windows Sysmon logs, triggers alerts on simulated attacks, and executes automated response scripts.',
    skills: ['Splunk / Elastic SIEM', 'Sysmon', 'Wireshark', 'Python Scripting', 'MITRE ATT&CK', 'Atomic Red Team'],
    skillsDemonstrated: ['Log Correlation', 'Threat Detection Rules', 'Incident Containment Scripting', 'Forensic Analysis'],
    architecture: 'Target Windows VM ➔ Sysmon Agent ➔ Logstash ➔ Elastic SIEM ➔ Alert Playbook Python Script',
    starterRepo: 'https://github.com/careerpath-ai-starters/siem-threat-homelab',
    demoUrl: 'https://siem-demo.careerpathai.dev',
    steps: [
      'Configure Windows VM with Sysmon telemetry logging',
      'Set up Elastic Security or Splunk Free instance to ingest security event logs',
      'Execute simulated adversary techniques using Atomic Red Team (e.g. process injection, pass-the-hash)',
      'Write detection rules in Splunk SPL / Elastic KQL to catch the malicious indicators',
      'Assemble comprehensive incident investigation report with root cause analysis'
    ]
  },
  {
    id: 'proj-7',
    title: 'Design System & Micro-Interactions Component Library',
    careerSlug: 'ui-ux-designer',
    domain: 'Design',
    difficulty: 'Beginner-Intermediate',
    timeToComplete: '20-25 Hours',
    description: 'Design and prototype a comprehensive enterprise dark SaaS design system with 40+ components, variable tokens, and interactive Figma prototypes.',
    skills: ['Figma Variables', 'Design Tokens', 'Auto-Layout 5.0', 'Interactive Components', 'WCAG Accessibility'],
    skillsDemonstrated: ['Token Architecture', 'Dark/Light Theme Switching', 'Accessible Contrast Ratios', 'Component Spec Sheet'],
    architecture: 'Global Color/Typography Tokens ➔ Atomic Primitives ➔ Composite Molecules ➔ Screen Templates',
    starterRepo: 'https://github.com/careerpath-ai-starters/figma-saas-design-system',
    demoUrl: 'https://figma.com/@careerpath-ai-preview',
    steps: [
      'Define foundational design tokens (color palettes, 4px spacing grid, typography scale, elevations)',
      'Build atomic components with Figma auto-layout and interactive hover/active/disabled variants',
      'Test all component contrast ratios against WCAG 2.1 AA and AAA standards',
      'Create responsive dashboard screen templates demonstrating desktop, tablet, and mobile layouts',
      'Document design hand-off specs with spacing callouts and animation timing curves'
    ]
  },
  {
    id: 'proj-8',
    title: 'SaaS Product Requirements Document (PRD) & GTM Teardown',
    careerSlug: 'product-manager',
    domain: 'Business',
    difficulty: 'Intermediate',
    timeToComplete: '15-20 Hours',
    description: 'Author a complete end-to-end PRD for an AI workflow automation tool, including user journey maps, competitive analysis, RICE scoring, and launch metrics.',
    skills: ['PRD Writing', 'RICE Scoring', 'User Personas', 'Amplitude Funnel Design', 'Go-To-Market Strategy'],
    skillsDemonstrated: ['Executive Product Strategy', 'Feature Scoping', 'Success Metrics Definition', 'Stakeholder Alignment'],
    architecture: 'Problem Validation ➔ User Persona ➔ User Story Epics ➔ Technical Non-functionals ➔ Launch OKRs',
    starterRepo: 'https://github.com/careerpath-ai-starters/saas-prd-template',
    demoUrl: 'https://notion.so/careerpath-ai-prd-sample',
    steps: [
      'Conduct 10 simulated user discovery interviews and synthesize key friction points',
      'Formulate problem statement, target audience personas, and value proposition',
      'Write exhaustive functional specs and edge cases for core user flows',
      'Prioritize release MVP vs V2 backlog items using quantified RICE scoring',
      'Define launch telemetry events, funnel dashboards, and North Star metric targets'
    ]
  }
];
