import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll } from 'motion/react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  Code2,
  Copy,
  Cpu,
  Database,
  GitBranch,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Pencil,
  Plus,
  Sun,
  Trash2,
  X,
} from 'lucide-react';
import {
  CertificateItem,
  HOME_HIGHLIGHTS,
  MARQUEE_ITEMS,
  NAV_ITEMS,
  PageId,
  PORTFOLIO_PROFILE,
  ProjectItem,
  SkillIconKey,
  SKILLS,
  VALID_PAGES,
} from './data/portfolio';
import { ProjectModal } from './components/ProjectModal';
import { CertificateModal } from './components/CertificateModal';
import { ContactForm } from './components/ContactForm';

const STORAGE_KEY_PROJECTS = 'raghavpriyan_portfolio_projects_v1';
const STORAGE_KEY_CERTIFICATES = 'raghavpriyan_portfolio_certificates_v1';
const STORAGE_KEY_THEME = 'raghavpriyan_portfolio_theme_v1';

const reveal = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
  },
};

function BrandMark() {
  return (
    <span
      className="relative grid h-[32px] w-[32px] shrink-0 place-items-center rounded-lg border font-serif text-[19px] font-semibold leading-none"
      style={{
        borderColor: 'rgba(240, 138, 75, 0.45)',
        backgroundColor: 'rgba(232, 102, 42, 0.08)',
        color: 'var(--accent)',
      }}
      aria-hidden="true"
    >
      R
      <i
        className="absolute -right-[2px] -bottom-[2px] block h-[6px] w-[6px] rounded-full"
        style={{ backgroundColor: 'var(--accent)' }}
      />
    </span>
  );
}

function SkillIcon({ icon }: { icon: SkillIconKey }) {
  switch (icon) {
    case 'code':
      return <Code2 size={20} />;
    case 'cpu':
      return <Cpu size={20} />;
    case 'database':
      return <Database size={20} />;
    case 'git':
      return <GitBranch size={20} />;
  }
}

interface SectionHeadingProps {
  title: React.ReactNode;
  compactTitle?: boolean;
}

function SectionHeading({ title, compactTitle = false }: SectionHeadingProps) {
  return (
    <div className="mb-7 md:mb-9">
      <h2
        className={`m-0 font-serif font-semibold tracking-[-0.025em] [text-wrap:balance] ${
          compactTitle
            ? 'text-[clamp(2.2rem,4.3vw,3.9rem)] leading-[1.03]'
            : 'text-[clamp(2.75rem,5.2vw,4.7rem)] leading-[0.94]'
        }`}
      >
        {title}
      </h2>
    </div>
  );
}

interface SocialLinkProps {
  href: string;
  label: string;
  children: React.ReactNode;
}

function SocialLink({ href, label, children }: SocialLinkProps) {
  const isExternal = href.startsWith('http');
  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      aria-label={label}
      className="vermora-card inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-xs font-medium hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
      style={{ color: 'var(--ink)' }}
    >
      {children}
      <ArrowUpRight size={14} style={{ color: 'var(--accent)' }} />
    </a>
  );
}

function VermoraProfileCard() {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 8).toFixed(2)),
      rotateY: Number((x * 10).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div
      className="relative"
      style={{ perspective: '1200px' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="pointer-events-none absolute -inset-6 rounded-[28px] opacity-80 blur-2xl"
        style={{
          background:
            'radial-gradient(circle at 68% 28%, rgba(232, 102, 42, 0.24), transparent 64%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-2xl border opacity-45"
        style={{
          borderColor: 'rgba(240, 138, 75, 0.28)',
          backgroundColor: 'var(--panel)',
        }}
        aria-hidden="true"
      />

      <motion.div
        animate={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="relative rounded-2xl border p-7 sm:p-8 shadow-[0_24px_70px_-24px_rgba(0,0,0,0.65)]"
        style={{
          borderColor: 'var(--line)',
          backgroundColor: 'var(--panel)',
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div
            className="relative flex h-[116px] w-[116px] shrink-0 items-center justify-center overflow-hidden rounded-2xl border shadow-lg select-none"
            style={{
              background:
                'linear-gradient(135deg, var(--card-grad-start), var(--card-grad-end) 70%)',
              borderColor: 'rgba(240, 138, 75, 0.45)',
              color: 'var(--card-ink)',
            }}
            aria-label="RP monogram logo"
          >
            <div
              className="pointer-events-none absolute top-[38%] -right-[35%] -left-[35%] h-px -rotate-45"
              style={{ backgroundColor: 'rgba(240, 138, 75, 0.38)' }}
              aria-hidden="true"
            />
            <span className="-ml-1 font-serif text-[62px] font-bold leading-none tracking-[-0.1em]">
              {PORTFOLIO_PROFILE.monogram}
            </span>
          </div>

          <div>
            <h2 className="m-0 font-serif text-[30px] sm:text-[36px] font-semibold tracking-[-0.02em] leading-[1.02]">
              {PORTFOLIO_PROFILE.name}
            </h2>
            <p className="mt-1.5 text-sm" style={{ color: 'var(--muted)' }}>
              {PORTFOLIO_PROFILE.role}
            </p>
            <strong className="mt-3.5 block text-xs font-semibold tracking-[-0.01em]">
              {PORTFOLIO_PROFILE.education.major}
            </strong>
            <span
              className="mt-1 block text-xs"
              style={{ color: 'var(--muted)' }}
            >
              {PORTFOLIO_PROFILE.education.institution}
            </span>
          </div>
        </div>

        <div
          className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t pt-4 font-mono text-[11px]"
          style={{
            borderColor: 'var(--line)',
            color: 'var(--muted)',
          }}
        >
          <span>{PORTFOLIO_PROFILE.locationFull}</span>
          <span
            className="tabular-nums font-medium"
            style={{ color: 'var(--accent)' }}
          >
            {PORTFOLIO_PROFILE.education.period}
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState<PageId>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [isLight, setIsLight] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY_THEME) === 'light';
    } catch {
      return false;
    }
  });

  const [projects, setProjects] = useState<ProjectItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PROJECTS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [certificates, setCertificates] = useState<CertificateItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CERTIFICATES);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [certModalOpen, setCertModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState<CertificateItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const { scrollYProgress } = useScroll();

  // Scroll to hash section on initial load if present
  useEffect(() => {
    const initial = window.location.hash.replace(/^#/, '').toLowerCase() as PageId;
    if (VALID_PAGES.includes(initial) && initial !== 'home') {
      const el = document.getElementById(initial);
      if (el) {
        el.scrollIntoView({ behavior: 'auto', block: 'start' });
        setActiveSection(initial);
      }
    }
  }, []);

  // Track currently visible full-screen section while user scrolls naturally
  useEffect(() => {
    const elements = VALID_PAGES.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id as PageId;
          if (VALID_PAGES.includes(id)) {
            setActiveSection(id);
          }
        }
      },
      {
        rootMargin: '-30% 0px -45% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Support browser back/forward hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const id = window.location.hash.replace(/^#/, '').toLowerCase() as PageId;
      if (VALID_PAGES.includes(id)) {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setActiveSection(id);
        }
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (sectionId: PageId) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const hash = `#${sectionId}`;
    if (window.location.hash !== hash) {
      window.history.pushState(null, '', hash);
    }
  };

  useEffect(() => {
    const root = document.documentElement;
    if (isLight) {
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEY_THEME, isLight ? 'light' : 'dark');
    } catch {
      // ignore
    }
  }, [isLight]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PROJECTS, JSON.stringify(projects));
    } catch {
      // ignore
    }
  }, [projects]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY_CERTIFICATES,
        JSON.stringify(certificates),
      );
    } catch {
      // ignore
    }
  }, [certificates]);

  const handleSaveProject = (project: ProjectItem) => {
    setProjects((prev) => {
      const exists = prev.some((item) => item.id === project.id);
      if (exists) {
        return prev.map((item) => (item.id === project.id ? project : item));
      }
      return [...prev, project];
    });
    setEditingProject(null);
  };

  const handleDeleteProject = (id: string) => {
    setProjects((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSaveCertificate = (cert: CertificateItem) => {
    setCertificates((prev) => {
      const exists = prev.some((item) => item.id === cert.id);
      if (exists) {
        return prev.map((item) => (item.id === cert.id ? cert : item));
      }
      return [...prev, cert];
    });
    setEditingCert(null);
  };

  const handleDeleteCertificate = (id: string) => {
    setCertificates((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.emailAddress);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = PORTFOLIO_PROFILE.socials.email;
    }
  };

  return (
    <div className="portfolio-canvas relative min-h-screen overflow-x-clip">
      {/* Subtle film grain overlay */}
      <div
        className="film-grain pointer-events-none fixed inset-0 z-10 opacity-[0.03]"
        aria-hidden="true"
      />

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 z-40 h-[2.5px] w-full origin-left"
        style={{
          scaleX: scrollYProgress,
          background: 'var(--accent-grad)',
        }}
      />

      {/* Fixed Top Navigation Bar */}
      <header
        className="fixed top-0 inset-x-0 z-30 border-b backdrop-blur-md"
        style={{
          borderColor: 'var(--line)',
          backgroundColor: isLight
            ? 'rgba(246, 241, 235, 0.88)'
            : 'rgba(11, 8, 7, 0.86)',
        }}
      >
        <div className="mx-auto flex h-[68px] md:h-[74px] w-[min(1180px,calc(100%-32px))] md:w-[min(1180px,calc(100%-80px))] items-center justify-between gap-6">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('home');
            }}
            aria-current={activeSection === 'home' ? 'page' : undefined}
            className="flex items-center gap-3 text-sm font-semibold tracking-[-0.02em] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
            style={{ color: 'var(--ink)' }}
          >
            <BrandMark />
            <span className="inline-flex items-baseline gap-1.5">
              {PORTFOLIO_PROFILE.firstName}
              <b style={{ color: 'var(--accent)' }}>{PORTFOLIO_PROFILE.initial}</b>
            </span>
          </a>

          <nav
            className="hidden md:flex items-center gap-7 text-[13px] font-medium"
            aria-label="Main navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4"
                  style={{
                    color: isActive ? 'var(--accent)' : 'var(--muted)',
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.color = 'var(--ink)';
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.color = 'var(--muted)';
                  }}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full"
                      style={{ background: 'var(--accent-grad)' }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsLight((prev) => !prev)}
              aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                borderColor: 'var(--line)',
                color: 'var(--ink)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent)';
                e.currentTarget.style.color = 'var(--accent)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--line)';
                e.currentTarget.style.color = 'var(--ink)';
              }}
            >
              {isLight ? <Moon size={14} /> : <Sun size={14} />}
              <span className="hidden sm:inline">{isLight ? 'Dark' : 'Light'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer"
              style={{
                borderColor: 'var(--line)',
                color: 'var(--ink)',
              }}
            >
              {mobileMenuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              aria-label="Mobile navigation"
              className="md:hidden border-t"
              style={{
                borderColor: 'var(--line)',
                backgroundColor: 'var(--bg)',
              }}
            >
              <div className="mx-auto flex w-[min(1180px,calc(100%-32px))] flex-col py-3">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(item.id);
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      className="flex items-center justify-between py-3 text-sm font-medium border-b last:border-b-0"
                      style={{
                        borderColor: 'var(--line)',
                        color: isActive ? 'var(--accent)' : 'var(--ink)',
                      }}
                    >
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* 1. HOME SECTION — Full-Screen 100vh */}
        <section
          id="home"
          aria-label="Home"
          className="snap-start flex min-h-[100svh] flex-col justify-center border-b pt-[76px] pb-6 md:pt-[84px] md:pb-8"
          style={{ borderColor: 'var(--line)' }}
        >
          <div className="mx-auto flex w-[min(1180px,calc(100%-32px))] md:w-[min(1180px,calc(100%-80px))] flex-col justify-center">
            <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-14">
              <div>
                <h1 className="m-0 font-serif text-[clamp(2.9rem,5.4vw,5rem)] font-semibold leading-[0.91] tracking-[-0.025em] [text-wrap:balance]">
                  Building my
                  <br />
                  <em
                    className="italic font-medium"
                    style={{ color: 'var(--accent)' }}
                  >
                    way forward.
                  </em>
                </h1>

                <p
                  className="mt-4 max-w-[475px] text-[15px] leading-[1.7]"
                  style={{ color: 'var(--muted)' }}
                >
                  Hi, I&rsquo;m{' '}
                  <strong
                    className="font-semibold"
                    style={{ color: 'var(--ink)' }}
                  >
                    {PORTFOLIO_PROFILE.name}
                  </strong>{' '}
                  — an aspiring software developer and second-year Computer
                  Science Engineering student turning curiosity into useful
                  things.
                </p>

                <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigateTo('projects')}
                    className="vermora-cta inline-flex items-center justify-between sm:justify-center gap-3 rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    View projects
                    <ArrowDownRight size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('contact')}
                    className="vermora-card inline-flex items-center justify-between sm:justify-center gap-3 rounded-full px-6 py-2.5 text-sm font-medium hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
                    style={{ color: 'var(--ink)' }}
                  >
                    Contact me
                    <Mail size={15} style={{ color: 'var(--accent)' }} />
                  </button>
                </div>
              </div>

              <VermoraProfileCard />
            </div>

            {/* Home Overview Highlights Strip */}
            <div className="mt-7 lg:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {HOME_HIGHLIGHTS.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => navigateTo(item.targetPage)}
                  className="vermora-card group flex flex-col justify-between rounded-2xl p-4 text-left hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <div className="flex items-center justify-between gap-3 w-full mb-1.5">
                    <span
                      className="text-sm font-semibold tracking-[-0.01em]"
                      style={{ color: 'var(--ink)' }}
                    >
                      {item.title}
                    </span>
                    <ArrowUpRight
                      size={15}
                      className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: 'var(--accent)' }}
                      aria-hidden="true"
                    />
                  </div>
                  <span
                    className="text-xs leading-relaxed tabular-nums"
                    style={{ color: 'var(--muted)' }}
                  >
                    {item.value}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Skills Marquee Ribbon — Displayed inside Home Section */}
          <div
            className="mx-auto mt-4 lg:mt-5 w-[min(1180px,calc(100%-32px))] md:w-[min(1180px,calc(100%-80px))] overflow-hidden whitespace-nowrap rounded-2xl border py-3 font-mono text-xs font-medium tracking-[0.16em]"
            style={{
              borderColor: 'var(--line)',
              backgroundColor: 'var(--panel)',
              color: 'var(--muted)',
            }}
            aria-label="Skills and focus areas"
          >
            <div className="animate-marquee">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center">
                  {MARQUEE_ITEMS.map((item) => (
                    <span
                      key={`${dup}-${item}`}
                      className="inline-flex items-center"
                    >
                      <span>{item}</span>
                      <span
                        className="mx-7"
                        style={{ color: 'var(--accent)' }}
                        aria-hidden="true"
                      >
                        ✦
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. ABOUT SECTION — Full-Screen 100vh */}
        <section
          id="about"
          aria-label="About"
          className="snap-start flex min-h-[100svh] flex-col justify-center border-b pt-[84px] pb-10"
          style={{ borderColor: 'var(--line)' }}
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={reveal}
            className="mx-auto w-[min(1180px,calc(100%-32px))] md:w-[min(1180px,calc(100%-80px))]"
          >
            <SectionHeading
              title={
                <>
                  Learning by{' '}
                  <em
                    className="italic font-medium"
                    style={{ color: 'var(--accent)' }}
                  >
                    making.
                  </em>
                </>
              }
            />

            <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.95fr_220px] gap-5">
              <div
                className="rounded-2xl border p-8 flex items-center"
                style={{
                  borderColor: 'var(--line)',
                  backgroundColor: 'var(--panel)',
                }}
              >
                <p className="font-serif text-[28px] sm:text-[34px] font-medium leading-[1.22] tracking-[-0.015em]">
                  I&rsquo;m currently pursuing a B.E. in Computer Science and
                  Engineering at Sathyabama Institute of Science and Technology.
                </p>
              </div>

              <div
                className="rounded-2xl border p-8 space-y-4 text-sm leading-[1.85]"
                style={{
                  borderColor: 'var(--line)',
                  backgroundColor: 'var(--panel)',
                  color: 'var(--muted)',
                }}
              >
                <p>
                  I&rsquo;m interested in software development, artificial
                  intelligence and the art of problem-solving. I like taking a
                  new concept, pulling it apart, and building a practical
                  version from scratch.
                </p>
                <p>
                  There&rsquo;s always another language to learn, a better
                  solution to find, and a sharper way to think. That&rsquo;s the
                  part I enjoy most.
                </p>
              </div>

              <div
                className="rounded-2xl border p-8 flex flex-col justify-between"
                style={{
                  borderColor: 'var(--line)',
                  background: 'var(--project-empty-bg)',
                }}
              >
                <strong
                  className="block font-serif text-[64px] font-semibold leading-none tabular-nums"
                  style={{ color: 'var(--accent)' }}
                >
                  {PORTFOLIO_PROFILE.education.cgpa}
                </strong>
                <span
                  className="mt-6 block text-xs font-medium"
                  style={{ color: 'var(--muted)' }}
                >
                  {PORTFOLIO_PROFILE.education.cgpaLabel}
                </span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 3. SKILLS SECTION — Full-Screen 100vh with Icons & Structured Skill Boxes */}
        <section
          id="skills"
          aria-label="Skills"
          className="snap-start flex min-h-[100svh] flex-col justify-center border-b pt-[84px] pb-10"
          style={{ borderColor: 'var(--line)' }}
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={reveal}
            className="mx-auto w-[min(1180px,calc(100%-32px))] md:w-[min(1180px,calc(100%-80px))]"
          >
            <SectionHeading
              compactTitle
              title={
                <>
                  Technical Toolkit –{' '}
                  <em
                    className="italic font-medium"
                    style={{ color: 'var(--accent)' }}
                  >
                    Skills Learned Till 2nd Year
                  </em>
                </>
              }
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {SKILLS.map((skill) => (
                <div
                  key={skill.title}
                  className="vermora-card group flex flex-col justify-between rounded-2xl p-6 sm:p-7 hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <div
                        className="grid h-11 w-11 place-items-center rounded-xl border"
                        style={{
                          borderColor: 'rgba(240, 138, 75, 0.4)',
                          backgroundColor: 'rgba(232, 102, 42, 0.1)',
                          color: 'var(--accent)',
                        }}
                        aria-hidden="true"
                      >
                        <SkillIcon icon={skill.icon} />
                      </div>
                      <ArrowUpRight
                        size={17}
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        style={{ color: 'var(--accent)' }}
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mb-2 font-serif text-2xl font-semibold tracking-[-0.015em]">
                      {skill.title}
                    </h3>
                    <p
                      className="text-xs leading-relaxed mb-6"
                      style={{ color: 'var(--muted)' }}
                    >
                      {skill.summary}
                    </p>
                  </div>

                  <ul
                    className="divide-y border-t pt-1"
                    style={{ borderColor: 'var(--line)' }}
                  >
                    {skill.items.map((tech) => (
                      <li
                        key={tech}
                        className="flex items-center justify-between py-2.5 text-sm font-medium"
                        style={{
                          borderColor: 'var(--line)',
                          color: 'var(--ink)',
                        }}
                      >
                        <span>{tech}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* 4. PROJECTS SECTION — Full-Screen 100vh */}
        <section
          id="projects"
          aria-label="Projects"
          className="snap-start flex min-h-[100svh] flex-col justify-center border-b pt-[84px] pb-10"
          style={{ borderColor: 'var(--line)' }}
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            className="mx-auto w-[min(1180px,calc(100%-32px))] md:w-[min(1180px,calc(100%-80px))]"
          >
            <SectionHeading
              title={
                <>
                  Ideas in{' '}
                  <em
                    className="italic font-medium"
                    style={{ color: 'var(--accent)' }}
                  >
                    the making.
                  </em>
                </>
              }
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {projects.map((project, idx) => (
                <article
                  key={project.id}
                  className="relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-2xl border p-7 sm:p-8"
                  style={{
                    borderColor: 'var(--line)',
                    background:
                      idx % 2 === 0
                        ? 'var(--project-empty-bg)'
                        : 'var(--project-alt-bg)',
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className="font-mono text-xs tabular-nums"
                        style={{ color: 'var(--accent)' }}
                      >
                        {project.year}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingProject(project);
                            setProjectModalOpen(true);
                          }}
                          aria-label={`Edit ${project.title}`}
                          className="rounded-full p-2 border transition-colors cursor-pointer"
                          style={{
                            borderColor: 'var(--line)',
                            color: 'var(--muted)',
                          }}
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProject(project.id)}
                          aria-label={`Remove ${project.title}`}
                          className="rounded-full p-2 border transition-colors cursor-pointer"
                          style={{
                            borderColor: 'var(--line)',
                            color: 'var(--muted)',
                          }}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>

                    <h3 className="mt-6 mb-3 font-serif text-3xl sm:text-[42px] font-semibold leading-[0.98] tracking-[-0.02em]">
                      {project.title}
                      {project.emphasis ? (
                        <>
                          {' '}
                          <em
                            className="italic font-medium"
                            style={{ color: 'var(--accent)' }}
                          >
                            {project.emphasis}
                          </em>
                        </>
                      ) : null}
                    </h3>

                    <p
                      className="max-w-[420px] text-sm leading-relaxed"
                      style={{ color: 'var(--muted)' }}
                    >
                      {project.description}
                    </p>
                  </div>

                  <div
                    className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-4"
                    style={{ borderColor: 'var(--line)' }}
                  >
                    <span
                      className="font-mono text-xs"
                      style={{ color: 'var(--muted)' }}
                    >
                      {project.stack}
                    </span>

                    <div className="flex items-center gap-5">
                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold"
                          style={{ color: 'var(--accent)' }}
                        >
                          Repository <ArrowUpRight size={14} />
                        </a>
                      ) : null}
                      {project.demoUrl ? (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold"
                          style={{ color: 'var(--ink)' }}
                        >
                          Live demo <ArrowUpRight size={14} />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              ))}

              {/* Open Slot Card */}
              <div
                className="relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-2xl border p-7 sm:p-8"
                style={{
                  borderColor: 'var(--line)',
                  background: 'var(--project-empty-bg)',
                }}
              >
                <div>
                  <div
                    className="mb-6 grid h-11 w-11 place-items-center rounded-xl border"
                    style={{
                      borderColor: 'rgba(240, 138, 75, 0.45)',
                      backgroundColor: 'rgba(232, 102, 42, 0.08)',
                      color: 'var(--accent)',
                    }}
                  >
                    <Plus size={20} />
                  </div>

                  <h3 className="mb-3 font-serif text-3xl sm:text-[42px] font-semibold leading-[0.98] tracking-[-0.02em]">
                    Your next idea{' '}
                    <em
                      className="italic font-medium"
                      style={{ color: 'var(--accent)' }}
                    >
                      starts here.
                    </em>
                  </h3>

                  <p
                    className="max-w-[390px] text-sm leading-relaxed"
                    style={{ color: 'var(--muted)' }}
                  >
                    A placeholder for something you&rsquo;re proud of. Add your
                    real project, repository and story when it&rsquo;s ready.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setEditingProject(null);
                    setProjectModalOpen(true);
                  }}
                  className="vermora-cta mt-6 inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-transform hover:-translate-y-0.5 cursor-pointer"
                >
                  Add project
                  <ArrowUpRight size={15} />
                </button>
              </div>

              {projects.length === 0 && (
                <div
                  className="relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-2xl border p-7 sm:p-8"
                  style={{
                    borderColor: 'var(--line)',
                    background: 'var(--project-alt-bg)',
                  }}
                >
                  <div
                    className="pointer-events-none absolute top-14 right-0 grid w-[46%] -rotate-[32deg] gap-2.5"
                    aria-hidden="true"
                  >
                    <i
                      className="block h-px opacity-45"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                    <i
                      className="block h-px opacity-45"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                    <i
                      className="block h-px opacity-45"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                  </div>

                  <div>
                    <h3 className="mb-3 font-serif text-3xl sm:text-[42px] font-semibold leading-[0.98] tracking-[-0.02em]">
                      Built with{' '}
                      <em
                        className="italic font-medium"
                        style={{ color: 'var(--accent)' }}
                      >
                        intention.
                      </em>
                    </h3>
                    <p
                      className="max-w-[390px] text-sm leading-relaxed"
                      style={{ color: 'var(--muted)' }}
                    >
                      Another space for the work that turns late nights,
                      questions and experiments into momentum.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </section>

        {/* 5. EDUCATION SECTION — Full-Screen 100vh with Enriched Relevant Academic Details */}
        <section
          id="education"
          aria-label="Education"
          className="snap-start flex min-h-[100svh] flex-col justify-center border-b pt-[84px] pb-10"
          style={{ borderColor: 'var(--line)' }}
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={reveal}
            className="mx-auto grid w-[min(1180px,calc(100%-32px))] md:w-[min(1180px,calc(100%-80px))] grid-cols-1 lg:grid-cols-[0.88fr_1.12fr] items-center gap-10 lg:gap-16"
          >
            {/* Left Column: Heading, Summary & Academic Highlights */}
            <div>
              <h2 className="m-0 font-serif text-[clamp(3rem,5.6vw,5.2rem)] font-semibold leading-[0.93] tracking-[-0.025em] [text-wrap:balance]">
                Education is
                <br />
                <em
                  className="italic font-medium"
                  style={{ color: 'var(--accent)' }}
                >
                  the launchpad.
                </em>
              </h2>

              <p
                className="mt-6 max-w-[440px] text-sm leading-[1.8]"
                style={{ color: 'var(--muted)' }}
              >
                {PORTFOLIO_PROFILE.education.summary}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-4 max-w-[440px]">
                <div
                  className="rounded-2xl border p-5"
                  style={{
                    borderColor: 'var(--line)',
                    backgroundColor: 'var(--panel)',
                  }}
                >
                  <strong
                    className="block font-serif text-4xl font-semibold leading-none tabular-nums"
                    style={{ color: 'var(--accent)' }}
                  >
                    {PORTFOLIO_PROFILE.education.cgpa}
                  </strong>
                  <span
                    className="mt-2 block text-xs"
                    style={{ color: 'var(--muted)' }}
                  >
                    {PORTFOLIO_PROFILE.education.cgpaLabel}
                  </span>
                </div>

                <div
                  className="rounded-2xl border p-5"
                  style={{
                    borderColor: 'var(--line)',
                    backgroundColor: 'var(--panel)',
                  }}
                >
                  <strong className="block font-serif text-2xl font-semibold leading-tight">
                    {PORTFOLIO_PROFILE.education.yearStanding}
                  </strong>
                  <span
                    className="mt-2 block font-mono text-xs tabular-nums"
                    style={{ color: 'var(--muted)' }}
                  >
                    {PORTFOLIO_PROFILE.education.period}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Enriched Degree & Coursework Card */}
            <div
              className="rounded-2xl border p-7 sm:p-9"
              style={{
                borderColor: 'var(--line)',
                background: 'var(--project-empty-bg)',
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className="font-mono text-xs tracking-[0.06em] tabular-nums"
                    style={{ color: 'var(--accent)' }}
                  >
                    {PORTFOLIO_PROFILE.education.period}
                  </span>
                  <h3 className="mt-2.5 mb-1 font-serif text-[32px] sm:text-[36px] font-semibold leading-tight tracking-[-0.02em]">
                    {PORTFOLIO_PROFILE.education.degree}
                  </h3>
                  <p className="text-sm font-medium" style={{ color: 'var(--ink)' }}>
                    {PORTFOLIO_PROFILE.education.major}
                  </p>
                </div>
                <div
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border"
                  style={{
                    borderColor: 'rgba(240, 138, 75, 0.4)',
                    backgroundColor: 'rgba(232, 102, 42, 0.1)',
                    color: 'var(--accent)',
                  }}
                  aria-hidden="true"
                >
                  <GraduationCap size={20} />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs" style={{ color: 'var(--muted)' }}>
                <strong className="font-semibold" style={{ color: 'var(--ink)' }}>
                  {PORTFOLIO_PROFILE.education.institution}
                </strong>
                <span className="inline-flex items-center gap-1">
                  <MapPin size={13} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                  {PORTFOLIO_PROFILE.education.location}
                </span>
              </div>

              {/* Relevant Coursework Grid */}
              <div
                className="mt-6 border-t pt-5"
                style={{ borderColor: 'var(--line)' }}
              >
                <div className="flex items-center gap-2 mb-3 text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                  <BookOpen size={14} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                  <span>Relevant Coursework</span>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {PORTFOLIO_PROFILE.education.coursework.map((course) => (
                    <li key={course} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: 'var(--accent)' }}
                        aria-hidden="true"
                      />
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p
                className="mt-5 text-xs leading-relaxed"
                style={{ color: 'var(--muted)' }}
              >
                {PORTFOLIO_PROFILE.education.focus}
              </p>

              <div
                className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-4 font-mono text-xs"
                style={{
                  borderColor: 'var(--line)',
                  color: 'var(--muted)',
                }}
              >
                <span>{PORTFOLIO_PROFILE.education.location}</span>
                <span className="tabular-nums">
                  {PORTFOLIO_PROFILE.education.cgpaLabel}{' '}
                  <b
                    className="ml-1.5 text-sm font-semibold"
                    style={{ color: 'var(--accent)' }}
                  >
                    {PORTFOLIO_PROFILE.education.cgpa}
                  </b>
                </span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 6. CERTIFICATES SECTION — Full-Screen 100vh */}
        <section
          id="certificates"
          aria-label="Certificates"
          className="snap-start flex min-h-[100svh] flex-col justify-center border-b pt-[84px] pb-10"
          style={{ borderColor: 'var(--line)' }}
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={reveal}
            className="mx-auto w-[min(1180px,calc(100%-32px))] md:w-[min(1180px,calc(100%-80px))]"
          >
            <SectionHeading
              title={
                <>
                  Certificates &amp;{' '}
                  <em
                    className="italic font-medium"
                    style={{ color: 'var(--accent)' }}
                  >
                    milestones.
                  </em>
                </>
              }
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {certificates.map((cert) => (
                <article
                  key={cert.id}
                  className="flex min-h-[240px] flex-col justify-between rounded-2xl border p-7 sm:p-8"
                  style={{
                    borderColor: 'var(--line)',
                    backgroundColor: 'var(--panel)',
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className="font-mono text-xs tabular-nums"
                        style={{ color: 'var(--accent)' }}
                      >
                        {cert.date}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingCert(cert);
                            setCertModalOpen(true);
                          }}
                          aria-label={`Edit ${cert.title}`}
                          className="rounded-full p-2 border transition-colors cursor-pointer"
                          style={{
                            borderColor: 'var(--line)',
                            color: 'var(--muted)',
                          }}
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteCertificate(cert.id)}
                          aria-label={`Remove ${cert.title}`}
                          className="rounded-full p-2 border transition-colors cursor-pointer"
                          style={{
                            borderColor: 'var(--line)',
                            color: 'var(--muted)',
                          }}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>

                    <h3 className="mt-5 mb-2 font-serif text-3xl font-semibold tracking-[-0.02em]">
                      {cert.title}
                    </h3>
                    <p className="text-sm" style={{ color: 'var(--muted)' }}>
                      {cert.issuer}
                    </p>
                  </div>

                  {(cert.credentialId || cert.credentialUrl) && (
                    <div
                      className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-4 font-mono text-xs"
                      style={{
                        borderColor: 'var(--line)',
                        color: 'var(--muted)',
                      }}
                    >
                      {cert.credentialId ? (
                        <span>ID: {cert.credentialId}</span>
                      ) : (
                        <span />
                      )}
                      {cert.credentialUrl ? (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold"
                          style={{ color: 'var(--accent)' }}
                        >
                          View credential <ArrowUpRight size={14} />
                        </a>
                      ) : null}
                    </div>
                  )}
                </article>
              ))}

              {/* Add Certificate Open Slot */}
              <div
                className="flex min-h-[240px] flex-col justify-between rounded-2xl border p-7 sm:p-8"
                style={{
                  borderColor: 'var(--line)',
                  background: 'var(--project-empty-bg)',
                }}
              >
                <div>
                  <div
                    className="mb-6 grid h-11 w-11 place-items-center rounded-xl border"
                    style={{
                      borderColor: 'rgba(240, 138, 75, 0.45)',
                      backgroundColor: 'rgba(232, 102, 42, 0.08)',
                      color: 'var(--accent)',
                    }}
                  >
                    <Award size={20} />
                  </div>
                  <h3 className="mb-3 font-serif text-3xl sm:text-4xl font-semibold tracking-[-0.02em]">
                    Add a verified{' '}
                    <em
                      className="italic font-medium"
                      style={{ color: 'var(--accent)' }}
                    >
                      certificate.
                    </em>
                  </h3>
                  <p
                    className="max-w-[380px] text-sm leading-relaxed"
                    style={{ color: 'var(--muted)' }}
                  >
                    Showcase real course completions, hackathon awards, and
                    technical certifications with direct verification links.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setEditingCert(null);
                    setCertModalOpen(true);
                  }}
                  className="vermora-cta mt-6 inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-transform hover:-translate-y-0.5 cursor-pointer"
                >
                  Add certificate
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 7. CONTACT SECTION + INTEGRATED FOOTER — Full-Screen 100vh */}
        <section
          id="contact"
          aria-label="Contact"
          className="snap-start flex min-h-[100svh] flex-col justify-between pt-[84px]"
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            className="mx-auto flex w-[min(1180px,calc(100%-32px))] md:w-[min(1180px,calc(100%-80px))] flex-1 items-center py-6 md:py-8"
          >
            <div className="grid w-full grid-cols-1 lg:grid-cols-[0.92fr_1.08fr] items-center gap-10 lg:gap-14">
              <div>
                <h2 className="m-0 mb-6 font-serif text-[clamp(3rem,5.2vw,4.9rem)] font-semibold leading-[0.92] tracking-[-0.025em] [text-wrap:balance]">
                  Have an idea?
                  <br />
                  <em
                    className="italic font-medium"
                    style={{ color: 'var(--accent)' }}
                  >
                    Let&rsquo;s talk.
                  </em>
                </h2>

                <p
                  className="mb-7 max-w-[420px] text-sm leading-[1.8]"
                  style={{ color: 'var(--muted)' }}
                >
                  Send a message using the form and it will be delivered
                  directly to my inbox. You can also reach out on LinkedIn or
                  explore my repositories on GitHub.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={PORTFOLIO_PROFILE.socials.email}
                    className="inline-flex items-center gap-2.5 border-b pb-1.5 text-base sm:text-lg font-medium tracking-[-0.015em] transition-colors duration-200"
                    style={{ borderColor: 'var(--accent)' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = 'var(--accent)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'var(--ink)';
                    }}
                  >
                    {PORTFOLIO_PROFILE.emailAddress}
                    <ArrowUpRight size={17} />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="vermora-card inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium cursor-pointer"
                    style={{
                      color: copiedEmail ? 'var(--accent)' : 'var(--muted)',
                    }}
                  >
                    {copiedEmail ? <Check size={13} /> : <Copy size={13} />}
                    {copiedEmail ? 'Copied' : 'Copy email'}
                  </button>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <SocialLink
                    href={PORTFOLIO_PROFILE.socials.linkedin}
                    label="LinkedIn"
                  >
                    <Linkedin size={16} /> LinkedIn
                  </SocialLink>
                  <SocialLink
                    href={PORTFOLIO_PROFILE.socials.github}
                    label="GitHub"
                  >
                    <Github size={16} /> GitHub
                  </SocialLink>
                </div>
              </div>

              <ContactForm />
            </div>
          </motion.div>

          {/* Compact Footer anchored inside bottom of Contact screen */}
          <footer className="border-t" style={{ borderColor: 'var(--line)' }}>
            <div
              className="mx-auto flex min-h-[68px] w-[min(1180px,calc(100%-32px))] md:w-[min(1180px,calc(100%-80px))] flex-wrap items-center justify-between gap-4 py-4 text-xs"
              style={{ color: 'var(--muted)' }}
            >
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('home');
                }}
                className="flex items-center gap-3 text-sm font-semibold tracking-[-0.02em] whitespace-nowrap"
                style={{ color: 'var(--ink)' }}
              >
                <BrandMark />
                <span className="inline-flex items-baseline gap-1.5">
                  {PORTFOLIO_PROFILE.firstName}
                  <b style={{ color: 'var(--accent)' }}>{PORTFOLIO_PROFILE.initial}</b>
                </span>
              </a>

              <span className="order-3 w-full md:order-2 md:w-auto">
                Designed &amp; developed with curiosity · &copy; 2025
              </span>

              <div className="order-2 md:order-3 flex items-center gap-4">
                <a
                  href={PORTFOLIO_PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="transition-colors duration-200"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--accent)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--muted)';
                  }}
                >
                  <Linkedin size={17} />
                </a>
                <a
                  href={PORTFOLIO_PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="transition-colors duration-200"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--accent)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--muted)';
                  }}
                >
                  <Github size={17} />
                </a>
              </div>
            </div>
          </footer>
        </section>
      </main>

      <ProjectModal
        isOpen={projectModalOpen}
        editingProject={editingProject}
        onClose={() => {
          setProjectModalOpen(false);
          setEditingProject(null);
        }}
        onSave={handleSaveProject}
      />

      <CertificateModal
        isOpen={certModalOpen}
        editingCertificate={editingCert}
        onClose={() => {
          setCertModalOpen(false);
          setEditingCert(null);
        }}
        onSave={handleSaveCertificate}
      />
    </div>
  );
}
