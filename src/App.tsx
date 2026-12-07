import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Move,
  Phone,
  Play,
} from 'lucide-react';
import {
  ALL_PROJECTS,
  APPLIED_PROJECTS,
  CERTIFICATIONS,
  DemoId,
  EDUCATION,
  FLAGSHIP_PROJECTS,
  HIGHLIGHTS,
  PROFILE,
  ProjectCategory,
  ProjectItem,
  SKILL_GROUPS,
} from './data/portfolioData';
import {
  DrowsinessArchitectureDiagram,
  HoneyArchitectureDiagram,
} from './components/ArchitectureVisuals';
import { HeroSpaceScene } from './components/HeroSpaceScene';
import { LiveDemoModal } from './components/LiveDemoModal';

const FILTER_OPTIONS: ProjectCategory[] = [
  'All',
  'Computer Vision & DL',
  'Supervised ML',
  'NLP & Recommenders',
];

const SETTLE_EASE = [0.16, 1, 0.3, 1] as const;

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [activeDemo, setActiveDemo] = useState<ProjectItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const heroSectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  // Sync ?demo=<id> URL query parameter so every project has a shareable live demo link
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const demoSlug = params.get('demo') as DemoId | null;
    if (demoSlug) {
      const matched = ALL_PROJECTS.find((p) => p.id === demoSlug);
      if (matched) setActiveDemo(matched);
    }
  }, []);

  const openDemo = (project: ProjectItem) => {
    setActiveDemo(project);
    const url = new URL(window.location.href);
    url.searchParams.set('demo', project.id);
    window.history.replaceState({}, '', url.toString());
  };

  const closeDemo = () => {
    setActiveDemo(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('demo');
    window.history.replaceState({}, '', url.toString());
  };

  const filteredApplied = useMemo(() => {
    if (activeCategory === 'All') return APPLIED_PROJECTS;
    return APPLIED_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050711] text-[#F8FAFC] flex flex-col">
        {/* Top Bar Contract: 3 clean zones separated by gap-8 (solid surface, no backdrop-filter over WebGL) */}
        <header className="sticky top-0 z-40 bg-[#070B18] border-b border-slate-800/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
            {/* Zone 1: Single-line Brand Wordmark */}
            <a
              href="#top"
              className="text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {PROFILE.name}
            </a>

            {/* Zone 2: Concise single-line navigation links */}
            <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
              <a
                href="#flagship"
                className="hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0"
              >
                Flagship
              </a>
              <a
                href="#projects"
                className="hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0"
              >
                Projects
              </a>
              <a
                href="#skills"
                className="hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0"
              >
                Skills
              </a>
              <a
                href="#contact"
                className="hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0"
              >
                Contact
              </a>
            </nav>

            {/* Zone 3: Single Primary Action */}
            <div className="flex items-center shrink-0">
              <motion.a
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15, ease: SETTLE_EASE }}
                href={PROFILE.resumePdfPath}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-cyan-200 bg-[#0B1224] border border-cyan-400/50 rounded-lg hover:bg-cyan-500/10 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4 text-cyan-300" />
                <span>Download Resume</span>
              </motion.a>
            </div>
          </div>

          {/* Scroll Reading Progress Hairline */}
          <motion.div
            style={{ scaleX }}
            className="h-[2px] bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] origin-left"
          />
        </header>

        <main id="top" className="flex-1">
          {/* FIRST PAGE ONLY: Interactive 3D Deep Space Geodesic Sphere Background */}
          <section
            ref={heroSectionRef}
            className="relative min-h-[680px] lg:min-h-[720px] bg-[#050711] text-white overflow-hidden cursor-grab select-none flex flex-col justify-between"
          >
            {/* Interactive Three.js 3D Geodesic Sphere, Dual Orbital Rings, Starfield & 3D HTML Badges */}
            <HeroSpaceScene interactionTargetRef={heroSectionRef} />

            {/* Measured legibility scrim on left column so hero text stays crisp over starfield */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#050711]/92 via-[#050711]/50 to-transparent lg:via-[#050711]/38"
            />

            {/* Foreground Hero Content Split */}
            <div className="relative z-20 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-12 pb-8 lg:py-16 flex-1 flex flex-col justify-center pointer-events-none">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Column: Typographic Hierarchy & Prominent GitHub / LinkedIn */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: SETTLE_EASE }}
                  className="lg:col-span-6 space-y-6"
                >
                  <div className="space-y-4">
                    <div className="text-xs sm:text-sm font-medium text-cyan-300 tracking-wide">
                      <span>{PROFILE.role}</span>
                      <span className="mx-2 text-slate-500" aria-hidden="true">·</span>
                      <span className="text-slate-300">{PROFILE.location}</span>
                    </div>

                    <h1
                      className="font-bold tracking-tight text-white leading-[1.08]"
                      style={{
                        fontSize: 'clamp(2.15rem, 3.6vw, 3.25rem)',
                        textWrap: 'balance',
                      }}
                    >
                      {PROFILE.headline}
                    </h1>

                    <p className="text-base text-slate-300 leading-relaxed max-w-xl font-normal tracking-[0.01em]">
                      {PROFILE.subheadline}
                    </p>
                  </div>

                  {/* Prominent Profile & Demo Actions */}
                  <div className="space-y-4 pt-2 pointer-events-auto">
                    <div className="flex flex-wrap items-center gap-3">
                      <motion.a
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.16, ease: SETTLE_EASE }}
                        href={PROFILE.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1020] border border-slate-700/80 rounded-lg hover:border-violet-400/60 hover:bg-[#111830] transition-colors whitespace-nowrap shrink-0"
                      >
                        <Github className="w-4 h-4" />
                        <span>GitHub</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </motion.a>

                      <motion.a
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.16, ease: SETTLE_EASE }}
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#7C3AED] rounded-lg hover:bg-[#8B5CF6] transition-colors whitespace-nowrap shrink-0"
                      >
                        <Linkedin className="w-4 h-4" />
                        <span>LinkedIn</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </motion.a>

                      <motion.a
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.16, ease: SETTLE_EASE }}
                        href="#projects"
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-cyan-200 bg-[#0B1020]/90 border border-cyan-500/35 rounded-lg hover:border-cyan-400/70 hover:text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        <Play className="w-4 h-4 text-cyan-300" />
                        <span>Live Demos</span>
                      </motion.a>
                    </div>

                    <div className="text-xs text-emerald-300/90">
                      {PROFILE.availability}
                    </div>
                  </div>
                </motion.div>

                {/* Right Column: Unobstructed 3D Sphere & Touch-Drag Target */}
                <div className="lg:col-span-6 min-h-[300px] sm:min-h-[360px] lg:min-h-[440px] touch-none pointer-events-auto flex items-end justify-end">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#0B1020]/85 border border-slate-700/70 text-[11px] font-mono text-slate-300 pointer-events-none">
                    <Move className="w-3.5 h-3.5 text-cyan-300" />
                    <span>Drag sphere to inspect in 3D</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Full-Width 4-Column Highlight Strip Below Hero Split */}
          <section className="bg-[#070B18] border-y border-slate-800/80">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
              {HIGHLIGHTS.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.12 + idx * 0.05,
                    ease: SETTLE_EASE,
                  }}
                  className="space-y-1"
                >
                  <div
                    className={`text-2xl sm:text-3xl font-bold tracking-tight tabular-nums ${
                      idx === 0
                        ? 'text-cyan-300'
                        : idx === 1
                        ? 'text-violet-300'
                        : idx === 3
                        ? 'text-emerald-300'
                        : 'text-white'
                    }`}
                  >
                    {item.value}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-400">{item.label}</div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Section 2: Flagship Engineering Projects */}
          <section id="flagship" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: SETTLE_EASE }}
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
            >
              <div>
                <p className="text-xs font-medium text-cyan-400 mb-1.5">Flagship Engineering</p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Production-Oriented{' '}
                  <span className="bg-gradient-to-r from-[#A78BFA] to-[#22D3EE] bg-clip-text text-transparent">
                    AI &amp; Vision Systems
                  </span>
                </h2>
              </div>
              <p className="text-sm text-slate-400 max-w-md tracking-[0.01em]">
                End-to-end systems combining modular Python architecture, conversational LLMs, and real-time OpenCV/CNN inference.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {FLAGSHIP_PROJECTS.map((project, idx) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={{ y: -4 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.08,
                    ease: SETTLE_EASE,
                  }}
                  style={{
                    backgroundImage:
                      idx === 0
                        ? 'radial-gradient(circle at 80% 0%, rgba(139, 92, 246, 0.14), transparent 55%)'
                        : 'radial-gradient(circle at 80% 0%, rgba(34, 211, 238, 0.12), transparent 55%)',
                  }}
                  className="bg-[#0B1020] border border-slate-800/90 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:border-violet-500/45 transition-colors"
                >
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <div className="text-xs text-slate-400 font-medium">
                        <span className="font-mono text-cyan-300">{project.index}</span>
                        <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
                        <span>{project.subtitle}</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                        {project.title}
                      </h3>
                      <p className="text-sm text-slate-300 leading-relaxed tracking-[0.01em]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="border border-slate-800 rounded-xl overflow-hidden bg-[#070B18]">
                      {project.id === 'honey' ? (
                        <HoneyArchitectureDiagram />
                      ) : (
                        <DrowsinessArchitectureDiagram />
                      )}
                    </div>

                    <ul className="space-y-2 text-sm text-slate-300">
                      {project.highlights.slice(0, 4).map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-slate-800/80 space-y-4">
                    <div className="text-xs text-slate-400 leading-relaxed">
                      <span className="font-semibold text-slate-200">Stack: </span>
                      {project.techStack.join(' · ')}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ duration: 0.15, ease: SETTLE_EASE }}
                        type="button"
                        onClick={() => openDemo(project)}
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#7C3AED] rounded-lg hover:bg-[#8B5CF6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </motion.button>

                      <motion.a
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.15, ease: SETTLE_EASE }}
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-slate-200 bg-[#070B18] border border-slate-700/80 rounded-lg hover:border-slate-500 transition-colors whitespace-nowrap shrink-0"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </motion.a>

                      {project.externalDemoUrl && (
                        <motion.a
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.98 }}
                          transition={{ duration: 0.15, ease: SETTLE_EASE }}
                          href={project.externalDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-cyan-200 bg-cyan-950/50 border border-cyan-500/35 rounded-lg hover:border-cyan-400/70 transition-colors whitespace-nowrap shrink-0"
                        >
                          <Linkedin className="w-3.5 h-3.5" />
                          <span>{project.externalDemoLabel}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </motion.a>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          {/* Section 3: Applied AI & ML Project Portfolio (Interactive Filter + Live Demos) */}
          <section id="projects" className="bg-[#070B18] border-y border-slate-800/80">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, ease: SETTLE_EASE }}
                className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
              >
                <div>
                  <p className="text-xs font-medium text-cyan-400 mb-1.5">Project Archive</p>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    Applied Machine Learning &amp; Deep Learning
                  </h2>
                </div>

                {/* Interactive Category Filter Buttons with Sliding Active Indicator */}
                <div className="flex flex-wrap items-center gap-1 p-1 bg-[#0B1020] border border-slate-800 rounded-lg w-fit">
                  {FILTER_OPTIONS.map((category) => {
                    const isActive = activeCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setActiveCategory(category)}
                        className={`relative px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? 'text-white'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="project-filter-pill"
                            transition={{
                              type: 'spring',
                              stiffness: 420,
                              damping: 32,
                            }}
                            className="absolute inset-0 bg-[#7C3AED] rounded-md"
                          />
                        )}
                        <span className="relative z-10">{category}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>

              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                <AnimatePresence mode="popLayout">
                  {filteredApplied.map((project, idx) => (
                    <motion.article
                      layout
                      key={project.id}
                      initial={{ opacity: 0, scale: 0.96, y: 12 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      viewport={{ once: true, amount: 0.1 }}
                      whileHover={{ y: -3 }}
                      transition={{
                        duration: 0.25,
                        delay: Math.min(idx * 0.04, 0.2),
                        ease: SETTLE_EASE,
                      }}
                      className="bg-[#0B1020] border border-slate-800/90 rounded-2xl p-6 flex flex-col justify-between space-y-5 hover:border-cyan-400/45 transition-colors"
                    >
                      <div className="space-y-3">
                        <div className="text-xs text-slate-400 font-medium">
                          <span className="font-mono text-cyan-300">{project.index}</span>
                          <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
                          <span>{project.subtitle}</span>
                        </div>

                        <h3 className="text-lg font-bold tracking-tight text-white">
                          {project.title}
                        </h3>

                        <p className="text-sm text-slate-300 leading-relaxed tracking-[0.01em]">
                          {project.summary}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-800/80 space-y-4">
                        <div className="text-xs text-slate-400">
                          {project.techStack.join(' · ')}
                        </div>

                        <div className="flex items-center justify-between gap-3">
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.97 }}
                            transition={{ duration: 0.14, ease: SETTLE_EASE }}
                            type="button"
                            onClick={() => openDemo(project)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#7C3AED] rounded-lg hover:bg-[#8B5CF6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Play className="w-3.5 h-3.5" />
                            <span>Live Demo</span>
                          </motion.button>

                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>GitHub</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          </section>

          {/* Section 4: Core Technical Skills Matrix */}
          <section id="skills" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: SETTLE_EASE }}
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
            >
              <div>
                <p className="text-xs font-medium text-cyan-400 mb-1.5">Technical Stack</p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Core Technical Skills
                </h2>
              </div>
              <p className="text-sm text-slate-400 max-w-md tracking-[0.01em]">
                Hands-on foundation spanning Python software engineering, classical ML, neural architectures, computer vision, and generative AI pipelines.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SKILL_GROUPS.map((group, idx) => (
                <motion.div
                  key={group.category}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  whileHover={{ y: -2 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.04,
                    ease: SETTLE_EASE,
                  }}
                  className="bg-[#0B1020] border border-slate-800/90 rounded-2xl p-6 space-y-3 hover:border-violet-500/45 transition-colors"
                >
                  <h3 className="text-sm font-bold text-white pb-2.5 border-b border-slate-800/80">
                    {group.category}
                  </h3>
                  <ul className="space-y-1.5 text-sm text-slate-300">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Section 5: Education, Certifications & Contact */}
          <section id="contact" className="bg-[#070B18] border-t border-slate-800/80">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Left: Education & Certifications */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, ease: SETTLE_EASE }}
                  className="lg:col-span-6 space-y-8"
                >
                  <div>
                    <p className="text-xs font-medium text-cyan-400 mb-1.5">Background</p>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                      Education &amp; Certifications
                    </h2>
                  </div>

                  <div className="space-y-6">
                    <div className="pb-6 border-b border-slate-800/80">
                      <div className="text-xs font-mono text-violet-300 mb-1">{EDUCATION.period}</div>
                      <h3 className="text-lg font-bold text-white">{EDUCATION.degree}</h3>
                      <p className="text-sm text-slate-400 mt-0.5">
                        {EDUCATION.institution} · {EDUCATION.location}
                      </p>
                    </div>

                    <div className="space-y-3 pb-6 border-b border-slate-800/80">
                      <h3 className="text-sm font-bold text-white">Certifications</h3>
                      <ul className="space-y-2.5">
                        {CERTIFICATIONS.map((cert) => (
                          <li key={cert.title} className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                            <span className="font-medium text-slate-200">{cert.title}</span>
                            <span className="text-xs font-mono text-cyan-300">
                              {cert.issuer} · {cert.year}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2 text-sm text-slate-300">
                      <div>
                        <span className="font-semibold text-white">Target Roles: </span>
                        {PROFILE.interestRoles.join(' · ')}
                      </div>
                      <div>
                        <span className="font-semibold text-white">Languages: </span>
                        {PROFILE.languages.join(' · ')}
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Right: Prominent GitHub, LinkedIn & Direct Contact */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: 0.08, ease: SETTLE_EASE }}
                  className="lg:col-span-6"
                >
                  <div className="bg-[#0B1020] border border-slate-800/90 rounded-2xl p-6 sm:p-8 space-y-6 h-full flex flex-col justify-between">
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-cyan-400">Connect</p>
                      <h2 className="text-2xl font-bold tracking-tight text-white">
                        Open to AI / ML &amp; Generative AI Roles
                      </h2>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        Immediate joiner available for full-time engineering roles and internships. Reach out directly via email, phone, GitHub, or LinkedIn.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <motion.a
                        whileHover={{ x: 2 }}
                        transition={{ duration: 0.15, ease: SETTLE_EASE }}
                        href={PROFILE.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-4 bg-[#070B18] border border-slate-800 rounded-xl hover:border-violet-400/60 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <Github className="w-5 h-5 text-white shrink-0" />
                          <div className="min-w-0">
                            <div className="text-xs text-slate-400">GitHub</div>
                            <div className="text-sm font-semibold text-white truncate">
                              {PROFILE.githubHandle}
                            </div>
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" />
                      </motion.a>

                      <motion.a
                        whileHover={{ x: 2 }}
                        transition={{ duration: 0.15, ease: SETTLE_EASE }}
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-4 bg-[#070B18] border border-slate-800 rounded-xl hover:border-cyan-400/60 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <Linkedin className="w-5 h-5 text-cyan-300 shrink-0" />
                          <div className="min-w-0">
                            <div className="text-xs text-slate-400">LinkedIn</div>
                            <div className="text-sm font-semibold text-white truncate">
                              {PROFILE.linkedinHandle}
                            </div>
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" />
                      </motion.a>

                      <div className="flex items-center justify-between gap-3 p-4 bg-[#070B18] border border-slate-800 rounded-xl">
                        <a
                          href={`mailto:${PROFILE.email}`}
                          className="flex items-center gap-3 min-w-0 hover:text-cyan-300 transition-colors"
                        >
                          <Mail className="w-5 h-5 text-violet-300 shrink-0" />
                          <div className="min-w-0">
                            <div className="text-xs text-slate-400">Email</div>
                            <div className="text-sm font-semibold text-white truncate">
                              {PROFILE.email}
                            </div>
                          </div>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-800/80 hover:bg-slate-700 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <a
                          href={`tel:${PROFILE.phone}`}
                          className="flex items-center gap-3 p-4 bg-[#070B18] border border-slate-800 rounded-xl hover:border-slate-600 transition-colors"
                        >
                          <Phone className="w-4 h-4 text-cyan-300 shrink-0" />
                          <div className="min-w-0">
                            <div className="text-xs text-slate-400">Phone</div>
                            <div className="text-sm font-semibold text-white font-mono tabular-nums">
                              {PROFILE.phone}
                            </div>
                          </div>
                        </a>

                        <div className="flex items-center gap-3 p-4 bg-[#070B18] border border-slate-800 rounded-xl">
                          <MapPin className="w-4 h-4 text-emerald-300 shrink-0" />
                          <div className="min-w-0">
                            <div className="text-xs text-slate-400">Location</div>
                            <div className="text-sm font-semibold text-white truncate">
                              {PROFILE.location}
                            </div>
                          </div>
                        </div>
                      </div>

                      <motion.a
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.99 }}
                        transition={{ duration: 0.15, ease: SETTLE_EASE }}
                        href={PROFILE.resumePdfPath}
                        download={PROFILE.resumeFileName}
                        className="flex items-center justify-between p-4 bg-[#7C3AED] text-white rounded-xl hover:bg-[#8B5CF6] transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <Download className="w-5 h-5 shrink-0" />
                          <div className="min-w-0">
                            <div className="text-xs text-violet-100">Resume PDF</div>
                            <div className="text-sm font-semibold truncate">
                              {PROFILE.resumeFileName}
                            </div>
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 shrink-0" />
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        </main>

        {/* Quiet Editorial Footer */}
        <footer className="border-t border-slate-800/80 bg-[#050711]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div>
              &copy; {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
            </div>
            <div className="flex items-center gap-6">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-300 transition-colors"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-300 transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE.resumePdfPath}
                download={PROFILE.resumeFileName}
                className="hover:text-cyan-300 transition-colors"
              >
                Download Resume
              </a>
            </div>
          </div>
        </footer>

        {/* Interactive Live Demo Modal */}
        <LiveDemoModal project={activeDemo} onClose={closeDemo} />
      </div>
    </MotionConfig>
  );
}
