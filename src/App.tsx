import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  CodeXml,
  Copy,
  Github,
  Linkedin,
  Mail,
  Moon,
  Pencil,
  Plus,
  Sun,
  Trash2,
} from 'lucide-react';
import {
  MARQUEE_ITEMS,
  PORTFOLIO_PROFILE,
  ProjectItem,
  SKILLS,
} from './data/portfolio';
import { ProjectModal } from './components/ProjectModal';

const STORAGE_KEY_PROJECTS = 'raghavpriyan_portfolio_projects_v1';
const STORAGE_KEY_THEME = 'raghavpriyan_portfolio_theme_v1';

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

function BrandMark() {
  return (
    <span
      className="relative grid h-[30px] w-[30px] shrink-0 place-items-center border font-serif text-[17px] leading-none"
      style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
      aria-hidden="true"
    >
      R
      <i
        className="absolute -right-[3px] -bottom-[3px] block h-[6px] w-[6px]"
        style={{ backgroundColor: 'var(--accent)' }}
      />
    </span>
  );
}

interface SectionHeadingProps {
  number: string;
  eyebrow: string;
  title: React.ReactNode;
  note?: React.ReactNode;
}

function SectionHeading({ number, eyebrow, title, note }: SectionHeadingProps) {
  return (
    <div className="mb-12 md:mb-[68px] grid grid-cols-1 md:grid-cols-[180px_1fr_auto] items-start gap-4 md:gap-6">
      <div className="pt-2.5 font-mono text-[11px] font-medium tracking-[0.1em] uppercase">
        <span className="tabular-nums" style={{ color: 'var(--accent)' }}>
          {number}
        </span>
        <span className="ml-3 tracking-[0.05em]" style={{ color: 'var(--muted)' }}>
          {eyebrow}
        </span>
      </div>
      <h2 className="m-0 text-[clamp(3rem,6vw,6rem)] font-bold leading-[0.89] tracking-[-0.06em] [text-wrap:balance]">
        {title}
      </h2>
      {note ? (
        <div
          className="pt-3 font-mono text-[11px] leading-relaxed md:text-right"
          style={{ color: 'var(--muted)' }}
        >
          {note}
        </div>
      ) : null}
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
      className="inline-flex items-center gap-2.5 border px-4 py-3 text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
      style={{
        borderColor: 'var(--line)',
        color: 'var(--muted)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--accent)';
        e.currentTarget.style.color = 'var(--accent)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--line)';
        e.currentTarget.style.color = 'var(--muted)';
      }}
    >
      {children}
      <ArrowUpRight size={14} />
    </a>
  );
}

export default function App() {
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

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, 56]);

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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.emailAddress);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback: open mailto link
      window.location.href = PORTFOLIO_PROFILE.socials.email;
    }
  };

  return (
    <div className="portfolio-canvas relative min-h-screen overflow-x-clip">
      {/* Subtle film grain overlay */}
      <div
        className="film-grain pointer-events-none fixed inset-0 z-10 opacity-[0.035]"
        aria-hidden="true"
      />

      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 z-30 h-[3px] w-full origin-left"
        style={{
          scaleX: scrollYProgress,
          backgroundColor: 'var(--accent)',
        }}
      />

      {/* Top Navigation Bar — strict 3-zone contract */}
      <header
        className="mx-auto flex h-[76px] md:h-[92px] w-[min(1180px,calc(100%-40px))] md:w-[min(1180px,calc(100%-80px))] items-center justify-between gap-8 border-b"
        style={{ borderColor: 'var(--line)' }}
      >
        <a
          href="#home"
          className="flex items-center gap-3 text-sm font-bold tracking-[-0.03em] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
          style={{ color: 'var(--ink)' }}
        >
          <BrandMark />
          <span className="inline-flex items-baseline gap-1.5">
            {PORTFOLIO_PROFILE.firstName}
            <b style={{ color: 'var(--accent)' }}>{PORTFOLIO_PROFILE.initial}</b>
          </span>
        </a>

        <nav
          className="hidden md:flex items-center gap-8 text-[13px] font-medium"
          aria-label="Main navigation"
          style={{ color: 'var(--muted)' }}
        >
          {[
            ['About', '#about'],
            ['Skills', '#skills'],
            ['Projects', '#projects'],
            ['Education', '#education'],
            ['Contact', '#contact'],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="whitespace-nowrap shrink-0 transition-colors duration-200 hover:underline underline-offset-4"
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--accent)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--muted)';
              }}
            >
              {label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setIsLight((prev) => !prev)}
          aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
          className="inline-flex items-center gap-2 border px-3.5 py-2 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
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
          {isLight ? <Moon size={15} /> : <Sun size={15} />}
          <span className="hidden sm:inline">{isLight ? 'Dark' : 'Light'}</span>
        </button>
      </header>

      <main>
        {/* Hero Section */}
        <section
          id="home"
          className="relative mx-auto grid min-h-[660px] w-[min(1180px,calc(100%-40px))] md:w-[min(1180px,calc(100%-80px))] grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] items-center gap-14 py-16 md:py-20 lg:pb-28"
        >
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.1 } },
            }}
          >
            <motion.div
              variants={reveal}
              className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] font-medium tracking-[0.1em] uppercase"
              style={{ color: 'var(--muted)' }}
            >
              <span>{PORTFOLIO_PROFILE.availability}</span>
              <span aria-hidden="true">/</span>
              <span className="tabular-nums" style={{ color: 'var(--accent)' }}>
                {PORTFOLIO_PROFILE.cohort}
              </span>
            </motion.div>

            <motion.h1
              variants={reveal}
              className="my-8 md:my-9 max-w-[740px] text-[clamp(3.6rem,7.8vw,7.4rem)] font-bold leading-[0.88] tracking-[-0.065em] [text-wrap:balance]"
            >
              Building my
              <br />
              <em
                className="font-serif italic font-semibold tracking-[-0.04em]"
                style={{ color: 'var(--accent)' }}
              >
                way forward.
              </em>
            </motion.h1>

            <motion.p
              variants={reveal}
              className="max-w-[465px] text-[15px] leading-[1.8]"
              style={{ color: 'var(--muted)' }}
            >
              Hi, I&rsquo;m{' '}
              <strong className="font-semibold" style={{ color: 'var(--ink)' }}>
                {PORTFOLIO_PROFILE.name}
              </strong>{' '}
              — an aspiring software developer and second-year Computer Science
              Engineering student turning curiosity into useful things.
            </motion.p>

            <motion.div
              variants={reveal}
              className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
            >
              <a
                href="#projects"
                className="inline-flex items-center justify-between sm:justify-center gap-4 border px-5 py-3.5 text-xs font-bold uppercase tracking-[0.08em] transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: 'var(--accent)',
                  borderColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                }}
              >
                View projects
                <ArrowDownRight size={16} />
              </a>
              <a
                href={PORTFOLIO_PROFILE.socials.email}
                className="inline-flex items-center justify-between sm:justify-center gap-4 border px-5 py-3.5 text-xs font-bold uppercase tracking-[0.08em] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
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
                Contact me
                <Mail size={15} />
              </a>
            </motion.div>
          </motion.div>

          {/* Signature Editorial Monogram Visual Card with Orbital Rings */}
          <motion.div
            style={{ y: heroY }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative grid h-[400px] sm:h-[460px] place-items-center select-none"
          >
            {/* Dashed circular orbit */}
            <div
              className="pointer-events-none absolute h-[310px] w-[310px] sm:h-[380px] sm:w-[380px] rounded-full border border-dashed -rotate-[23deg]"
              style={{ borderColor: 'rgba(241, 199, 91, 0.3)' }}
              aria-hidden="true"
            />
            {/* Elliptical periwinkle orbit */}
            <div
              className="pointer-events-none absolute h-[160px] w-[350px] sm:h-[180px] sm:w-[440px] rounded-full border rotate-45"
              style={{ borderColor: 'rgba(132, 157, 255, 0.4)' }}
              aria-hidden="true"
            />

            {/* Tilted Profile Card */}
            <div
              className="relative h-[320px] w-[235px] sm:h-[360px] sm:w-[265px] rotate-[5deg] overflow-hidden border p-5 shadow-[20px_30px_80px_rgba(0,0,0,0.32)]"
              style={{
                background:
                  'linear-gradient(135deg, var(--card-grad-start), var(--card-grad-end) 68%)',
                borderColor: 'rgba(241, 199, 91, 0.45)',
                color: 'var(--card-ink)',
              }}
            >
              {/* Diagonal hairline accent */}
              <div
                className="pointer-events-none absolute top-[36%] -right-[30%] -left-[30%] h-px -rotate-45"
                style={{ backgroundColor: 'rgba(241, 199, 91, 0.38)' }}
                aria-hidden="true"
              />

              <div
                className="flex items-center justify-between font-mono text-[10px] tracking-[0.08em]"
                style={{ color: 'var(--accent)' }}
              >
                <span>01 / PROFILE</span>
                <CodeXml size={16} />
              </div>

              <div className="mt-14 sm:mt-16 -ml-1.5 font-serif text-[88px] sm:text-[104px] font-bold leading-none tracking-[-0.14em]">
                {PORTFOLIO_PROFILE.monogram}
              </div>

              <div className="absolute bottom-11 left-5 text-[19px] font-semibold leading-[1.12] tracking-[-0.04em]">
                {PORTFOLIO_PROFILE.firstName}
                <br />
                <span
                  className="font-mono text-[10px] font-normal tracking-[0.06em]"
                  style={{ color: 'var(--accent)' }}
                >
                  {PORTFOLIO_PROFILE.discipline}
                </span>
              </div>

              <div
                className="absolute right-5 bottom-5 text-right font-mono text-[9px] leading-snug tabular-nums"
                style={{ color: 'var(--card-muted)' }}
              >
                {PORTFOLIO_PROFILE.coordinates.lat}
                <br />
                {PORTFOLIO_PROFILE.coordinates.lng}
              </div>
            </div>

            <div
              className="absolute top-6 right-0 sm:right-2 font-mono text-[10px] tracking-[0.1em] uppercase"
              style={{ color: 'var(--muted)' }}
            >
              {PORTFOLIO_PROFILE.locationShort}
            </div>
            <div
              className="absolute bottom-6 left-0 sm:left-3 font-mono text-[10px] tracking-[0.1em] uppercase"
              style={{ color: 'var(--accent)' }}
            >
              {PORTFOLIO_PROFILE.motto}
            </div>
          </motion.div>

          {/* Scroll cue */}
          <a
            href="#about"
            className="hidden lg:inline-flex absolute bottom-6 left-0 items-center gap-3 font-mono text-[10px] tracking-[0.1em] uppercase transition-colors"
            style={{ color: 'var(--muted)' }}
          >
            <span>Scroll to explore</span>
            <ArrowDownRight size={15} />
          </a>
        </section>

        {/* Skills Marquee Ribbon */}
        <div
          className="overflow-hidden whitespace-nowrap border-y py-[18px] font-mono text-xs font-medium tracking-[0.16em]"
          style={{
            borderColor: 'var(--line)',
            color: 'var(--accent)',
          }}
          aria-label="Skills and focus areas"
        >
          <div className="animate-marquee">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center">
                {MARQUEE_ITEMS.map((item) => (
                  <span key={`${dup}-${item}`} className="inline-flex items-center">
                    <span>{item}</span>
                    <span
                      className="mx-7"
                      style={{ color: 'var(--blue)' }}
                      aria-hidden="true"
                    >
                      ✳
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 01 — About Section */}
        <section
          id="about"
          className="mx-auto w-[min(1180px,calc(100%-40px))] md:w-[min(1180px,calc(100%-80px))] py-24 md:py-36"
        >
          <SectionHeading
            number="01"
            eyebrow="The person behind the code"
            title={
              <>
                Learning by
                <br />
                <em
                  className="font-serif italic font-semibold tracking-[-0.04em]"
                  style={{ color: 'var(--accent)' }}
                >
                  making.
                </em>
              </>
            }
            note={
              <>
                A work in progress,
                <br />
                by design.
              </>
            }
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.85fr_160px] gap-10 lg:gap-16 border-t pt-9 lg:pl-[204px]"
            style={{ borderColor: 'var(--line)' }}
          >
            <p className="text-2xl sm:text-[27px] font-medium leading-[1.25] tracking-[-0.035em]">
              I&rsquo;m currently pursuing a B.E. in Computer Science and
              Engineering at Sathyabama Institute of Science and Technology.
            </p>

            <div
              className="space-y-4 text-sm leading-[1.8]"
              style={{ color: 'var(--muted)' }}
            >
              <p>
                I&rsquo;m interested in software development, artificial
                intelligence and the art of problem-solving. I like taking a new
                concept, pulling it apart, and building a practical version from
                scratch.
              </p>
              <p>
                There&rsquo;s always another language to learn, a better
                solution to find, and a sharper way to think. That&rsquo;s the
                part I enjoy most.
              </p>
            </div>

            <div
              className="border-t pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6"
              style={{ borderColor: 'var(--line)' }}
            >
              <strong
                className="block font-serif text-[56px] font-semibold leading-none tabular-nums"
                style={{ color: 'var(--accent)' }}
              >
                {PORTFOLIO_PROFILE.education.cgpa}
              </strong>
              <span
                className="mt-2.5 block font-mono text-[10px] tracking-[0.08em] uppercase"
                style={{ color: 'var(--muted)' }}
              >
                Current CGPA
              </span>
            </div>
          </motion.div>
        </section>

        {/* 02 — Skills Section */}
        <section
          id="skills"
          className="mx-auto w-[min(1180px,calc(100%-40px))] md:w-[min(1180px,calc(100%-80px))] py-20 md:py-32"
        >
          <SectionHeading
            number="02"
            eyebrow="Tools I’m growing with"
            title="The current toolkit."
          />

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l"
            style={{ borderColor: 'var(--line)' }}
          >
            {SKILLS.map((skill, index) => (
              <motion.div
                key={skill.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={reveal}
                transition={{ delay: index * 0.07 }}
                className="group relative min-h-[210px] md:min-h-[235px] border-r border-b p-6 transition-all duration-300 hover:-translate-y-1"
                style={{ borderColor: 'var(--line)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--panel)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <span
                  className="font-mono text-[11px] tabular-nums"
                  style={{ color: 'var(--accent)' }}
                >
                  {skill.num}
                </span>
                <ArrowUpRight
                  size={18}
                  className="absolute top-5 right-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: 'var(--accent)' }}
                  aria-hidden="true"
                />
                <h3 className="mt-14 md:mt-20 mb-2 text-lg font-semibold tracking-[-0.03em]">
                  {skill.title}
                </h3>
                <p
                  className="max-w-[180px] text-[13px] leading-relaxed"
                  style={{ color: 'var(--muted)' }}
                >
                  {skill.text}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 03 — Projects Section */}
        <section
          id="projects"
          className="mx-auto w-[min(1180px,calc(100%-40px))] md:w-[min(1180px,calc(100%-80px))] py-20 md:py-32"
        >
          <SectionHeading
            number="03"
            eyebrow="Selected experiments"
            title={
              <>
                Ideas in
                <br />
                <em
                  className="font-serif italic font-semibold tracking-[-0.04em]"
                  style={{ color: 'var(--accent)' }}
                >
                  the making.
                </em>
              </>
            }
            note={
              <>
                No fake launches.
                <br />
                Only honest progress.
              </>
            }
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* User-added projects */}
            {projects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={reveal}
                className="relative flex min-h-[430px] flex-col justify-between overflow-hidden border p-8 sm:p-9"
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
                      className="font-mono text-[10px] tracking-[0.1em] uppercase tabular-nums"
                      style={{ color: 'var(--accent)' }}
                    >
                      PROJECT {String(idx + 1).padStart(2, '0')} / {project.year}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingProject(project);
                          setModalOpen(true);
                        }}
                        aria-label={`Edit ${project.title}`}
                        className="p-1.5 border transition-colors cursor-pointer"
                        style={{ borderColor: 'var(--line)', color: 'var(--muted)' }}
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteProject(project.id)}
                        aria-label={`Remove ${project.title}`}
                        className="p-1.5 border transition-colors cursor-pointer"
                        style={{ borderColor: 'var(--line)', color: 'var(--muted)' }}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>

                  <h3 className="mt-12 mb-4 text-4xl sm:text-[46px] font-bold leading-[0.94] tracking-[-0.055em]">
                    {project.title}
                    {project.emphasis ? (
                      <>
                        <br />
                        <em
                          className="font-serif italic font-semibold tracking-[-0.04em]"
                          style={{ color: 'var(--accent)' }}
                        >
                          {project.emphasis}
                        </em>
                      </>
                    ) : null}
                  </h3>

                  <p
                    className="max-w-[400px] text-sm leading-relaxed"
                    style={{ color: 'var(--muted)' }}
                  >
                    {project.description}
                  </p>
                </div>

                <div
                  className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-5"
                  style={{ borderColor: 'var(--line)' }}
                >
                  <span
                    className="font-mono text-[11px] tracking-[0.04em]"
                    style={{ color: 'var(--muted)' }}
                  >
                    {project.stack}
                  </span>

                  <div className="flex items-center gap-4">
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em]"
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
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em]"
                        style={{ color: 'var(--ink)' }}
                      >
                        Live demo <ArrowUpRight size={14} />
                      </a>
                    ) : null}
                  </div>
                </div>
              </motion.article>
            ))}

            {/* Signature Open Slot Card */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={reveal}
              className="relative flex min-h-[430px] flex-col justify-between overflow-hidden border p-8 sm:p-9"
              style={{
                borderColor: 'var(--line)',
                background: 'var(--project-empty-bg)',
              }}
            >
              <div>
                <div
                  className="mb-16 grid h-14 w-14 place-items-center border"
                  style={{
                    borderColor: 'var(--accent)',
                    color: 'var(--accent)',
                  }}
                >
                  <Plus size={26} />
                </div>

                <span
                  className="block font-mono text-[10px] tracking-[0.1em] uppercase"
                  style={{ color: 'var(--muted)' }}
                >
                  PROJECT {String(projects.length + 1).padStart(2, '0')} / OPEN SLOT
                </span>

                <h3 className="my-4 text-4xl sm:text-[46px] font-bold leading-[0.92] tracking-[-0.055em]">
                  Your next idea
                  <br />
                  <em
                    className="font-serif italic font-semibold tracking-[-0.04em]"
                    style={{ color: 'var(--accent)' }}
                  >
                    starts here.
                  </em>
                </h3>

                <p
                  className="max-w-[380px] text-[13px] leading-relaxed"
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
                  setModalOpen(true);
                }}
                className="mt-7 inline-flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] transition-opacity hover:opacity-80 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
                style={{ color: 'var(--accent)' }}
              >
                Add project
                <ArrowUpRight size={15} />
              </button>
            </motion.div>

            {/* Second Coming Soon Card (shown when 0 projects added yet, keeping exact 2-column rhythm) */}
            {projects.length === 0 && (
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={reveal}
                className="relative flex min-h-[430px] flex-col justify-between overflow-hidden border p-8 sm:p-9"
                style={{
                  borderColor: 'var(--line)',
                  background: 'var(--project-alt-bg)',
                }}
              >
                <span
                  className="font-mono text-[10px] tracking-[0.1em] uppercase"
                  style={{ color: 'var(--muted)' }}
                >
                  PROJECT 02 / COMING SOON
                </span>

                {/* Signature diagonal architectural hairlines */}
                <div
                  className="pointer-events-none absolute top-20 right-0 grid w-[46%] -rotate-[35deg] gap-2.5"
                  aria-hidden="true"
                >
                  <i
                    className="block h-px opacity-50"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                  <i
                    className="block h-px opacity-50"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                  <i
                    className="block h-px opacity-50"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                </div>

                <div className="mt-24">
                  <h3 className="my-4 text-4xl sm:text-[46px] font-bold leading-[0.92] tracking-[-0.055em]">
                    Built with
                    <br />
                    <em
                      className="font-serif italic font-semibold tracking-[-0.04em]"
                      style={{ color: 'var(--accent)' }}
                    >
                      intention.
                    </em>
                  </h3>
                  <p
                    className="max-w-[380px] text-[13px] leading-relaxed"
                    style={{ color: 'var(--muted)' }}
                  >
                    Another space for the work that turns late nights, questions
                    and experiments into momentum.
                  </p>
                </div>

                <span
                  className="mt-8 block font-mono text-[10px] tracking-[0.1em] uppercase"
                  style={{ color: 'var(--muted)' }}
                >
                  Repository pending{' '}
                  <span className="mx-2" style={{ color: 'var(--accent)' }}>
                    —
                  </span>{' '}
                  Demo pending
                </span>
              </motion.div>
            )}
          </div>
        </section>

        {/* 04 — Education Section */}
        <section
          id="education"
          className="mx-auto grid w-[min(1180px,calc(100%-40px))] md:w-[min(1180px,calc(100%-80px))] grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 border-t py-24 md:py-36"
          style={{ borderColor: 'var(--line)' }}
        >
          <div>
            <div className="mb-6 font-mono text-[11px] font-medium tracking-[0.1em] uppercase">
              <span className="tabular-nums" style={{ color: 'var(--accent)' }}>
                04
              </span>
              <span
                className="ml-3 tracking-[0.05em]"
                style={{ color: 'var(--muted)' }}
              >
                Where I&rsquo;m sharpening the tools
              </span>
            </div>
            <h2 className="m-0 text-[clamp(3rem,6vw,6rem)] font-bold leading-[0.89] tracking-[-0.06em] [text-wrap:balance]">
              Education is
              <br />
              <em
                className="font-serif italic font-semibold tracking-[-0.04em]"
                style={{ color: 'var(--accent)' }}
              >
                the launchpad.
              </em>
            </h2>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={reveal}
            className="self-start border p-8 sm:p-9"
            style={{
              borderColor: 'var(--line)',
              backgroundColor: 'var(--panel)',
            }}
          >
            <span
              className="font-mono text-[11px] tracking-[0.1em] uppercase tabular-nums"
              style={{ color: 'var(--accent)' }}
            >
              {PORTFOLIO_PROFILE.education.period}
            </span>

            <h3 className="mt-14 mb-2 text-[30px] sm:text-[32px] font-bold tracking-[-0.045em]">
              {PORTFOLIO_PROFILE.education.degree}
            </h3>

            <p className="mb-8 text-sm" style={{ color: 'var(--muted)' }}>
              {PORTFOLIO_PROFILE.education.major}
            </p>

            <strong className="block text-sm font-semibold">
              {PORTFOLIO_PROFILE.education.institution}
            </strong>

            <div
              className="mt-10 flex items-center justify-between gap-4 border-t pt-4 font-mono text-[11px]"
              style={{
                borderColor: 'var(--line)',
                color: 'var(--muted)',
              }}
            >
              <span>{PORTFOLIO_PROFILE.education.location}</span>
              <span className="tabular-nums">
                CGPA{' '}
                <b
                  className="ml-1 text-sm font-semibold"
                  style={{ color: 'var(--accent)' }}
                >
                  {PORTFOLIO_PROFILE.education.cgpa}
                </b>
              </span>
            </div>
          </motion.div>
        </section>

        {/* 05 — Contact Section */}
        <section
          id="contact"
          className="mx-auto w-[min(1180px,calc(100%-40px))] md:w-[min(1180px,calc(100%-80px))] border-b pt-20 pb-24 md:pt-28 md:pb-28"
          style={{ borderColor: 'var(--line)' }}
        >
          <div className="flex items-start justify-between gap-6">
            <div className="font-mono text-[11px] font-medium tracking-[0.1em] uppercase">
              <span className="tabular-nums" style={{ color: 'var(--accent)' }}>
                05
              </span>
              <span
                className="ml-3 tracking-[0.05em]"
                style={{ color: 'var(--muted)' }}
              >
                Let&rsquo;s make something useful
              </span>
            </div>
            <span
              className="animate-slow-spin text-[40px] leading-none select-none"
              style={{ color: 'var(--accent)' }}
              aria-hidden="true"
            >
              ✳
            </span>
          </div>

          <h2 className="mt-16 mb-10 text-[clamp(3.2rem,6.3vw,6.4rem)] font-bold leading-[0.88] tracking-[-0.06em] [text-wrap:balance]">
            Have an idea?
            <br />
            <em
              className="font-serif italic font-semibold tracking-[-0.04em]"
              style={{ color: 'var(--accent)' }}
            >
              Let&rsquo;s talk.
            </em>
          </h2>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PORTFOLIO_PROFILE.socials.email}
              className="inline-flex items-center gap-3.5 border-b pb-2 text-[clamp(1.15rem,2.2vw,2rem)] font-medium tracking-[-0.03em] transition-colors duration-200"
              style={{ borderColor: 'var(--accent)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--accent)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--ink)';
              }}
            >
              {PORTFOLIO_PROFILE.emailAddress}
              <ArrowUpRight size={20} />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer"
              style={{
                borderColor: 'var(--line)',
                color: copiedEmail ? 'var(--accent)' : 'var(--muted)',
              }}
            >
              {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
              {copiedEmail ? 'Copied' : 'Copy email'}
            </button>
          </div>

          <div className="mt-16 flex flex-wrap gap-3">
            <SocialLink
              href={PORTFOLIO_PROFILE.socials.linkedin}
              label="LinkedIn"
            >
              <Linkedin size={16} /> LinkedIn
            </SocialLink>
            <SocialLink href={PORTFOLIO_PROFILE.socials.github} label="GitHub">
              <Github size={16} /> GitHub
            </SocialLink>
            <SocialLink href={PORTFOLIO_PROFILE.socials.email} label="Email">
              <Mail size={16} /> Email
            </SocialLink>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className="mx-auto flex min-h-[100px] w-[min(1180px,calc(100%-40px))] md:w-[min(1180px,calc(100%-80px))] flex-wrap items-center justify-between gap-5 py-6 font-mono text-[11px]"
        style={{ color: 'var(--muted)' }}
      >
        <a
          href="#home"
          className="flex items-center gap-3 font-sans text-sm font-bold tracking-[-0.03em] whitespace-nowrap"
          style={{ color: 'var(--ink)' }}
        >
          <BrandMark />
          <span>
            {PORTFOLIO_PROFILE.firstName}{' '}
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
      </footer>

      <ProjectModal
        isOpen={modalOpen}
        editingProject={editingProject}
        onClose={() => {
          setModalOpen(false);
          setEditingProject(null);
        }}
        onSave={handleSaveProject}
      />
    </div>
  );
}
