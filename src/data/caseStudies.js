export const caseStudies = [
  {
    id: 'edutechno',
    filter: 'SaaS & ERP',
    badge: 'Flagship In-House SaaS',
    title: 'EduTechno — AI-Powered Cloud School OS & ERP',
    client: 'Austrix Innovations (Own Product)',
    region: 'India & Global Ready',
    logo: '/logos/edutechno.png',
    url: 'https://www.edutechno.in/',
    displayUrl: 'edutechno.in',
    summary:
      'A multi-tenant, white-labeled School Operating System replacing fragmented spreadsheets and legacy desktop tools with one cloud platform connecting directors, teachers, parents, and students.',
    problem:
      'Schools juggle separate tools for admissions, fee tracking, attendance, exams, staff payroll, and bus transport — causing delayed fee follow-ups, manual errors, and zero real-time visibility for school directors.',
    architecture:
      'Designed as a modular, role-based cloud SaaS supporting custom school domains, automated fee ledgers, one-tap mobile attendance synced with instant parent alerts, and an AI analytics layer (EVA AI) for operational insights.',
    modules: [
      'Admissions, Student Directory & CBSE-Compliant Forms',
      'Fee Collection, Digital Receipts & Defaulter Ledger',
      'One-Tap Web & Mobile Attendance with Parent Alerts',
      'Exam Scheduling, Timetables & Auto Report Cards',
      'Staff HR, Payroll & Transport Route Management',
      'White-Label Branding, Custom Domains & Role Portals',
    ],
    deliverables: [
      'Director OS Web Command Center',
      'Teacher & Staff Workflows',
      'Parent & Student Mobile Experience',
      'Multi-Tenant Cloud Infrastructure & Backups',
    ],
    stack: ['React', 'Node.js', 'Python (AI)', 'PostgreSQL', 'Docker', 'Caddy', 'Mobile App'],
    projectType: 'SaaS / MVP Build',
  },
  {
    id: 'karnadigit',
    filter: 'HRMS & Payroll',
    badge: 'Client Case Study',
    title: 'Karna Digit IT Services — 3-Portal Corporate Site, HRMS & Payroll Suite',
    client: 'Karna Digit IT Services (Owner: Ranjeet Singh)',
    region: 'Chhattisgarh, India',
    logo: '/logos/karnadigit.png',
    url: 'https://karnadigititservices.in',
    displayUrl: 'karnadigititservices.in',
    summary:
      'Unified corporate website, Admin HR & Payroll engine, and phone-first Employee Self-Service Portal — strictly separated by role with automated Indian statutory payroll rules.',
    problem:
      'Managing daily attendance, leave balances, salary revisions, statutory PF/EPS/TDS calculations, PDF payslips, and HR letters manually in spreadsheets slowed monthly closing and created compliance risk.',
    architecture:
      'Built three tightly integrated portals in one application with httpOnly session cookies, rate-limited authentication, a single-source-of-truth attendance resolver (Admin Mark > Holiday/WO > Leave > Check-In > Auto-Absent), and immutable finalized payroll snapshots.',
    modules: [
      'Public Corporate Website with SEO, Maps & Enquiry Sync',
      '10-Tab Admin Settings (Company, Attendance, Leaves, PF, TDS, Numbering)',
      'Employee Directory with Masked PAN/UAN/Bank & Portal Access Controls',
      'Daily, Monthly Matrix & Exception-Based Attendance Views',
      'Monthly Payroll with 50% Wage Rule, PF/EPS & New-Regime TDS Engine',
      'Atomic HR Letters (Offer, CTC, Service Certificate) & A4 PDF Payslips',
    ],
    deliverables: [
      'Public Website + Spam-Protected Enquiry Desk',
      'Admin HR, Payroll & Excel Bank Advice Exports',
      'Phone-First Installable Employee Self-Service Portal',
      'End-to-End Role Security & Audit-Safe Finalization',
    ],
    stack: ['React', 'Node.js', 'Express', 'REST APIs', 'PDF Engine', 'Excel Export', 'Role Auth'],
    quote: {
      text: 'Austrix Innovations built our complete website along with our HRMS, attendance, leave, payroll, PDF payslips, and employee portal. Everything is reliable, delivered on time, and backed by solid technical support.',
      author: 'Ranjeet Singh',
      role: 'Owner, Karna Digit IT Services',
    },
    projectType: 'Custom HRMS / ERP',
  },
  {
    id: 'sunsysolar',
    filter: 'CRM & Mobile',
    badge: 'Client Case Study',
    title: 'Sunsy Solar — Digital Platform, Field Sales CRM & Mobile App',
    client: 'Sunsy Solar (Owner: Vinit Waghmare)',
    region: 'India',
    logo: '/logos/sunsysolar.jpg',
    url: 'https://www.sunsysolar.com/',
    displayUrl: 'sunsysolar.com',
    summary:
      'End-to-end digital presence paired with a tailored Field Sales Automation CRM and mobile app so on-ground sales teams capture leads, track follow-ups, and sync updates smoothly from the field.',
    problem:
      'On-ground solar sales teams rely heavily on phone calls and scattered notes, leading to missed follow-ups, delayed status visibility for owners, and slow lead-to-site-visit coordination.',
    architecture:
      'Paired a fast, conversion-oriented public website with a centralized custom CRM backend and dedicated mobile app for field executives — keeping management dashboards and daily ground activity synchronized.',
    modules: [
      'Responsive Customer-Facing Website & Lead Capture',
      'Centralized Lead & Pipeline Tracking Dashboard',
      'Field Sales Executive Mobile App Workflow',
      'Follow-Up Reminders & Daily Activity Logging',
      'Role-Based Team Visibility & Admin Reporting',
      'Ongoing Technical Support & Feature Updates',
    ],
    deliverables: [
      'Public Web Platform',
      'Custom Field Sales Automation CRM',
      'Dedicated Sales Team Mobile App',
      'Post-Launch Support & Maintenance',
    ],
    stack: ['React', 'Mobile App', 'Node.js', 'REST APIs', 'Cloud Hosting', 'UI/UX Design'],
    quote: {
      text: 'Austrix Innovations delivers great work—always on time and backed by 100% support. The field sales automation CRM and mobile app they built for our sales team are running smoothly, and our entire team is very happy with the work.',
      author: 'Vinit Waghmare',
      role: 'Owner, Sunsy Solar',
    },
    projectType: 'Custom CRM & Automation',
  },
];

export const engagementModels = [
  {
    code: '01',
    title: 'Fixed-Scope Build',
    bestFor: 'Defined websites, CRMs, HRMS & custom modules',
    billing: 'Milestone-based (USD / INR)',
    desc: 'Clear specification, fixed timeline, and stage-wise approvals — you pay as working milestones are delivered and verified.',
    points: [
      'Written scope, architecture & timeline upfront',
      'Weekly live staging demos & progress notes',
      '30-day post-launch bug-fix warranty included',
    ],
  },
  {
    code: '02',
    title: 'MVP & SaaS Launch Sprint',
    bestFor: 'Founders & startups validating a product fast',
    billing: 'Sprint-based (USD / INR)',
    desc: 'From wireframes to a live, cloud-deployed SaaS MVP with auth, dashboards, billing readiness, and clean scalable code.',
    points: [
      'Product planning + UI/UX + full-stack engineering',
      'Clean Git ownership in your repository from Day 1',
      'Built to scale into v2 without rewrites',
    ],
  },
  {
    code: '03',
    title: 'Dedicated Engineering Pod',
    bestFor: 'Agencies, US/UK teams & ongoing products',
    billing: 'Monthly retainer (USD / INR)',
    desc: 'Plug in experienced React, Node.js, Java, Python, mobile, or DevOps engineers under NDA — direct Slack/WhatsApp/email collaboration.',
    points: [
      'White-label delivery option for partner agencies',
      'Daily overlap hours with US EST, UK GMT & UAE GST',
      'Scale engineers up or down as your roadmap shifts',
    ],
  },
];

export const trustCommitments = [
  {
    title: 'NDA & 100% IP Ownership',
    desc: 'Mutual NDA before discovery if requested. All source code, cloud configs, and intellectual property transfer completely to you.',
  },
  {
    title: 'Milestone-Based Payments',
    desc: 'No risky 100% upfront fees. Pay cleanly per verified milestone via Bank Wire, Wise, Payoneer, or UPI/NEFT.',
  },
  {
    title: 'Direct Engineer Access',
    desc: 'No layers of middlemen. Speak directly with our CTO, Product Manager, and assigned engineers every week.',
  },
  {
    title: '30-Day Launch Warranty',
    desc: 'Every production launch includes post-release stabilization, monitoring support, and optional ongoing maintenance.',
  },
];

export const estimatorProjectTypes = [
  { id: 'web', label: 'Business / Web App', usd: [2500, 6500], inr: [60000, 180000], weeks: [3, 6] },
  { id: 'saas', label: 'SaaS / MVP Build', usd: [5500, 14000], inr: [180000, 480000], weeks: [6, 12] },
  { id: 'hrms', label: 'Custom HRMS / ERP', usd: [5000, 12500], inr: [160000, 450000], weeks: [6, 11] },
  { id: 'crm', label: 'CRM & Automation', usd: [4000, 10000], inr: [120000, 350000], weeks: [5, 10] },
  { id: 'mobile', label: 'Mobile App (iOS & Android)', usd: [4500, 12000], inr: [140000, 400000], weeks: [6, 12] },
  { id: 'pod', label: 'Dedicated Dev Pod (Monthly)', usd: [2200, 5000], inr: [100000, 250000], weeks: [4, 4], isMonthly: true },
];

export const estimatorModules = [
  { id: 'auth', label: 'Auth, Roles & Permissions', usd: [500, 1100], inr: [18000, 40000], weeks: 1 },
  { id: 'admin', label: 'Admin Dashboard & Reports', usd: [900, 2200], inr: [30000, 75000], weeks: 1.5 },
  { id: 'mobile_addon', label: 'Companion Mobile App', usd: [2500, 5500], inr: [90000, 220000], weeks: 3 },
  { id: 'payments', label: 'Payments / Billing / Invoices', usd: [700, 1800], inr: [25000, 65000], weeks: 1 },
  { id: 'ai', label: 'AI / Workflow Automation', usd: [1200, 3200], inr: [45000, 120000], weeks: 2 },
  { id: 'api', label: 'Third-Party API Integrations', usd: [600, 1600], inr: [20000, 55000], weeks: 1 },
  { id: 'devops', label: 'Cloud, Docker & CI/CD Setup', usd: [600, 1500], inr: [20000, 50000], weeks: 1 },
  { id: 'security', label: 'Security Audit & Hardening', usd: [700, 1700], inr: [25000, 60000], weeks: 1 },
];
