export type PageId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'education'
  | 'certificates'
  | 'contact';

export const VALID_PAGES: readonly PageId[] = [
  'home',
  'about',
  'skills',
  'projects',
  'education',
  'certificates',
  'contact',
] as const;

export const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

export interface HomeHighlight {
  title: string;
  value: string;
  targetPage: PageId;
}

export const HOME_HIGHLIGHTS: HomeHighlight[] = [
  {
    title: 'Focus Areas',
    value: 'Software Development · AI · Problem Solving',
    targetPage: 'about',
  },
  {
    title: 'Core Stack',
    value: 'Python · C · Java · JavaScript · MySQL',
    targetPage: 'skills',
  },
  {
    title: 'CGPA Till 2nd Year',
    value: '8.7 · B.E. Computer Science & Engineering',
    targetPage: 'education',
  },
  {
    title: 'Opportunities',
    value: 'Open to internships, learning & collaborations',
    targetPage: 'contact',
  },
];

export type SkillIconKey = 'code' | 'cpu' | 'database' | 'git';

export interface SkillItem {
  num: string;
  title: string;
  summary: string;
  items: string[];
  text: string;
  icon: SkillIconKey;
}

export interface ProjectItem {
  id: string;
  title: string;
  emphasis: string;
  description: string;
  stack: string;
  repoUrl?: string;
  demoUrl?: string;
  year: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  credentialUrl?: string;
}

export const PORTFOLIO_PROFILE = {
  name: 'Raghavpriyan A',
  firstName: 'Raghavpriyan',
  initial: 'A',
  monogram: 'RP',
  role: 'Aspiring Software Developer',
  discipline: 'Computer Science',
  availability: 'Available for learning & opportunities',
  cohort: '2025—29',
  locationShort: 'KANCHIPURAM, IN',
  locationFull: 'Kanchipuram, Tamil Nadu',
  coordinates: {
    lat: "12°50' N",
    lng: "80°02' E",
  },
  motto: 'CURIOSITY → CRAFT',
  emailAddress: 'raghavpriyan1234@gmail.com',
  socials: {
    linkedin: 'https://www.linkedin.com/in/raghavpriyan-a-920a2b37b',
    github: 'https://github.com/raghavpriyan1234',
    email: 'mailto:raghavpriyan1234@gmail.com',
  },
  education: {
    period: '2025 — 2029',
    yearStanding: '2nd Year Undergraduate',
    degree: 'Bachelor of Engineering',
    major: 'Computer Science & Engineering',
    institution: 'Sathyabama Institute of Science and Technology',
    location: 'Kanchipuram, Tamil Nadu',
    cgpa: '8.7',
    cgpaLabel: 'CGPA Till 2nd Year',
    summary:
      'Building a strong foundation in computer science theory, algorithmic problem-solving, and practical software development through hands-on labs and coursework.',
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming (Java)',
      'Programming in C & Python',
      'Database Management Systems (MySQL)',
      'Web Technologies (HTML, CSS, JS)',
      'Discrete Mathematics & Problem Solving',
    ],
    focus:
      'Focused on writing clean, modular code, strengthening DSA fundamentals, and exploring artificial intelligence and full-stack software engineering.',
  },
};

export const MARQUEE_ITEMS = [
  'PYTHON',
  'C',
  'JAVA',
  'PROBLEM SOLVING',
  'BUILDING IN PUBLIC',
];

export const SKILLS: SkillItem[] = [
  {
    num: '01',
    title: 'Programming',
    summary: 'Core languages used for logic, scripting, and OOP.',
    items: ['Python', 'C', 'Java'],
    text: 'Python · C · Java',
    icon: 'code',
  },
  {
    num: '02',
    title: 'Foundations',
    summary: 'Algorithmic thinking and structured problem analysis.',
    items: ['Data Structures', 'Problem Solving'],
    text: 'Data Structures · Problem Solving',
    icon: 'cpu',
  },
  {
    num: '03',
    title: 'Web & Data',
    summary: 'Building responsive web interfaces and SQL schemas.',
    items: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
    text: 'HTML · CSS · JavaScript · MySQL',
    icon: 'database',
  },
  {
    num: '04',
    title: 'Workflow',
    summary: 'Version control, collaboration, and daily dev tools.',
    items: ['Git', 'GitHub', 'VS Code'],
    text: 'Git · GitHub · VS Code',
    icon: 'git',
  },
];
