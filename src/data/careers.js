export const CAREERS = [
  // Technology
  {
    id: 'software-developer',
    name: 'Software Developer',
    domain: 'Technology',
    domainId: 'technology',
    slug: 'software-developer',
    tagline: 'Design, build, and maintain mission-critical software systems & user-facing apps.',
    overview: 'Software Developers architect and construct applications that solve real-world problems. From building scalable backend architectures to crafting performant web and mobile frontends, they work with modern languages, frameworks, and cloud APIs.',
    salary: {
      entry: '$78,000 - $105,000',
      mid: '$115,000 - $155,000',
      senior: '$160,000 - $220,000',
      median: '$124,000 / yr',
      growth: '+17% (Faster than average)'
    },
    experienceLevels: [
      {
        level: 'Entry Level (0-2 yrs)',
        salary: '$78k - $105k',
        expectation: 'Strong grasp of core data structures, algorithms, Git, and at least one core stack (React, Node, Python, or Java).'
      },
      {
        level: 'Mid Level (2-5 yrs)',
        salary: '$115k - $155k',
        expectation: 'Autonomously builds microservices, REST/GraphQL APIs, handles database schema migrations, and CI/CD pipelines.'
      },
      {
        level: 'Senior Level (5+ yrs)',
        salary: '$160k - $220k+',
        expectation: 'System design leadership, distributed systems architecture, performance optimization, and engineering mentorship.'
      }
    ],
    responsibilities: [
      'Architect robust, maintainable, and high-performance code across frontend & backend tiers',
      'Collaborate with Product, Design, and QA to translate user requirements into technical specs',
      'Design relational and NoSQL database schemas with indexing and query optimizations',
      'Implement secure authentication, authorization, and cryptographic best practices',
      'Conduct automated testing (Unit, Integration, E2E) and participate in code reviews'
    ],
    technicalSkills: [
      { name: 'JavaScript / TypeScript', level: 'Advanced', importance: 'Critical', category: 'Languages' },
      { name: 'React / Next.js', level: 'Advanced', importance: 'Critical', category: 'Frontend' },
      { name: 'Node.js / Express', level: 'Intermediate', importance: 'High', category: 'Backend' },
      { name: 'PostgreSQL / SQL', level: 'Intermediate', importance: 'High', category: 'Database' },
      { name: 'Git & GitHub', level: 'Advanced', importance: 'Critical', category: 'DevOps' },
      { name: 'REST & GraphQL APIs', level: 'Intermediate', importance: 'High', category: 'Architecture' },
      { name: 'Docker', level: 'Intermediate', importance: 'Medium', category: 'DevOps' },
      { name: 'AWS / Cloud Basics', level: 'Beginner', importance: 'Medium', category: 'Cloud' }
    ],
    softSkills: [
      'Problem-solving & Analytical Thinking',
      'Cross-functional Team Collaboration',
      'Clear Technical Documentation',
      'Continuous Learning Mindset'
    ],
    growthPath: ['Junior Developer', 'Software Engineer', 'Senior Full Stack Engineer', 'Staff Engineer / Tech Lead', 'Engineering Manager / VP of Eng'],
    relatedCareers: ['Frontend Developer', 'Backend Developer', 'Cloud & DevOps Engineer', 'AI Engineer'],
    phases: [
      {
        phase: 1,
        title: 'Phase 1: Computing & Web Foundations',
        duration: '4-6 Weeks',
        description: 'Master JavaScript (ES6+), modern DOM manipulation, algorithms, Git version control, and responsive design systems.',
        skills: ['JavaScript ES6+', 'Data Structures', 'Git & GitHub', 'CSS Flexbox & Grid']
      },
      {
        phase: 2,
        title: 'Phase 2: Modern Frontend & State Architecture',
        duration: '6-8 Weeks',
        description: 'Deep dive into React, hooks, state management, TypeScript, component design patterns, and client-side routing.',
        skills: ['React 19', 'TypeScript', 'Tailwind/Vanilla CSS', 'State Management (Zustand/Redux)']
      },
      {
        phase: 3,
        title: 'Phase 3: Scalable Backend & Databases',
        duration: '6-8 Weeks',
        description: 'Build robust REST and GraphQL APIs with Node.js, integrate PostgreSQL with Prisma/Drizzle, and implement secure auth.',
        skills: ['Node.js', 'Express/Fastify', 'PostgreSQL', 'JWT & OAuth2']
      },
      {
        phase: 4,
        title: 'Phase 4: Cloud, Containers & System Design',
        duration: '4-6 Weeks',
        description: 'Containerize apps using Docker, deploy to AWS/Vercel with CI/CD GitHub Actions, and master system design principles.',
        skills: ['Docker', 'AWS ECS/S3', 'GitHub Actions', 'Caching with Redis']
      },
      {
        phase: 5,
        title: 'Phase 5: Production Projects & Interview Prep',
        duration: '4 Weeks',
        description: 'Build 2 full-stack SaaS projects with billing, real-time sync, and prepare for LeetCode + System Design interviews.',
        skills: ['Production Deployment', 'System Design', 'Behavioral & Coding Interviews']
      }
    ]
  },
  {
    id: 'frontend-developer',
    name: 'Frontend Developer',
    domain: 'Technology',
    domainId: 'technology',
    slug: 'frontend-developer',
    tagline: 'Craft blazing-fast, visually stunning, and responsive user experiences.',
    overview: 'Frontend Developers specialize in the client-side user experience. They bridge the gap between Figma design prototypes and performant code, utilizing React, Vue, TypeScript, animations, and modern accessibility standards.',
    salary: {
      entry: '$75,000 - $98,000',
      mid: '$108,000 - $145,000',
      senior: '$150,000 - $195,000',
      median: '$118,000 / yr',
      growth: '+15%'
    },
    experienceLevels: [
      { level: 'Entry Level (0-2 yrs)', salary: '$75k - $98k', expectation: 'HTML5, CSS3/SASS, JavaScript, responsive layouts, basic React.' },
      { level: 'Mid Level (2-5 yrs)', salary: '$108k - $145k', expectation: 'Deep React/Next.js, TypeScript, performance profiling, state management, automated unit testing.' },
      { level: 'Senior Level (5+ yrs)', salary: '$150k - $195k+', expectation: 'Design systems architecture, micro-frontends, WebGL/Canvas, Core Web Vitals optimization.' }
    ],
    responsibilities: [
      'Translate high-fidelity UI/UX mockups into pixel-perfect, accessible React components',
      'Optimize web vitals (LCP, FID, CLS) for instantaneous rendering and fluid 60fps animations',
      'Integrate REST/GraphQL APIs with optimistic updates and caching strategies',
      'Maintain design systems with Storybook, accessibility testing (a11y), and semantic HTML'
    ],
    technicalSkills: [
      { name: 'JavaScript / TypeScript', level: 'Advanced', importance: 'Critical', category: 'Languages' },
      { name: 'React / Next.js', level: 'Advanced', importance: 'Critical', category: 'Frontend' },
      { name: 'CSS3 / Tailwind / Animations', level: 'Advanced', importance: 'Critical', category: 'Styling' },
      { name: 'State Management (Zustand/Redux)', level: 'Intermediate', importance: 'High', category: 'Frontend' },
      { name: 'Web Performance & SEO', level: 'Intermediate', importance: 'High', category: 'Performance' },
      { name: 'Testing (Jest / Playwright)', level: 'Intermediate', importance: 'Medium', category: 'QA' }
    ],
    softSkills: ['Eye for Visual Aesthetics', 'Communication with Designers', 'Empathy for User Experience'],
    growthPath: ['Junior Frontend Developer', 'Frontend Engineer', 'Senior UI Engineer', 'Lead Design Technologist', 'Director of Frontend'],
    relatedCareers: ['Software Developer', 'UI/UX Designer', 'Mobile App Developer'],
    phases: [
      { phase: 1, title: 'Phase 1: Semantic HTML, Modern CSS & JS', duration: '4 Weeks', description: 'CSS Grid, Flexbox, transitions, modern ES6+ JS.', skills: ['HTML5 & a11y', 'CSS3 / SASS', 'Modern JS'] },
      { phase: 2, title: 'Phase 2: React & TypeScript Mastery', duration: '6 Weeks', description: 'Component architecture, custom hooks, TypeScript types, routing.', skills: ['React', 'TypeScript', 'React Router'] },
      { phase: 3, title: 'Phase 3: State, Network & Performance', duration: '5 Weeks', description: 'React Query, Zustand, Core Web Vitals, SSR with Next.js.', skills: ['TanStack Query', 'Zustand', 'Next.js'] },
      { phase: 4, title: 'Phase 4: Design Systems & Animations', duration: '4 Weeks', description: 'Framer Motion, Storybook, Radix UI, micro-interactions.', skills: ['Framer Motion', 'Storybook', 'Tailwind'] },
      { phase: 5, title: 'Phase 5: Portfolio & Live Applications', duration: '3 Weeks', description: 'Build interactive SaaS web app, automated testing, deployment.', skills: ['Portfolio', 'Playwright', 'Vercel'] }
    ]
  },
  {
    id: 'backend-developer',
    name: 'Backend Developer',
    domain: 'Technology',
    domainId: 'technology',
    slug: 'backend-developer',
    tagline: 'Engineer scalable microservices, high-throughput APIs, and bulletproof database engines.',
    overview: 'Backend Developers architect the servers, databases, and application business logic that power modern digital platforms. They focus on distributed systems, latency reduction, caching, security, and cloud scalability.',
    salary: {
      entry: '$80,000 - $105,000',
      mid: '$120,000 - $160,000',
      senior: '$165,000 - $230,000',
      median: '$128,000 / yr',
      growth: '+18%'
    },
    experienceLevels: [
      { level: 'Entry Level', salary: '$80k - $105k', expectation: 'REST APIs, SQL queries, basic auth, Node.js or Python backend.' },
      { level: 'Mid Level', salary: '$120k - $160k', expectation: 'Microservices, message queues (Kafka/RabbitMQ), Redis caching, database indexing.' },
      { level: 'Senior Level', salary: '$165k - $230k', expectation: 'Distributed consistency, CAP theorem in practice, high-concurrency systems, gRPC.' }
    ],
    responsibilities: [
      'Design and deploy scalable REST, gRPC, and GraphQL APIs',
      'Optimize database queries, indexing, sharding, and replication',
      'Implement event-driven architectures with RabbitMQ or Apache Kafka',
      'Safeguard systems with zero-trust security, encryption at rest and in transit'
    ],
    technicalSkills: [
      { name: 'Node.js / Go / Python / Java', level: 'Advanced', importance: 'Critical', category: 'Languages' },
      { name: 'PostgreSQL / MongoDB / MySQL', level: 'Advanced', importance: 'Critical', category: 'Databases' },
      { name: 'Redis / In-Memory Caching', level: 'Intermediate', importance: 'High', category: 'Caching' },
      { name: 'Kafka / RabbitMQ', level: 'Intermediate', importance: 'High', category: 'Message Queues' },
      { name: 'Docker & Kubernetes', level: 'Intermediate', importance: 'High', category: 'DevOps' },
      { name: 'System Design & Architecture', level: 'Advanced', importance: 'Critical', category: 'Architecture' }
    ],
    softSkills: ['Systematic Troubleshooting', 'Data Integrity Focus', 'Clear Documentation'],
    growthPath: ['Junior Backend Dev', 'Backend Engineer', 'Senior Distributed Systems Engineer', 'Principal Architect'],
    relatedCareers: ['Software Developer', 'DevOps Engineer', 'Data Engineer', 'Cloud Architect'],
    phases: [
      { phase: 1, title: 'Phase 1: Core Backend Language & HTTP', duration: '5 Weeks', description: 'Master Node.js/Go, HTTP protocol, async event loop, and REST fundamentals.', skills: ['Node.js/Go', 'HTTP/REST', 'Linux CLI'] },
      { phase: 2, title: 'Phase 2: Database Architecture & ORMs', duration: '6 Weeks', description: 'Relational DBs (Postgres), ACID transactions, indexing, Prisma ORM.', skills: ['PostgreSQL', 'SQL Optimization', 'Prisma'] },
      { phase: 3, title: 'Phase 3: Caching, Queues & Auth', duration: '5 Weeks', description: 'Redis caching, JWT refresh tokens, background jobs with BullMQ/Kafka.', skills: ['Redis', 'BullMQ / Kafka', 'OAuth2 & Security'] },
      { phase: 4, title: 'Phase 4: Containers & Microservices', duration: '5 Weeks', description: 'Dockerizing services, gRPC communication, API gateways, monitoring.', skills: ['Docker', 'gRPC', 'Prometheus & Grafana'] },
      { phase: 5, title: 'Phase 5: High-Scale Projects & Interviews', duration: '4 Weeks', description: 'Design a distributed rate-limiter, URL shortener, or payment processor.', skills: ['System Design', 'Concurrency', 'Interview Prep'] }
    ]
  },
  // AI & Data
  {
    id: 'data-scientist',
    name: 'Data Scientist',
    domain: 'AI & Data',
    domainId: 'ai-data',
    slug: 'data-scientist',
    tagline: 'Extract hidden intelligence from massive datasets to drive transformative business decisions.',
    overview: 'Data Scientists combine statistical expertise, machine learning algorithms, and domain knowledge to analyze complex datasets, build predictive models, and deliver actionable insights.',
    salary: {
      entry: '$85,000 - $115,000',
      mid: '$125,000 - $165,000',
      senior: '$170,000 - $240,000',
      median: '$132,000 / yr',
      growth: '+35% (Much faster than average)'
    },
    experienceLevels: [
      { level: 'Entry Level', salary: '$85k - $115k', expectation: 'Python, Pandas, SQL, exploratory data analysis, basic regression and classification.' },
      { level: 'Mid Level', salary: '$125k - $165k', expectation: 'Scikit-Learn, XGBoost, A/B testing statistical frameworks, feature engineering, model deployment.' },
      { level: 'Senior Level', salary: '$170k - $240k', expectation: 'Deep learning, LLM fine-tuning, ML pipeline governance, executive storytelling.' }
    ],
    responsibilities: [
      'Extract, clean, and transform multi-terabyte datasets using SQL and Python/R',
      'Build and validate supervised/unsupervised machine learning models',
      'Design rigorous A/B experiments to measure feature impact and conversion',
      'Communicate data-driven recommendations to executive stakeholders'
    ],
    technicalSkills: [
      { name: 'Python (Pandas, NumPy, Scipy)', level: 'Advanced', importance: 'Critical', category: 'Languages' },
      { name: 'SQL & Data Warehouses (Snowflake/BigQuery)', level: 'Advanced', importance: 'Critical', category: 'Data' },
      { name: 'Machine Learning (Scikit-Learn, XGBoost)', level: 'Advanced', importance: 'Critical', category: 'ML' },
      { name: 'Statistics & Hypothesis Testing', level: 'Advanced', importance: 'Critical', category: 'Math' },
      { name: 'Data Visualization (Tableau, Seaborn)', level: 'Intermediate', importance: 'High', category: 'BI' },
      { name: 'Deep Learning (PyTorch/TensorFlow)', level: 'Intermediate', importance: 'Medium', category: 'Deep Learning' }
    ],
    softSkills: ['Storytelling with Data', 'Business Acumen', 'Curiosity & Experimentation'],
    growthPath: ['Junior Data Scientist', 'Data Scientist', 'Senior Data Scientist', 'Lead AI Researcher', 'Chief Data Officer'],
    relatedCareers: ['Machine Learning Engineer', 'Data Analyst', 'Data Engineer', 'AI Engineer'],
    phases: [
      { phase: 1, title: 'Phase 1: Python, SQL & Applied Statistics', duration: '5 Weeks', description: 'Pandas, NumPy, complex SQL joins, probability distributions, hypothesis testing.', skills: ['Python', 'Advanced SQL', 'Inferential Statistics'] },
      { phase: 2, title: 'Phase 2: Classical Machine Learning', duration: '6 Weeks', description: 'Linear models, Decision Trees, Random Forests, XGBoost, cross-validation.', skills: ['Scikit-Learn', 'Feature Engineering', 'Model Evaluation'] },
      { phase: 3, title: 'Phase 3: Deep Learning & NLP Fundamentals', duration: '6 Weeks', description: 'Neural networks, PyTorch, Transformers, embeddings, vector search.', skills: ['PyTorch', 'Transformers / HuggingFace', 'Embeddings'] },
      { phase: 4, title: 'Phase 4: ML Engineering & Deployment', duration: '4 Weeks', description: 'FastAPI model serving, Docker, MLflow tracking, Streamlit apps.', skills: ['FastAPI', 'MLflow', 'Docker for ML'] },
      { phase: 5, title: 'Phase 5: End-to-End Projects & Case Studies', duration: '4 Weeks', description: 'Build a customer churn predictor, recommender system, and interview prep.', skills: ['End-to-End ML Pipeline', 'Case Study Presentations'] }
    ]
  },
  {
    id: 'machine-learning-engineer',
    name: 'Machine Learning Engineer',
    domain: 'AI & Data',
    domainId: 'ai-data',
    slug: 'machine-learning-engineer',
    tagline: 'Bridge the gap between theoretical AI models and real-time production scale systems.',
    overview: 'Machine Learning Engineers design, train, optimize, and deploy AI models at scale. They combine software engineering discipline with deep learning and MLOps pipelines to deliver real-time predictions.',
    salary: {
      entry: '$90,000 - $125,000',
      mid: '$135,000 - $185,000',
      senior: '$185,000 - $260,000',
      median: '$145,000 / yr',
      growth: '+40%'
    },
    experienceLevels: [
      { level: 'Entry Level', salary: '$90k - $125k', expectation: 'Python, PyTorch, Docker, REST model endpoints, basic cloud compute.' },
      { level: 'Mid Level', salary: '$135k - $185k', expectation: 'Distributed training, ONNX/TensorRT quantization, MLOps CI/CD pipelines, feature stores.' },
      { level: 'Senior Level', salary: '$185k - $260k', expectation: 'LLM fine-tuning, latency optimization on GPU clusters, infrastructure cost control.' }
    ],
    responsibilities: [
      'Scale model training across distributed GPU clusters with PyTorch/Ray',
      'Optimize model inference latency using ONNX, TensorRT, and quantization',
      'Build automated MLOps pipelines for continuous training and model registry',
      'Integrate vector databases and RAG architectures for LLM applications'
    ],
    technicalSkills: [
      { name: 'Python & C++', level: 'Advanced', importance: 'Critical', category: 'Languages' },
      { name: 'PyTorch / JAX', level: 'Advanced', importance: 'Critical', category: 'Deep Learning' },
      { name: 'MLOps (Kubeflow, MLflow, DVC)', level: 'Advanced', importance: 'Critical', category: 'MLOps' },
      { name: 'Docker & Kubernetes', level: 'Intermediate', importance: 'High', category: 'Infra' },
      { name: 'Vector DBs (Pinecone, Milvus, Qdrant)', level: 'Intermediate', importance: 'High', category: 'AI' },
      { name: 'Cloud GPUs (AWS SageMaker / GCP Vertex)', level: 'Intermediate', importance: 'High', category: 'Cloud' }
    ],
    softSkills: ['Engineering Rigor', 'Cross-team Alignment', 'Experimentation Discipline'],
    growthPath: ['Junior MLE', 'ML Engineer', 'Senior MLOps Architect', 'Staff AI Engineer', 'Head of AI Infrastructure'],
    relatedCareers: ['Data Scientist', 'AI Engineer', 'Cloud Architect', 'Software Developer'],
    phases: [
      { phase: 1, title: 'Phase 1: Production Python & Deep Learning', duration: '5 Weeks', description: 'PyTorch internals, custom loss functions, backprop, GPU acceleration.', skills: ['PyTorch', 'NumPy/CUDA Basics', 'Object-Oriented Python'] },
      { phase: 2, title: 'Phase 2: LLM & Modern Architecture', duration: '6 Weeks', description: 'Transformers, LoRA fine-tuning, LangChain/LlamaIndex, RAG systems.', skills: ['Hugging Face', 'LoRA / PEFT', 'Vector Search (Pinecone/Chroma)'] },
      { phase: 3, title: 'Phase 3: Model Serving & Optimization', duration: '5 Weeks', description: 'Triton Inference Server, vLLM, TensorRT, quantizing to INT8/INT4.', skills: ['vLLM / Triton', 'TensorRT', 'FastAPI High Throughput'] },
      { phase: 4, title: 'Phase 4: MLOps & Kubernetes Pipelines', duration: '5 Weeks', description: 'Kubeflow, Ray, MLflow, automated model retraining pipelines.', skills: ['Kubernetes', 'Ray Train', 'MLflow / Weights & Biases'] },
      { phase: 5, title: 'Phase 5: Real-World AI Systems', duration: '4 Weeks', description: 'Deploy an autonomous agent system or real-time recommendation engine.', skills: ['Production AI System', 'System Design for ML'] }
    ]
  },
  // Cloud & DevOps
  {
    id: 'cloud-engineer',
    name: 'Cloud Engineer',
    domain: 'Cloud & DevOps',
    domainId: 'cloud-devops',
    slug: 'cloud-engineer',
    tagline: 'Architect secure, resilient, and elastic cloud infrastructure on AWS, Azure, and GCP.',
    overview: 'Cloud Engineers plan, provision, and maintain cloud computing environments. They leverage Infrastructure as Code (Terraform), VPC networking, security policies, and serverless compute to ensure 99.99% system availability.',
    salary: {
      entry: '$82,000 - $110,000',
      mid: '$120,000 - $160,000',
      senior: '$165,000 - $225,000',
      median: '$130,000 / yr',
      growth: '+22%'
    },
    experienceLevels: [
      { level: 'Entry Level', salary: '$82k - $110k', expectation: 'AWS/Azure fundamentals, Linux CLI, basic Terraform, IAM permissions, networking concepts.' },
      { level: 'Mid Level', salary: '$120k - $160k', expectation: 'Multi-account AWS Landing Zones, Terraform modules, Kubernetes (EKS/AKS), disaster recovery.' },
      { level: 'Senior Level', salary: '$165k - $225k', expectation: 'Multi-cloud architecture, FinOps cloud cost optimization, Zero Trust security compliance.' }
    ],
    responsibilities: [
      'Write modular Infrastructure as Code using Terraform and OpenTofu',
      'Configure VPCs, Subnets, Route Tables, NAT Gateways, and Direct Connect',
      'Implement cloud security guardrails, KMS encryption, and IAM least privilege',
      'Optimize cloud compute and storage spend through FinOps observability'
    ],
    technicalSkills: [
      { name: 'AWS / Azure / GCP', level: 'Advanced', importance: 'Critical', category: 'Cloud' },
      { name: 'Terraform / OpenTofu', level: 'Advanced', importance: 'Critical', category: 'IaC' },
      { name: 'Linux Administration & Bash', level: 'Advanced', importance: 'Critical', category: 'OS' },
      { name: 'Kubernetes & Docker', level: 'Intermediate', importance: 'High', category: 'Containers' },
      { name: 'Networking (DNS, BGP, VPN, VPC)', level: 'Intermediate', importance: 'High', category: 'Network' },
      { name: 'Cloud Security & IAM', level: 'Advanced', importance: 'Critical', category: 'Security' }
    ],
    softSkills: ['Incident Response Calmness', 'Vendor Relationship Management', 'Security Mindfulness'],
    growthPath: ['Junior Cloud Engineer', 'Cloud Solutions Engineer', 'Senior Cloud Architect', 'VP of Cloud Infrastructure'],
    relatedCareers: ['DevOps Engineer', 'Site Reliability Engineer', 'Cybersecurity Analyst'],
    phases: [
      { phase: 1, title: 'Phase 1: Linux, Networking & Cloud Core', duration: '5 Weeks', description: 'Linux sysadmin, TCP/IP, DNS, AWS Solutions Architect Associate fundamentals.', skills: ['Linux Bash', 'Networking Subnets/VPC', 'AWS Core Services'] },
      { phase: 2, title: 'Phase 2: Infrastructure as Code (Terraform)', duration: '5 Weeks', description: 'Terraform state management, custom reusable modules, CI/CD with Atlantis.', skills: ['Terraform', 'State Management', 'GitHub Actions CI/CD'] },
      { phase: 3, title: 'Phase 3: Containers & Kubernetes in Cloud', duration: '6 Weeks', description: 'AWS EKS, Helm charts, Ingress controllers, cluster autoscaling.', skills: ['Docker', 'Kubernetes (EKS)', 'Helm'] },
      { phase: 4, title: 'Phase 4: Security, Monitoring & FinOps', duration: '4 Weeks', description: 'AWS IAM, GuardDuty, CloudWatch, Datadog, AWS Cost Explorer.', skills: ['IAM Zero Trust', 'Datadog / Prometheus', 'FinOps Strategies'] },
      { phase: 5, title: 'Phase 5: Multi-Region Production Deployments', duration: '4 Weeks', description: 'Deploy a fault-tolerant multi-region SaaS infra with automated failover.', skills: ['High Availability Arch', 'Disaster Recovery Plan'] }
    ]
  },
  // Cybersecurity
  {
    id: 'cybersecurity-analyst',
    name: 'Cybersecurity Analyst',
    domain: 'Cybersecurity',
    domainId: 'cybersecurity',
    slug: 'cybersecurity-analyst',
    tagline: 'Defend enterprise infrastructure from cyberattacks, vulnerabilities, and digital intrusions.',
    overview: 'Cybersecurity Analysts monitor, detect, and respond to cyber threats. They utilize SIEM tools, conduct vulnerability assessments, investigate security incidents, and ensure compliance with ISO 27001, SOC 2, and NIST frameworks.',
    salary: {
      entry: '$76,000 - $102,000',
      mid: '$112,000 - $150,000',
      senior: '$155,000 - $210,000',
      median: '$120,000 / yr',
      growth: '+32%'
    },
    experienceLevels: [
      { level: 'Entry Level', salary: '$76k - $102k', expectation: 'Network fundamentals (OSI model), Security+, Splunk/Wireshark basics, phishing mitigation.' },
      { level: 'Mid Level', salary: '$112k - $150k', expectation: 'Threat hunting, SOC Tier 2 incident response, malware analysis, firewall and EDR tuning.' },
      { level: 'Senior Level', salary: '$155k - $210k', expectation: 'Security architecture, digital forensics, red/blue team exercises, compliance auditing.' }
    ],
    responsibilities: [
      'Monitor Security Information and Event Management (SIEM) systems 24/7',
      'Investigate security alerts, root-cause breaches, and execute containment',
      'Perform regular vulnerability scans and coordinate patching with engineering',
      'Draft incident reports and security compliance audits for SOC 2 / NIST'
    ],
    technicalSkills: [
      { name: 'SIEM (Splunk, Microsoft Sentinel)', level: 'Advanced', importance: 'Critical', category: 'Security' },
      { name: 'Network Security & Wireshark', level: 'Advanced', importance: 'Critical', category: 'Network' },
      { name: 'Endpoint Detection (CrowdStrike / EDR)', level: 'Intermediate', importance: 'High', category: 'EDR' },
      { name: 'Vulnerability Scanning (Nessus / Qualys)', level: 'Intermediate', importance: 'High', category: 'Vuln' },
      { name: 'Python / Bash Scripting', level: 'Intermediate', importance: 'High', category: 'Scripting' },
      { name: 'NIST / ISO 27001 / SOC 2', level: 'Intermediate', importance: 'Medium', category: 'Compliance' }
    ],
    softSkills: ['Investigative Mindset', 'Calm in Crisis', 'High Ethical Standards'],
    growthPath: ['SOC Analyst L1', 'Cybersecurity Analyst L2', 'Senior Incident Responder', 'Security Architect', 'CISO'],
    relatedCareers: ['Security Engineer', 'Penetration Tester', 'Cloud Engineer'],
    phases: [
      { phase: 1, title: 'Phase 1: Networks, Systems & Security Basics', duration: '5 Weeks', description: 'TCP/IP packet analysis with Wireshark, Linux permissions, CompTIA Security+ concepts.', skills: ['Wireshark', 'Linux Hardening', 'Network Protocols'] },
      { phase: 2, title: 'Phase 2: SIEM & Log Analysis', duration: '5 Weeks', description: 'Splunk SPL queries, ELK stack, alert triage, log correlation.', skills: ['Splunk', 'Log Analysis', 'Threat Intelligence'] },
      { phase: 3, title: 'Phase 3: Threat Hunting & Incident Response', duration: '6 Weeks', description: 'MITRE ATT&CK framework, malware sandbox analysis, containment playbooks.', skills: ['MITRE ATT&CK', 'Incident Response', 'EDR Tools'] },
      { phase: 4, title: 'Phase 4: Cloud Security & Automation', duration: '4 Weeks', description: 'AWS IAM security, cloud trail audits, Python SOAR automation scripts.', skills: ['AWS Security', 'Python Automation', 'Vulnerability Mgmt'] },
      { phase: 5, title: 'Phase 5: Certifications & SOC Simulation', duration: '4 Weeks', description: 'Hands-on Blue Team labs (TryHackMe/HackTheBox), mock incident drill.', skills: ['Blue Team Labs', 'Forensics Reporting'] }
    ]
  },
  // Design
  {
    id: 'ui-ux-designer',
    name: 'UI/UX Designer',
    domain: 'Design',
    domainId: 'design',
    slug: 'ui-ux-designer',
    tagline: 'Design intuitive, frictionless, and delightful digital experiences that users love.',
    overview: 'UI/UX Designers conduct user research, create user personas, architect information flows, and craft high-fidelity interactive Figma prototypes with design systems.',
    salary: {
      entry: '$68,000 - $92,000',
      mid: '$98,000 - $138,000',
      senior: '$140,000 - $190,000',
      median: '$110,000 / yr',
      growth: '+14%'
    },
    experienceLevels: [
      { level: 'Entry Level', salary: '$68k - $92k', expectation: 'Proficiency in Figma, wireframing, typography, color theory, component auto-layout.' },
      { level: 'Mid Level', salary: '$98k - $138k', expectation: 'Design systems at scale, usability testing, user journey mapping, interactive prototypes.' },
      { level: 'Senior Level', salary: '$140k - $190k', expectation: 'Product design strategy, cross-platform design guidelines, UX metrics (SUS, CSAT), mentoring.' }
    ],
    responsibilities: [
      'Conduct user interviews, surveys, and competitive usability audits',
      'Create low-fidelity wireframes, user flow diagrams, and journey maps',
      'Build scalable component design systems with Figma variables and tokens',
      'Hand off designs to frontend engineers with detailed interaction specs'
    ],
    technicalSkills: [
      { name: 'Figma & FigJam', level: 'Advanced', importance: 'Critical', category: 'Design Tools' },
      { name: 'Design Systems & Tokens', level: 'Advanced', importance: 'Critical', category: 'Systems' },
      { name: 'User Research & Usability Testing', level: 'Intermediate', importance: 'High', category: 'UX' },
      { name: 'Prototyping & Micro-interactions', level: 'Advanced', importance: 'High', category: 'Interaction' },
      { name: 'Information Architecture', level: 'Intermediate', importance: 'High', category: 'UX' },
      { name: 'Basic HTML/CSS & Design Hand-off', level: 'Intermediate', importance: 'Medium', category: 'Frontend' }
    ],
    softSkills: ['Deep User Empathy', 'Persuasive Presentation', 'Visual Storytelling'],
    growthPath: ['Junior UX Designer', 'Product Designer', 'Senior UI/UX Designer', 'Design Director', 'VP of Product Design'],
    relatedCareers: ['Product Designer', 'Product Manager', 'Frontend Developer'],
    phases: [
      { phase: 1, title: 'Phase 1: Design Fundamentals & Figma Mastery', duration: '4 Weeks', description: 'Typography, spacing grids, color harmony, Figma auto-layout, components.', skills: ['Figma Mastery', 'Visual Hierarchy', 'Typography & Color'] },
      { phase: 2, title: 'Phase 2: User Research & Wireframing', duration: '5 Weeks', description: 'User personas, journey maps, user flows, low-fidelity wireframes.', skills: ['User Research', 'Information Architecture', 'Wireframing'] },
      { phase: 3, title: 'Phase 3: Design Systems & Variables', duration: '5 Weeks', description: 'Design tokens, dark mode systems, atomic design, responsive components.', skills: ['Design Systems', 'Figma Variables', 'Accessibility (WCAG)'] },
      { phase: 4, title: 'Phase 4: High-Fidelity Prototyping', duration: '4 Weeks', description: 'Interactive states, micro-animations, usability testing sessions.', skills: ['Interactive Prototyping', 'Usability Testing', 'Figma Smart Animate'] },
      { phase: 5, title: 'Phase 5: Case Study Portfolio & Defense', duration: '4 Weeks', description: 'Assemble 3 in-depth case studies solving real SaaS problems.', skills: ['Portfolio Building', 'Design Presentation'] }
    ]
  },
  // Business
  {
    id: 'product-manager',
    name: 'Product Manager',
    domain: 'Business',
    domainId: 'business',
    slug: 'product-manager',
    tagline: 'Lead product vision, roadmaps, and cross-functional teams to build winning software.',
    overview: 'Product Managers sit at the intersection of business, technology, and user experience. They define the product vision, prioritize roadmap features, write PRDs, and drive key product metrics (ARR, Retention, NPS).',
    salary: {
      entry: '$80,000 - $110,000',
      mid: '$120,000 - $165,000',
      senior: '$170,000 - $240,000',
      median: '$135,000 / yr',
      growth: '+16%'
    },
    experienceLevels: [
      { level: 'Associate PM', salary: '$80k - $110k', expectation: 'Agile sprints, writing user stories/PRDs, user feedback gathering, analytics dashboards.' },
      { level: 'Product Manager', salary: '$120k - $165k', expectation: 'End-to-end feature ownership, market analysis, pricing strategy, A/B testing, North Star metrics.' },
      { level: 'Group / Principal PM', salary: '$170k - $240k', expectation: 'Product line strategy, P&L ownership, multi-team roadmap alignment, executive stakeholder mgmt.' }
    ],
    responsibilities: [
      'Define clear product vision, strategic goals, and quarterly OKRs',
      'Author detailed Product Requirement Documents (PRDs) with user stories',
      'Prioritize engineering backlogs using RICE or MoSCoW prioritization',
      'Analyze telemetry metrics (Mixpanel, Amplitude) to optimize conversion funnels'
    ],
    technicalSkills: [
      { name: 'Product Analytics (Mixpanel, Amplitude)', level: 'Advanced', importance: 'Critical', category: 'Analytics' },
      { name: 'Agile / Scrum & Jira', level: 'Advanced', importance: 'Critical', category: 'Methodology' },
      { name: 'PRD & Spec Writing', level: 'Advanced', importance: 'Critical', category: 'Product' },
      { name: 'SQL & Data Querying', level: 'Intermediate', importance: 'High', category: 'Data' },
      { name: 'A/B Testing & Experimentation', level: 'Intermediate', importance: 'High', category: 'Growth' },
      { name: 'Technical Architecture Literacy', level: 'Intermediate', importance: 'High', category: 'Tech' }
    ],
    softSkills: ['Influence Without Authority', 'Strategic Prioritization', 'Executive Communication'],
    growthPath: ['Associate PM', 'Product Manager', 'Senior PM', 'VP of Product', 'Chief Product Officer'],
    relatedCareers: ['Business Analyst', 'UI/UX Designer', 'Growth Marketing Lead'],
    phases: [
      { phase: 1, title: 'Phase 1: Product Discovery & Strategy', duration: '4 Weeks', description: 'Customer discovery interviews, competitive teardowns, problem validation.', skills: ['User Discovery', 'Market Sizing', 'Competitor Teardown'] },
      { phase: 2, title: 'Phase 2: Execution, PRDs & Agile', duration: '5 Weeks', description: 'Writing rock-solid PRDs, Jira sprint planning, engineering estimation.', skills: ['PRD Writing', 'Scrum / Kanban', 'User Story Mapping'] },
      { phase: 3, title: 'Phase 3: Product Analytics & Growth', duration: '5 Weeks', description: 'Cohort retention analysis, pirate metrics (AARRR), Amplitude funnels.', skills: ['Amplitude / Mixpanel', 'SQL for PMs', 'Conversion Funnels'] },
      { phase: 4, title: 'Phase 4: Business Models & Launch Strategy', duration: '4 Weeks', description: 'Go-to-market plans, SaaS pricing models, beta testing rollouts.', skills: ['GTM Strategy', 'SaaS Unit Economics', 'Feature Rollouts'] },
      { phase: 5, title: 'Phase 5: Product Case Studies & Mock Interviews', duration: '4 Weeks', description: 'Product design questions, execution case studies, behavioral drills.', skills: ['Case Interview Mastery', 'Portfolio Artifacts'] }
    ]
  },
  // Marketing
  {
    id: 'growth-marketing-lead',
    name: 'Growth Marketing Lead',
    domain: 'Marketing',
    domainId: 'marketing',
    slug: 'growth-marketing-lead',
    tagline: 'Drive customer acquisition, organic search authority, and high-converting marketing funnels.',
    overview: 'Growth Marketing Leads combine analytical experimentation with creative marketing campaigns. They optimize conversion funnels, manage paid media, run SEO programs, and scale user retention.',
    salary: {
      entry: '$65,000 - $88,000',
      mid: '$95,000 - $135,000',
      senior: '$140,000 - $185,000',
      median: '$112,000 / yr',
      growth: '+12%'
    },
    experienceLevels: [
      { level: 'Entry Level', salary: '$65k - $88k', expectation: 'Google Analytics 4, email marketing campaigns, social ad campaigns, content writing.' },
      { level: 'Mid Level', salary: '$95k - $135k', expectation: 'CAC/LTV optimization, multi-touch attribution, SEO architecture, automated lifecycle email.' },
      { level: 'Senior Level', salary: '$140k - $185k', expectation: 'Full-funnel growth modeling, multi-million dollar ad budget allocation, marketing team leadership.' }
    ],
    responsibilities: [
      'Design, execute, and scale multi-channel acquisition campaigns (Paid & Organic)',
      'Continuously run A/B landing page conversion rate optimization (CRO) tests',
      'Analyze CAC, LTV, payback periods, and attribution models',
      'Lead programmatic SEO and content marketing strategies'
    ],
    technicalSkills: [
      { name: 'Google Analytics 4 & Tag Manager', level: 'Advanced', importance: 'Critical', category: 'Analytics' },
      { name: 'Paid Ads (Meta, Google, LinkedIn)', level: 'Advanced', importance: 'Critical', category: 'Paid Media' },
      { name: 'SEO & Content Strategy (Ahrefs/Semrush)', level: 'Advanced', importance: 'Critical', category: 'SEO' },
      { name: 'CRO & Landing Page Optimization', level: 'Intermediate', importance: 'High', category: 'CRO' },
      { name: 'Lifecycle Marketing (HubSpot/Klaviyo)', level: 'Intermediate', importance: 'High', category: 'Automation' },
      { name: 'Basic SQL & Spreadsheets Modeling', level: 'Intermediate', importance: 'Medium', category: 'Data' }
    ],
    softSkills: ['Creative Hypothesis Generation', 'Data-Driven Mindset', 'Agile Experimentation'],
    growthPath: ['Growth Specialist', 'Growth Marketing Manager', 'Head of Growth', 'Chief Marketing Officer'],
    relatedCareers: ['Product Manager', 'Data Analyst', 'UI/UX Designer'],
    phases: [
      { phase: 1, title: 'Phase 1: Analytics & Tracking Foundations', duration: '4 Weeks', description: 'GA4 event setup, Google Tag Manager, UTM taxonomy, attribution basics.', skills: ['GA4', 'GTM Tracking', 'UTM Architecture'] },
      { phase: 2, title: 'Phase 2: Paid Acquisition Channels', duration: '5 Weeks', description: 'Google Search ads, Meta Ads Manager, LinkedIn B2B campaigns, ROAS optimization.', skills: ['Google Ads', 'Meta Ad Manager', 'B2B LinkedIn Ads'] },
      { phase: 3, title: 'Phase 3: Technical SEO & Inbound Engine', duration: '5 Weeks', description: 'Keyword clustering with Ahrefs, programmatic landing pages, backlink strategy.', skills: ['Technical SEO', 'Content Strategy', 'Semrush / Ahrefs'] },
      { phase: 4, title: 'Phase 4: CRO & Lifecycle Marketing', duration: '4 Weeks', description: 'Landing page teardowns, Hotjar heatmaps, automated email onboarding sequences.', skills: ['Conversion Rate Opt', 'HubSpot/Customer.io', 'A/B Testing'] },
      { phase: 5, title: 'Phase 5: Growth Model & Pitch Deck', duration: '4 Weeks', description: 'Build an integrated SaaS acquisition model and execute live case study.', skills: ['Growth Modeling', 'Campaign Portfolio'] }
    ]
  },
  // Finance
  {
    id: 'fintech-quantitative-analyst',
    name: 'Fintech Quantitative Analyst',
    domain: 'Finance',
    domainId: 'finance',
    slug: 'fintech-quantitative-analyst',
    tagline: 'Model financial risk, develop algorithmic trading strategies, and automate fintech operations.',
    overview: 'Quantitative Analysts in fintech apply mathematical models, computational statistics, and financial engineering to price assets, manage portfolio risk, and build automated investment algorithms.',
    salary: {
      entry: '$90,000 - $125,000',
      mid: '$135,000 - $185,000',
      senior: '$190,000 - $280,000',
      median: '$148,000 / yr',
      growth: '+19%'
    },
    experienceLevels: [
      { level: 'Entry Level', salary: '$90k - $125k', expectation: 'Python for finance, linear regression, Black-Scholes model basics, SQL database queries.' },
      { level: 'Mid Level', salary: '$135k - $185k', expectation: 'Monte Carlo simulations, algorithmic backtesting frameworks, fixed income & derivatives pricing.' },
      { level: 'Senior Level', salary: '$190k - $280k', expectation: 'High-frequency trading architectures, portfolio risk optimization, regulatory compliance (Basel III).' }
    ],
    responsibilities: [
      'Develop mathematical models for asset pricing and portfolio optimization',
      'Backtest algorithmic trading strategies against historical market data',
      'Analyze credit risk and fraud detection pipelines in fintech products',
      'Write clean, high-performance Python and C++ simulation engines'
    ],
    technicalSkills: [
      { name: 'Python (NumPy, SciPy, QuantLib)', level: 'Advanced', importance: 'Critical', category: 'Finance Tech' },
      { name: 'Financial Mathematics & Calculus', level: 'Advanced', importance: 'Critical', category: 'Math' },
      { name: 'SQL & Time-Series DBs (InfluxDB)', level: 'Intermediate', importance: 'High', category: 'Data' },
      { name: 'Risk Modeling (VaR, Monte Carlo)', level: 'Advanced', importance: 'Critical', category: 'Finance' },
      { name: 'Machine Learning for Finance', level: 'Intermediate', importance: 'High', category: 'ML' }
    ],
    softSkills: ['Extreme Attention to Detail', 'Risk Awareness', 'Clear Analytical Reasoning'],
    growthPath: ['Junior Quant', 'Quantitative Analyst', 'Senior Portfolio Strategist', 'Chief Risk Officer'],
    relatedCareers: ['Data Scientist', 'Machine Learning Engineer', 'Software Developer'],
    phases: [
      { phase: 1, title: 'Phase 1: Financial Instruments & Python Core', duration: '5 Weeks', description: 'Equities, bonds, options, time-series data analysis with Python & Pandas.', skills: ['Financial Markets', 'Time-Series Analysis', 'Python for Finance'] },
      { phase: 2, title: 'Phase 2: Stochastic Calculus & Risk Modeling', duration: '6 Weeks', description: 'Brownian motion, Black-Scholes pricing, Value at Risk (VaR), Monte Carlo.', skills: ['Monte Carlo Simulation', 'Derivatives Pricing', 'VaR Calculations'] },
      { phase: 3, title: 'Phase 3: Algorithmic Backtesting', duration: '5 Weeks', description: 'Backtesting with Backtrader, slippage models, Sharpe ratio optimization.', skills: ['Backtrader / Zipline', 'Sharpe & Sortino Metrics', 'Execution Algorithms'] },
      { phase: 4, title: 'Phase 4: Fintech ML & Fraud Systems', duration: '4 Weeks', description: 'Credit scoring models, transaction fraud detection with anomaly detection.', skills: ['Fraud Anomaly Detection', 'Credit Risk Scoring'] },
      { phase: 5, title: 'Phase 5: Automated Trading & Portfolio Engine', duration: '4 Weeks', description: 'Build an automated algorithmic paper-trading bot connected to market APIs.', skills: ['Live Market API Bot', 'Risk Dashboard'] }
    ]
  },
  // Healthcare
  {
    id: 'health-informatics-specialist',
    name: 'Health Informatics Specialist',
    domain: 'Healthcare',
    domainId: 'healthcare',
    slug: 'health-informatics-specialist',
    tagline: 'Optimize electronic health record (EHR) pipelines, patient data analytics, and clinical workflows.',
    overview: 'Health Informatics Specialists bridge clinical healthcare with data science. They organize medical records (EHR/EMR), implement HL7/FHIR interoperability standards, and ensure HIPAA data governance.',
    salary: {
      entry: '$68,000 - $90,000',
      mid: '$95,000 - $130,000',
      senior: '$135,000 - $175,000',
      median: '$108,000 / yr',
      growth: '+28%'
    },
    experienceLevels: [
      { level: 'Entry Level', salary: '$68k - $90k', expectation: 'EHR systems (Epic/Cerner), SQL queries, medical terminology, HIPAA compliance basics.' },
      { level: 'Mid Level', salary: '$95k - $130k', expectation: 'HL7/FHIR API integration, clinical data pipelines, healthcare BI dashboards, workflow optimization.' },
      { level: 'Senior Level', salary: '$135k - $175k', expectation: 'Enterprise health system architecture, population health predictive modeling, clinical governance.' }
    ],
    responsibilities: [
      'Design and manage clinical health data architectures (FHIR, HL7, DICOM)',
      'Analyze patient outcomes and hospital operational metrics with SQL/PowerBI',
      'Enforce HIPAA, HITRUST, and clinical cybersecurity regulations',
      'Collaborate with physicians and hospital admins to streamline clinical workflows'
    ],
    technicalSkills: [
      { name: 'HL7 & FHIR Standards', level: 'Advanced', importance: 'Critical', category: 'Standards' },
      { name: 'SQL & Healthcare Data Warehouses', level: 'Advanced', importance: 'Critical', category: 'Data' },
      { name: 'EHR Platforms (Epic, Cerner)', level: 'Intermediate', importance: 'High', category: 'EHR' },
      { name: 'HIPAA & Healthcare Data Privacy', level: 'Advanced', importance: 'Critical', category: 'Compliance' },
      { name: 'Python for Biostatistics', level: 'Intermediate', importance: 'High', category: 'Analytics' }
    ],
    softSkills: ['Clinical Sensitivity', 'Cross-Disciplinary Empathy', 'Clear Regulatory Compliance'],
    growthPath: ['Informatics Analyst', 'Senior Health Informatics Specialist', 'Director of Clinical Systems', 'Chief Health Information Officer'],
    relatedCareers: ['Data Analyst', 'Cybersecurity Analyst', 'Product Manager'],
    phases: [
      { phase: 1, title: 'Phase 1: Healthcare Systems & Medical Terminology', duration: '4 Weeks', description: 'Clinical terminology, hospital workflows, EHR basics (Epic/Cerner), HIPAA rules.', skills: ['Medical Terminology', 'EHR Architecture', 'HIPAA Regulations'] },
      { phase: 2, title: 'Phase 2: Health Interoperability (HL7 & FHIR)', duration: '6 Weeks', description: 'FHIR JSON resources, HL7 messaging, healthcare API integration.', skills: ['FHIR REST API', 'HL7 v2/v3', 'Healthcare Data Standards'] },
      { phase: 3, title: 'Phase 3: Clinical Data Analytics & SQL', duration: '5 Weeks', description: 'Patient admission rates, length of stay analysis, PowerBI hospital dashboards.', skills: ['Healthcare SQL', 'PowerBI / Tableau', 'Clinical Metrics'] },
      { phase: 4, title: 'Phase 4: Predictive Health & Biostatistics', duration: '5 Weeks', description: 'Python survival analysis, readmission risk prediction models.', skills: ['Python Biostats', 'Readmission Modeling', 'Data Governance'] },
      { phase: 5, title: 'Phase 5: Interoperable EHR Pipeline Project', duration: '4 Weeks', description: 'Build a FHIR-compliant patient analytics dashboard with mock EHR data.', skills: ['FHIR App Deployment', 'Compliance Audit'] }
    ]
  },
  // Engineering
  {
    id: 'robotics-automation-engineer',
    name: 'Robotics & Automation Engineer',
    domain: 'Engineering',
    domainId: 'engineering',
    slug: 'robotics-automation-engineer',
    tagline: 'Develop autonomous robotic systems, computer vision, and industrial automation pipelines.',
    overview: 'Robotics Engineers design, program, and deploy physical autonomous systems. They combine embedded systems (C/C++), Robot Operating System (ROS 2), computer vision, and kinematics control algorithms.',
    salary: {
      entry: '$80,000 - $105,000',
      mid: '$115,000 - $155,000',
      senior: '$160,000 - $220,000',
      median: '$126,000 / yr',
      growth: '+21%'
    },
    experienceLevels: [
      { level: 'Entry Level', salary: '$80k - $105k', expectation: 'C++, Python, basic ROS/ROS 2, microcontroller programming (Arduino/STM32), kinematics.' },
      { level: 'Mid Level', salary: '$115k - $155k', expectation: 'ROS 2 navigation stack (Nav2), SLAM algorithms, OpenCV vision pipelines, motor control.' },
      { level: 'Senior Level', salary: '$160k - $220k', expectation: 'Autonomous mobile robot (AMR) fleet coordination, real-time Linux RTOS, safety certification.' }
    ],
    responsibilities: [
      'Program robot behavior and motion planning using C++ and ROS 2',
      'Implement Simultaneous Localization and Mapping (SLAM) with LiDAR and cameras',
      'Train computer vision models (YOLO, OpenCV) for robotic object manipulation',
      'Perform sensor fusion using Extended Kalman Filters (EKF)'
    ],
    technicalSkills: [
      { name: 'C++ & Python for Robotics', level: 'Advanced', importance: 'Critical', category: 'Languages' },
      { name: 'ROS 2 (Robot Operating System)', level: 'Advanced', importance: 'Critical', category: 'Frameworks' },
      { name: 'Computer Vision & OpenCV', level: 'Intermediate', importance: 'High', category: 'Vision' },
      { name: 'Kinematics & Motion Planning', level: 'Advanced', importance: 'Critical', category: 'Math' },
      { name: 'LiDAR, SLAM & Sensor Fusion', level: 'Intermediate', importance: 'High', category: 'Perception' },
      { name: 'Embedded Linux & RTOS', level: 'Intermediate', importance: 'Medium', category: 'Systems' }
    ],
    softSkills: ['Physical Hardware Debugging', 'Safety Focus', 'Multidisciplinary Collaboration'],
    growthPath: ['Junior Robotics Engineer', 'Robotics Systems Engineer', 'Lead Autonomy Engineer', 'VP of Robotics'],
    relatedCareers: ['Software Developer', 'Machine Learning Engineer', 'Cloud Engineer'],
    phases: [
      { phase: 1, title: 'Phase 1: Modern C++ & Linux for Robotics', duration: '5 Weeks', description: 'C++17, pointers, multithreading, Linux OS concepts, CMake build system.', skills: ['C++17/20', 'Linux CLI', 'CMake & Git'] },
      { phase: 2, title: 'Phase 2: ROS 2 Core & Simulation', duration: '6 Weeks', description: 'ROS 2 nodes, topics, services, actions, Gazebo & URDF robot modeling.', skills: ['ROS 2 Humble', 'Gazebo Sim', 'URDF Modeling'] },
      { phase: 3, title: 'Phase 3: Perception, Vision & OpenCV', duration: '5 Weeks', description: 'Camera calibration, point clouds (PCL), YOLO object detection, LiDAR integration.', skills: ['OpenCV', 'Point Cloud Library', 'YOLO Object Detection'] },
      { phase: 4, title: 'Phase 4: SLAM & Autonomous Navigation', duration: '5 Weeks', description: 'Cartographer SLAM, Nav2 costmaps, path planning algorithms (A*, DWA).', skills: ['SLAM Algorithms', 'Nav2 Stack', 'Sensor Fusion (EKF)'] },
      { phase: 5, title: 'Phase 5: Autonomous Mobile Robot Project', duration: '4 Weeks', description: 'Simulate and deploy a warehouse mobile robot that navigates obstacles autonomously.', skills: ['AMR Robot Deployment', 'Simulation Showcase'] }
    ]
  },
  // Education
  {
    id: 'edtech-curriculum-architect',
    name: 'EdTech Curriculum Architect',
    domain: 'Education',
    domainId: 'education',
    slug: 'edtech-curriculum-architect',
    tagline: 'Design engaging, scalable, and personalized digital learning experiences and platforms.',
    overview: 'EdTech Curriculum Architects combine modern instructional design theory with interactive digital learning platforms, gamification mechanics, and learning analytics to boost learner outcomes.',
    salary: {
      entry: '$65,000 - $85,000',
      mid: '$90,000 - $125,000',
      senior: '$130,000 - $165,000',
      median: '$102,000 / yr',
      growth: '+14%'
    },
    experienceLevels: [
      { level: 'Entry Level', salary: '$65k - $85k', expectation: 'Instructional design (ADDIE), LMS administration (Canvas/Moodle), curriculum authoring.' },
      { level: 'Mid Level', salary: '$90k - $125k', expectation: 'SCORM/xAPI integration, interactive multimedia (Storyline/Articulate), assessment psychometrics.' },
      { level: 'Senior Level', salary: '$130k - $165k', expectation: 'AI-driven personalized learning paths, enterprise learning analytics, curriculum strategy.' }
    ],
    responsibilities: [
      'Architect learner-centric online curriculums using backwards design & Bloom taxonomy',
      'Create interactive e-learning modules with multimedia and gamification',
      'Analyze learner engagement metrics and quiz psychometrics to iterate content',
      'Integrate LMS platforms with modern xAPI / LTI 1.3 standards'
    ],
    technicalSkills: [
      { name: 'Instructional Design (ADDIE, SAM)', level: 'Advanced', importance: 'Critical', category: 'Pedagogy' },
      { name: 'LMS & LTI Standards (Canvas, Moodle, SCORM)', level: 'Advanced', importance: 'Critical', category: 'EdTech' },
      { name: 'Interactive Authoring (Articulate 360)', level: 'Intermediate', importance: 'High', category: 'Authoring' },
      { name: 'Learning Analytics & Assessment Design', level: 'Intermediate', importance: 'High', category: 'Analytics' },
      { name: 'AI in Education & Adaptive Learning', level: 'Intermediate', importance: 'Medium', category: 'AI' }
    ],
    softSkills: ['Pedagogical Empathy', 'Clear Instructional Writing', 'User Motivation Psychology'],
    growthPath: ['Instructional Designer', 'Curriculum Architect', 'Director of Learning Experience', 'Chief Learning Officer'],
    relatedCareers: ['UI/UX Designer', 'Product Manager', 'Growth Marketing Lead'],
    phases: [
      { phase: 1, title: 'Phase 1: Instructional Design Principles', duration: '4 Weeks', description: 'Bloom taxonomy, backwards design framework, cognitive load theory.', skills: ['Bloom Taxonomy', 'ADDIE Framework', 'Learning Objectives'] },
      { phase: 2, title: 'Phase 2: Authoring Tools & Multimedia', duration: '5 Weeks', description: 'Articulate Storyline 360, interactive video quizzes, gamification badges.', skills: ['Articulate 360', 'Gamification Mechanics', 'Microlearning'] },
      { phase: 3, title: 'Phase 3: LMS Architecture & xAPI Standards', duration: '5 Weeks', description: 'SCORM packaging, xAPI Tin Can tracking, Canvas/Moodle course deployment.', skills: ['SCORM / xAPI', 'LMS Management', 'LTI Integrations'] },
      { phase: 4, title: 'Phase 4: Learning Analytics & Adaptive AI', duration: '4 Weeks', description: 'Formative assessment analytics, retention dropout prediction, AI tutors.', skills: ['Learning Analytics', 'Adaptive Learning Paths'] },
      { phase: 5, title: 'Phase 5: Full Course Architecture Portfolio', duration: '4 Weeks', description: 'Build and launch a 6-module interactive certification course with analytics.', skills: ['Course Showcase', 'Portfolio Presentation'] }
    ]
  }
];

export const getCareerById = (idOrSlug) => {
  if (!idOrSlug) return CAREERS[0];
  const normalized = idOrSlug.toLowerCase().replace(/%20/g, '-').replace(/\s+/g, '-');
  return CAREERS.find(c => c.slug === normalized || c.id === normalized || c.name.toLowerCase() === idOrSlug.toLowerCase()) || CAREERS[0];
};

export const getCareersByDomain = (domainName) => {
  if (!domainName || domainName === 'All') return CAREERS;
  return CAREERS.filter(c => c.domain.toLowerCase() === domainName.toLowerCase() || c.domainId === domainName.toLowerCase());
};
