export type CaseImage = {
  src: string;
  alt: string;
  caption: string;
};

export type CaseStudy = {
  slug: string;
  index: string;
  title: string;
  category: string;
  year?: string;
  role: string;
  summary: string;
  lede: string;
  problem: string[];
  approach: string[];
  outcome: string[];
  stack: string[];
  images: CaseImage[];
  liveUrl?: string;
  codeUrl?: string;
  sourceNotice?: string;
  featured?: boolean;
};

export const projects: CaseStudy[] = [
  {
    slug: 'signal-school',
    index: '01',
    title: 'Signal School',
    category: 'Education product',
    year: '2026',
    role: 'Product design and full-stack engineering',
    summary:
      'A visual school for trading and Pine Script that teaches process before capital.',
    lede:
      'Signal School is an education platform for people starting from zero. Students see an idea first, learn the chart, practice with pretend money, and only then study how a written strategy is tested. The product is a school, not a broker.',
    problem: [
      'Most beginner trading material starts too late. Charts, indicators, and strategy code arrive before a student understands price, risk, or the decision to skip a trade.',
      'That gap produces noise: overtrading, copied setups, and tools that look like a trading venue even when the student is not ready for one.',
      'The product also had a safety requirement. It could not place real orders, store exchange keys, or imply that study leads to profit.',
    ],
    approach: [
      'The curriculum climbs five levels and 68 short modules, beginning at a Class 1–5 reading level. Each module uses a diagram, an animated picture, a plain analogy, a short story, a checklist, and a quiz.',
      'Practice stays simulated. A paper desk, a journal that records trades and skips, risk tools, and a strategy room sit beside the lessons so process can be rehearsed without real capital.',
      'Accounts use better-auth and MongoDB. Progress can stay in the browser for guests, or persist in Postgres when a student is signed in. A lesson-aware help library answers questions in plain language without a live advisor.',
    ],
    outcome: [
      'The live product now leads with pictures and a single next step, then opens into practice, risk, and Pine Script only after the earlier language is in place.',
      'The interface keeps a hard boundary: education only, paper trade first, and zero real orders placed. Certificates record study. They do not promise results.',
      'The system is structured so a later team can extend lessons, practice tools, and progress without turning the school into a brokerage.',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'better-auth', 'MongoDB', 'Postgres'],
    images: [
      {
        src: '/images/work/signal-school-home.png',
        alt: 'Signal School homepage with the five-level learning path and a candle diagram',
        caption: 'The homepage states the sequence: see the idea, learn the chart, then write the recipe.',
      },
      {
        src: '/images/work/signal-school-learn.png',
        alt: 'Signal School learning path for Level 0 absolute beginner modules',
        caption: 'The learning path keeps one next module visible instead of a pile of tips.',
      },
      {
        src: '/images/work/signal-school-lesson.png',
        alt: 'Signal School candle lesson explaining up candles and down candles',
        caption: 'A Level 0 lesson uses a labelled picture before the story, quiz, and checklist.',
      },
      {
        src: '/images/work/signal-school-practice.png',
        alt: 'Signal School paper trading desk with pretend money buy and sell actions',
        caption: 'Paper trading uses pretend cash and a written sequence: size, buy or sell, then close.',
      },
      {
        src: '/images/work/signal-school-journal.png',
        alt: 'Signal School paper journal asking the student to write setup, size, stop, result, and feeling',
        caption: 'The journal records the decision, including the skips. The point is the pattern, not a pretty record.',
      },
      {
        src: '/images/work/signal-school-risk.png',
        alt: 'Signal School risk page showing a small planned loss slice of an account',
        caption: 'Risk tools shade only the planned slice and leave the rest of the account untouched.',
      },
      {
        src: '/images/work/signal-school-strategies.png',
        alt: 'Signal School strategy room showing measure, filter, enter, protect, and exit',
        caption: 'The strategy room treats a strategy as a written sequence, not a feeling.',
      },
    ],
    liveUrl: 'https://stategy-iota.vercel.app/',
    sourceNotice: 'The source repository is private.',
    featured: true,
  },
  {
    slug: 'chatterlab-crm',
    index: '02',
    title: 'ChatterLab CRM',
    category: 'Internal product',
    role: 'Full-stack engineering',
    summary:
      'A CRM for appointments, clients, billing, and operational reporting.',
    lede:
      'ChatterLab CRM is an internal operations product. Staff need one workspace for clients, appointments, billing, and the day’s activity, with a readable view of volume and follow-up.',
    problem: [
      'Clinic and service teams lose time when scheduling, client records, and billing live in separate surfaces.',
      'A daily operator needs the next action. A lead needs appointments, revenue, and recent activity without opening every record.',
      'The source is a private company asset, so this study covers the product structure and interface decisions that can be shown.',
    ],
    approach: [
      'The workspace is organized by a persistent sidebar: Dashboard, Clients, Leads, Appointments, Billing, and Integration.',
      'The dashboard keeps totals, appointment check-ins and follow-ups, client trend, recent activity, and quick actions on one screen.',
      'Account creation sits in front of the product and states scheduling, billing, analytics, and app connections. Operational screens stay behind sign-in.',
    ],
    outcome: [
      'Staff can move from a dashboard summary into clients, appointments, and billing without changing mental models.',
      'The home screen makes volume, follow-up, and recent actions visible, then offers the next operational step.',
      'The work remains private to the company. The public portfolio shows the interface and keeps internal source out of view.',
    ],
    stack: ['React', 'Next.js', 'Node.js', 'MongoDB'],
    images: [
      {
        src: '/images/CRM.png',
        alt: 'ChatterLab CRM shown on a laptop and desktop display',
        caption: 'Sign-up and the operations dashboard are presented as one product family.',
      },
      {
        src: '/images/CRM-dashboard.png',
        alt: 'ChatterLab CRM dashboard with appointment statistics and client trends',
        caption: 'The dashboard keeps volume, appointments, revenue, and recent activity in one view.',
      },
      {
        src: '/images/CRM-login.png',
        alt: 'ChatterLab CRM sign-up screen',
        caption: 'Account creation sits in front of the workspace and states the product capabilities.',
      },
    ],
    sourceNotice: 'The source code is a private company asset and is not publicly available.',
  },
  {
    slug: 'reelflix',
    index: '03',
    title: 'ReelFlix',
    category: 'Mobile and CMS',
    role: 'Full-stack and mobile engineering',
    summary:
      'A short-form video app paired with an admin CMS for catalog control.',
    lede:
      'ReelFlix is a React Native viewing app and an admin CMS. Viewers browse featured and trending titles. Operators upload content, mark drafts or published items, and review catalog state from a separate dashboard.',
    problem: [
      'A short-form catalog needs two products: a fast mobile surface for discovery, and an operator surface for publishing and review.',
      'Without a CMS, featured placement, drafts, and catalog metadata become manual and inconsistent.',
    ],
    approach: [
      'The mobile app uses Discover, For You, My Library, and Profile, with featured titles and category chips on the home surface.',
      'The CMS is organized around Dashboard, Content Management, Analytics, and Settings. Operators can add a title, category, video, banner, featured state, and tags.',
      'Recent content shows published and draft items in one list, so catalog control stays with the operator. Node APIs and MongoDB sit behind both surfaces.',
    ],
    outcome: [
      'Viewers get a focused mobile catalog. Operators get a single place to upload, draft, publish, and review content.',
      'The split keeps the viewing experience simple while leaving catalog control with the people who manage it.',
    ],
    stack: ['React Native', 'Node.js', 'MongoDB', 'Admin CMS'],
    images: [
      {
        src: '/images/reelflix.png',
        alt: 'ReelFlix mobile app and admin dashboard shown together',
        caption: 'The viewing app and the operator CMS are designed as a pair.',
      },
      {
        src: '/images/reelflix-mobile-app.png',
        alt: 'ReelFlix mobile catalog with featured title and category chips',
        caption: 'The mobile home surface leads with a featured title, then category browsing.',
      },
      {
        src: '/images/reelflix-admin-panel.png',
        alt: 'ReelFlix CMS dashboard with catalog upload and recent content',
        caption: 'The CMS combines catalog metrics, upload, and recent content state.',
      },
    ],
    codeUrl: 'https://github.com/sohaibiqbal3429/Reelflix',
  },
  {
    slug: 'gripaid',
    index: '04',
    title: 'GripAid',
    category: 'Marketing website',
    role: 'Frontend engineering',
    summary:
      'A roadside assistance site built for urgent decisions and a clear request for help.',
    lede:
      'GripAid is a public website for a mobile roadside assistance company. The visitor is often stressed, on a phone, and deciding quickly. The site has to say what the company does, where help comes from, and how to request it.',
    problem: [
      'Roadside visitors need immediate clarity: the company comes to the driver, help is available, and the next action is obvious.',
      'A generic garage layout would hide the actual service model and slow the request.',
    ],
    approach: [
      'The first screen leads with phone, email, 24/7 emergency dispatch, and a Request Assistance action.',
      'About copy states the operating model in one sentence: GripAid comes to the driver. Services, coverage, blog, response team, and contact stay in the primary navigation.',
      'The same request path is kept on phone and desktop, with Learn More and Speak With Dispatch as the secondary actions.',
    ],
    outcome: [
      'The live site presents GripAid as a mobile response company, with dispatch contact and the assistance request available from the first screen.',
      'The design favors trust and speed, which is the right constraint for an urgent service.',
    ],
    stack: ['React', 'Tailwind CSS', 'Responsive UI'],
    images: [
      {
        src: '/images/Roadside-project.png',
        alt: 'GripAid website shown on a phone and desktop monitor',
        caption: 'The same service message is kept intact from phone to desktop.',
      },
      {
        src: '/images/Roadside-screenshot.png',
        alt: 'GripAid about section explaining mobile roadside assistance',
        caption: 'The about section states the operating model: technicians travel to the driver.',
      },
    ],
    liveUrl: 'https://grip-aid.vercel.app/',
    codeUrl: 'https://github.com/sohaibiqbal3429/Grip-Aid',
  },
  {
    slug: 'chatters-health',
    index: '05',
    title: 'Chatters Health Solutions',
    category: 'Lead generation',
    role: 'Full-stack engineering',
    summary:
      'A Medicare assistance site that connects visitors with licensed agents.',
    lede:
      'Chatters Health Solutions is a public Medicare assistance site. Visitors compare plan types, read a short explanation of the service, and submit details so a licensed agent can follow up.',
    problem: [
      'Medicare visitors need a calm explanation and a trustworthy contact path, not a dense insurance catalog.',
      'The business also needed original lead records, which meant the form could not be a generic mailbox.',
    ],
    approach: [
      'The homepage states that the service is non-government Medicare assistance, names Advantage, Supplement, and Prescription Drug options, and leads with Talk to a Licensed Agent.',
      'The mobile contact path repeats the company details, then asks for first name, last name, and phone number before Call a Licensed Agent.',
      'Lead capture is integrated with the Jornaya API so submissions can carry an original LeadID for downstream handling.',
    ],
    outcome: [
      'Visitors get one path from a short service explanation to a licensed-agent handoff, on desktop and phone.',
      'Lead generation is part of the product, with a form that asks only for the details an agent needs to follow up.',
    ],
    stack: ['React', 'Node.js', 'Jornaya API', 'Responsive UI'],
    images: [
      {
        src: '/images/Jornaya.png',
        alt: 'Chatters Health Solutions homepage and mobile contact screen',
        caption: 'The public site and the mobile contact path share the same offer and next step.',
      },
      {
        src: '/images/Jornaya-dashboard.png',
        alt: 'Chatters Health Solutions homepage on a desktop display',
        caption: 'The homepage states the service, the audience, and the licensed-agent handoff.',
      },
      {
        src: '/images/Jornaya-lead-form.png',
        alt: 'Chatters Health Solutions mobile lead form',
        caption: 'The mobile form keeps contact details short and the call to action obvious.',
      },
    ],
    liveUrl: 'https://www.chattershealthsolutions.com/',
    sourceNotice: 'The source code is a private company asset and is not publicly available.',
  },
  {
    slug: 'lendly',
    index: '06',
    title: 'Lendly',
    category: 'Finance product',
    role: 'Full-stack engineering',
    summary:
      'A mortgage and business-finance site with a live repayment calculator.',
    lede:
      'Lendly is a finance marketing and calculation product. Visitors explore residential and commercial options, then use a calculator to see loan amount, monthly payment, total repayment, and interest before speaking with an adviser.',
    problem: [
      'Mortgage visitors need to understand product types and repayment consequences before a conversation with a broker.',
      'A static brochure cannot show how price, deposit, rate, and term change the monthly figure.',
    ],
    approach: [
      'The homepage separates Residential Mortgages, Business and Commercial Finance, and Portfolio and BTL Strategy, then places the calculator in the main flow.',
      'Inputs cover property price, deposit, rate, term, product type, and repayment type. Results update loan-to-value, loan amount, monthly payment, total repayment, and total interest together.',
      'The calculator notes that figures are illustrative. The same scenario can be explored on phone and desktop without an account. Get a Quote remains the conversation path.',
    ],
    outcome: [
      'Visitors can inspect a repayment scenario before contacting an adviser.',
      'The calculator makes the finance offer concrete, and the surrounding pages keep residential, commercial, and portfolio paths distinct.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    images: [
      {
        src: '/images/Mogage-project.png',
        alt: 'Lendly mortgage site shown on a phone and desktop monitor',
        caption: 'The calculator and product paths are available on both phone and desktop.',
      },
      {
        src: '/images/Lendly-screenshot.png',
        alt: 'Lendly mortgage calculator with live repayment results',
        caption: 'Changing price, deposit, rate, or term updates the repayment figures in place.',
      },
    ],
    liveUrl: 'https://lend-home-zpe7.vercel.app/',
    codeUrl: 'https://github.com/sohaibiqbal3429/LEND-HOME',
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: undefined, next: undefined };
  return {
    previous: projects[index - 1],
    next: projects[index + 1],
  };
}
