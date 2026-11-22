export interface SkillItem {
  num: string;
  title: string;
  text: string;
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
    degree: 'Bachelor of Engineering',
    major: 'Computer Science & Engineering',
    institution: 'Sathyabama Institute of Science and Technology',
    location: 'Kanchipuram, Tamil Nadu',
    cgpa: '8.7',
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
    text: 'Python · C · Java',
  },
  {
    num: '02',
    title: 'Foundations',
    text: 'Data Structures · Problem Solving',
  },
  {
    num: '03',
    title: 'Web & Data',
    text: 'HTML · CSS · JavaScript · MySQL',
  },
  {
    num: '04',
    title: 'Workflow',
    text: 'Git · GitHub · VS Code',
  },
];
