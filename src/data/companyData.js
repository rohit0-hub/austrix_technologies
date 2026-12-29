export const clients = [
  {
    name: 'Sunsy Solar',
    url: 'https://www.sunsysolar.com/',
    displayUrl: 'sunsysolar.com',
    logo: '/logos/sunsysolar.jpg',
    category: 'Solar Energy Solutions',
    owner: 'Vinit Waghmare',
    workDone: 'Website, Field Sales Automation CRM & Mobile App',
    description:
      'Built a complete digital presence along with a custom Field Sales Automation CRM and dedicated mobile app for their on-ground sales team.',
    featured: true,
  },
  {
    name: 'Karna Digit IT Services',
    url: 'https://karnadigititservices.in',
    displayUrl: 'karnadigititservices.in',
    logo: '/logos/karnadigit.png',
    category: 'HRMS, Payroll & Web',
    owner: 'Ranjeet Singh',
    workDone: 'Corporate Website, HRMS, Attendance, Payroll, Leave, PDF Payslips & Employee Portal',
    description:
      'Built a unified 3-portal platform combining their corporate website, Admin HR & Payroll suite (attendance, leave, PF/TDS, salary revisions, PDF payslips & HR letters), and mobile-first Employee Self-Service Portal.',
  },
  {
    name: 'Digital 14U',
    url: 'https://digital14u.com/',
    displayUrl: 'digital14u.com',
    logo: '/logos/digital14u.svg',
    category: 'Digital Media Platform',
    owner: 'Hitesh',
    workDone: 'Web Engineering & Ongoing Support',
    description:
      'Delivered a fast, modern digital media platform with clean architecture, smooth performance, and dedicated post-launch support.',
  },
];

export const testimonials = [
  {
    quote:
      'Austrix Innovations delivers great work—always on time and backed by 100% support. The field sales automation CRM and mobile app they built for our sales team are running smoothly, and our entire team is very happy with the work.',
    author: 'Vinit Waghmare',
    role: 'Owner, Sunsy Solar',
    website: 'https://www.sunsysolar.com/',
    displayUrl: 'sunsysolar.com',
    highlight: 'CRM & Mobile App',
  },
  {
    quote:
      'Austrix Innovations built our complete website along with our HRMS, attendance, leave, payroll, PDF payslips, and employee portal. Everything is reliable, delivered on time, and backed by solid technical support.',
    author: 'Ranjeet Singh',
    role: 'Owner, Karna Digit IT Services',
    website: 'https://karnadigititservices.in',
    displayUrl: 'karnadigititservices.in',
    highlight: 'HRMS, Payroll & Web',
  },
  {
    quote:
      'Austrix Innovations brings professionalism, clean execution, and consistent support to every deliverable. They built a platform that matches our vision and continues to support us whenever we need updates.',
    author: 'Hitesh',
    role: 'Owner, Digital 14U',
    website: 'https://digital14u.com/',
    displayUrl: 'digital14u.com',
    highlight: 'Digital Platform',
  },
];

export const bfsiPartners = [
  { name: 'Manipal Academy of BFSI', logo: '/logos/partners/manipal.png', dark: true },
  { name: 'ITM Skills Academy', logo: '/logos/partners/itm.png', dark: false },
  { name: 'NIIT', logo: '/logos/partners/niit.png', dark: false },
  { name: 'Adda247 Skills', logo: '/logos/partners/adda247.svg', dark: false },
];

export const saasProduct = {
  badge: 'Our Flagship SaaS Product',
  name: 'EduTechno',
  tagline: 'AI-Powered Cloud School OS & ERP Platform',
  url: 'https://www.edutechno.in/',
  displayUrl: 'edutechno.in',
  logo: '/logos/edutechno.png',
  description:
    'Built in-house by Austrix Innovations, EduTechno is a cloud-based, white-labeled School Operating System that automates daily operations for schools and academies — connecting directors, teachers, parents, and students in one unified platform.',
  highlights: [
    'Admissions, Student Directory & CBSE-Compliant Forms',
    'Fee Collection, Digital Receipts & Defaulter Ledger',
    'One-Tap Attendance with Instant Parent App Alerts',
    'White-Label Branding, Custom Domains & Role Portals',
  ],
  modules: [
    { title: 'Admin & Director OS', sub: 'Real-time school command center' },
    { title: 'Fee & Ledger Engine', sub: 'Receipts, slabs & tracking' },
    { title: 'Smart Attendance', sub: 'One-tap web & mobile sync' },
    { title: 'Exams & Timetables', sub: 'Auto scheduling & report cards' },
    { title: 'HR, Payroll & Transport', sub: 'Staff leaves & bus routes' },
    { title: 'AI Analytics (EVA AI)', sub: 'Operational insights & trends' },
  ],
  portals: ['Director OS', 'Teacher App', 'Parent & Student App', 'Admin Desk'],
};

export const teamMembers = [
  {
    name: 'Rohit Dekate',
    role: 'Product Manager & Full-Stack Software Engineer',
    description:
      'Drives product planning and full-stack engineering, turning business requirements into scalable, on-time software releases.',
  },
  {
    name: 'Pranjali',
    role: 'HR Head',
    description:
      'Leads talent acquisition, team culture, and people operations to keep Austrix Innovations growing with the right talent.',
  },
  {
    name: 'Ankit',
    role: 'Team Lead & Mobile App Full-Stack Developer',
    description:
      'Leads engineering execution and builds high-performance mobile apps and full-stack solutions for web and field teams.',
  },
  {
    name: 'Digambar',
    role: 'Java Full-Stack Developer',
    description:
      'Builds robust Java backend services and full-stack web applications focused on reliability, performance, and clean architecture.',
  },
];

export const divisions = [
  {
    id: 'it',
    badge: 'IT Division · Parent Company',
    name: 'Austrix Innovations',
    tagline: 'Software Engineering & Digital Solutions',
    logo: '/ausatlogo.jpeg',
    isSquareLogo: true,
    description:
      'Our core IT division building all types of custom software — web & mobile apps, SaaS, ERP, HRMS, CRM, Java & Python backends, AI automation, DevOps, Kubernetes, and cybersecurity.',
    url: 'https://www.austrixinnovations.com/',
    displayUrl: 'austrixinnovations.com',
    isCurrent: true,
    highlights: [
      'Full-Stack Web, Mobile, SaaS, ERP & HRMS',
      'Java, Python, AI, Cloud, Docker & Kubernetes',
      'Cybersecurity, QA & Dedicated Post-Launch Support',
    ],
  },
  {
    id: 'bfsi',
    badge: 'BFSI Division · Our Own Venture',
    name: 'Austrix BFSI Academy',
    tagline: 'Banking, Financial Services & Insurance',
    logo: '/logos/austrixbfsi.svg',
    description:
      'Our specialized BFSI branch focused on industry-ready talent development and strong channel partnerships with leading education and recruitment organizations.',
    url: 'https://austrixbfsiacademy.in/',
    displayUrl: 'austrixbfsiacademy.in',
    isCurrent: false,
    partners: bfsiPartners,
    partnerNote:
      'Trusted with strong, positive feedback across our leading institutional & channel partners.',
  },
];
