export type Project = {
  title: string;
  subtitle: string;
  description: string;
  stats: string[];
  techStack: string[];
  images: string[];
  liveUrl: string;
  codeUrl: string;
  sourceNotice: string;
  architecture: string[];
  featured?: boolean;
};

export const flagshipProject: Project = {
  title: 'Signal School',
  subtitle: 'Beginner trading education · Stategy',
  description:
    'A calm education platform for people with zero trading knowledge. Students learn the language, risk rules, and psychology, paper trade with pretend money, and only review real capital after a strict readiness check. The product does not place real orders or store exchange keys.',
  stats: ['56 short lessons', '3 paper strategies', '200+ Q&A pairs', 'Paper mode only'],
  techStack: ['Next.js', 'TypeScript', 'Tailwind', 'better-auth', 'MongoDB', 'Drizzle', 'Postgres'],
  images: ['/images/signal-school.png', '/images/signal-school-learn.png', '/images/signal-school-risk.png'],
  liveUrl: 'https://stategy-iota.vercel.app/',
  codeUrl: 'https://github.com/sohaibiqbal3429/stategy',
  sourceNotice: '',
  architecture: ['Lesson curriculum', 'Risk center', 'Paper journal', 'Auth + progress'],
  featured: true,
};

export const projects: Project[] = [
  flagshipProject,
  {
    title: 'ChatterLab CRM',
    subtitle: 'Customer Relationship Management',
    description:
      'High-performance CRM platform with dashboard, client management, appointments, billing, and analytics. Features smart appointment scheduling, real-time analytics, integrated billing, and third-party integrations.',
    stats: ['Modern UI/UX', 'Real-time Analytics', 'Integrated Billing'],
    techStack: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Charts'],
    images: ['/images/CRM.png', '/images/CRM-dashboard.png', '/images/CRM-login.png'],
    liveUrl: '',
    codeUrl: '',
    sourceNotice: 'The source code is a private company asset and is not publicly available.',
    architecture: ['Dashboard UI', 'Next.js app', 'Node APIs', 'MongoDB'],
  },
  {
    title: 'ReelFlix',
    subtitle: 'Mobile App + Admin CMS',
    description:
      'Full React Native mobile application for short-form video content (Reels) with a professional Admin Panel (CMS). Features user app with featured/trending content, video catalog, and a powerful admin dashboard for content management.',
    stats: ['53,000+ Views', '180,000 Watch Minutes', 'High Engagement'],
    techStack: ['React Native', 'Node.js', 'MongoDB', 'Admin Dashboard'],
    images: ['/images/reelflix.png', '/images/reelflix-mobile-app.png', '/images/reelflix-admin-panel.png'],
    liveUrl: '',
    codeUrl: 'https://github.com/sohaibiqbal3429/Reelflix',
    sourceNotice: '',
    architecture: ['React Native', 'Admin CMS', 'Node APIs', 'MongoDB'],
  },
  {
    title: 'GripAid',
    subtitle: 'Roadside Assistance Website',
    description:
      'Professional website for a mobile roadside assistance company. Clean, modern design focused on trust and urgency with clear service information and easy contact options.',
    stats: ['Professional Design', 'Trust-Focused', 'Quick Contact'],
    techStack: ['React', 'Tailwind CSS', 'Responsive Design'],
    images: ['/images/Roadside-project.png', '/images/Roadside-screenshot.png'],
    liveUrl: 'https://grip-aid.vercel.app/',
    codeUrl: 'https://github.com/sohaibiqbal3429/Grip-Aid',
    sourceNotice: '',
    architecture: ['Marketing site', 'Service flows', 'Contact', 'Responsive UI'],
  },
  {
    title: 'Chatters Health Solutions',
    subtitle: 'Medicare Assistance Platform',
    description:
      'Medicare assistance platform with lead generation system integrated with Jornaya API for original LeadIDs. Includes a clean website and mobile-friendly contact form for connecting users with licensed agents.',
    stats: ['Jornaya Integration', 'Lead Generation', 'Mobile-Friendly'],
    techStack: ['React', 'Node.js', 'Jornaya API', 'Responsive Design'],
    images: ['/images/Jornaya.png', '/images/Jornaya-dashboard.png', '/images/Jornaya-lead-form.png'],
    liveUrl: 'https://www.chattershealthsolutions.com/',
    codeUrl: '',
    sourceNotice: 'The source code is a private company asset and is not publicly available.',
    architecture: ['Lead form', 'Jornaya API', 'Node services', 'Agent handoff'],
  },
  {
    title: 'Lend-Home / LENDLY',
    subtitle: 'Mortgage Calculator Platform',
    description:
      'Full-stack mortgage platform with interactive calculator, residential and commercial finance options. Features live calculation results including loan amount, monthly payment, total interest, and more.',
    stats: ['Interactive Calculator', 'Live Results', 'Dual Finance Options'],
    techStack: ['React', 'Node.js', 'Express', 'MongoDB'],
    images: ['/images/Mogage-project.png', '/images/Lendly-screenshot.png'],
    liveUrl: 'https://lend-home-zpe7.vercel.app/',
    codeUrl: 'https://github.com/sohaibiqbal3429/LEND-HOME',
    sourceNotice: '',
    architecture: ['Calculator UI', 'Express API', 'Finance rules', 'MongoDB'],
  },
];
