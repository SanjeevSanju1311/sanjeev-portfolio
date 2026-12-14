import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowUpRight, ArrowRight, AlertCircle, Sparkles } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import { ScrambleText, SplitWordsReveal } from './TextMotion';
import { LAZY_EASE } from '../utils/motion';
import flowcraftImg from '../assets/flowcraft.jpg';
import studyhubImg from '../assets/studyhub.jpg';
import upiSplitImg from '../assets/upi split.jpg';
import palletteLabImg from '../assets/color palette.jpg';
import termsguardImg from '../assets/termsguard.jpg';
import collectionImg from '../assets/collection.jpg';
import linkifyImg from '../assets/linkify.jpg';
import catchyImg from '../assets/catchy.jpg';
import luminaImg from '../assets/lumina.jpg';
import modaImg from '../assets/moda.jpg';
import examImg from '../assets/exam.jpg';
import xenthisImg from '../assets/xenthis.jpg';
import qrGeneratorImg from '../assets/QR generator.jpg';
import calculatorImg from '../assets/calculator.jpg';
import todoImg from '../assets/todo.jpg';

const Projects = ({ onShowAll }) => {
  const featuredProjects = mockProjects.slice(0, 5);
  const totalStops = featuredProjects.length + 1; // 5 featured + 1 archive card
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Ground-truth scroll tracking: Project 1 stays 100% locked until #projects reaches viewport top
  useEffect(() => {
    const updateActiveFromScroll = () => {
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      // Lock Project 1 (FlowCraft) until section top reaches the top edge of viewport
      if (rect.top > 2) {
        setActiveIndex((prev) => (prev === 0 ? prev : 0));
        return;
      }

      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));

      let nextIdx;
      if (progress < 0.20) nextIdx = 0;
      else if (progress < 0.37) nextIdx = 1;
      else if (progress < 0.54) nextIdx = 2;
      else if (progress < 0.71) nextIdx = 3;
      else if (progress < 0.87) nextIdx = 4;
      else nextIdx = 5;

      setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    window.addEventListener('resize', updateActiveFromScroll);

    let unsubscribeLenis = null;
    let checkLenis = null;
    if (window.__lenis) {
      window.__lenis.on('scroll', updateActiveFromScroll);
      unsubscribeLenis = () => window.__lenis?.off('scroll', updateActiveFromScroll);
    } else {
      checkLenis = setInterval(() => {
        if (window.__lenis) {
          clearInterval(checkLenis);
          window.__lenis.on('scroll', updateActiveFromScroll);
          unsubscribeLenis = () => window.__lenis?.off('scroll', updateActiveFromScroll);
        }
      }, 100);
    }

    return () => {
      window.removeEventListener('scroll', updateActiveFromScroll);
      window.removeEventListener('resize', updateActiveFromScroll);
      if (checkLenis) clearInterval(checkLenis);
      if (unsubscribeLenis) unsubscribeLenis();
    };
  }, []);

  // Pre-decode all featured & collection images on mount for 0ms instant switching
  useEffect(() => {
    const urls = [...mockProjects.slice(0, 5).map((p) => p.image), collectionImg];
    urls.forEach((src) => {
      const img = new Image();
      img.src = src;
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
    });
  }, []);

  const scrollToProject = (idx) => {
    const el = containerRef.current;
    if (!el) return;
    const startTop = el.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const stopCenters = [0.08, 0.28, 0.45, 0.62, 0.79, 0.94];
    const targetProgress = stopCenters[idx] ?? 0;
    const targetTop = startTop + scrollable * targetProgress;
    if (window.__lenis) {
      window.__lenis.scrollTo(targetTop, { duration: 0.8 });
    } else {
      window.scrollTo({
        top: targetTop,
        behavior: 'smooth'
      });
    }
  };

  const isArchiveStop = activeIndex >= featuredProjects.length;
  const activeProject = isArchiveStop ? null : featuredProjects[activeIndex];
  const activeTitle = isArchiveStop ? 'All Collection' : activeProject.title;
  const activeSubtitle = isArchiveStop
    ? '15+ Full-Stack, AI & Frontend Engineering Builds'
    : activeProject.subtitle;

  return (
    <section
      className="projects-section"
      id="projects"
      ref={containerRef}
    >
      {/* Single 100vh Sticky Showcase Stage */}
      <div className="projects-sticky-stage">
        {/* Left-Side Big Bold Upright Top-to-Bottom RECENT WORKS */}
        <div className="projects-vertical-rail" aria-hidden="true">
          <div className="vertical-rail-col col-solid">
            {'RECENT'.split('').map((ch, idx) => (
              <motion.span
                key={`r-${idx}`}
                className="vertical-rail-char"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.9, delay: idx * 0.08, ease: LAZY_EASE }}
              >
                {ch}
              </motion.span>
            ))}
          </div>
          <div className="vertical-rail-col col-accent">
            {'WORKS'.split('').map((ch, idx) => (
              <motion.span
                key={`w-${idx}`}
                className="vertical-rail-char"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.9, delay: 0.25 + idx * 0.08, ease: LAZY_EASE }}
              >
                {ch}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Right-Edge Progress Dots */}
        <AnimatePresence>
          {isVisible && (
            <motion.div
              className="project-progress-dots"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.45, ease: LAZY_EASE }}
            >
              {Array.from({ length: totalStops }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`progress-dot ${activeIndex === idx ? 'active' : ''}`}
                  onClick={() => scrollToProject(idx)}
                  aria-label={
                    idx < featuredProjects.length
                      ? `Jump to ${featuredProjects[idx].title}`
                      : 'Jump to All Collection'
                  }
                  title={
                    idx < featuredProjects.length
                      ? featuredProjects[idx].title
                      : 'All Collection'
                  }
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Centered Non-Boxy Editorial Stage */}
        <div className="projects-stage-shell">
          {/* TOP: Giant Bold Active Project Name + Italic Serif Subtitle */}
          <header className="projects-top-active-bar">
            <div className="projects-mobile-kicker">
              <span>RECENT</span> <span className="kicker-accent">WORKS</span>
            </div>
            <div className="projects-active-name-mask">
              <AnimatePresence mode="wait" initial={false}>
                <motion.h2
                  key={activeTitle}
                  className="projects-active-big-title"
                  initial={{ y: '45%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1, transition: { duration: 0.92, ease: LAZY_EASE } }}
                  exit={{ y: '-35%', opacity: 0, transition: { duration: 0.28, ease: LAZY_EASE } }}
                >
                  {activeTitle}
                </motion.h2>
              </AnimatePresence>
            </div>
            <div className="projects-active-subtitle-mask">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={activeSubtitle}
                  className="projects-active-subtitle"
                  initial={{ y: '45%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1, transition: { duration: 0.96, delay: 0.06, ease: LAZY_EASE } }}
                  exit={{ y: '-35%', opacity: 0, transition: { duration: 0.28, ease: LAZY_EASE } }}
                >
                  {activeSubtitle}
                </motion.p>
              </AnimatePresence>
            </div>
          </header>

          {/* MIDDLE ROW: Pre-Mounted Smooth Lazy Crossfade Cards + Open Unboxed Right Spec Rail */}
          <div className="projects-showcase-grid">
            <div className="project-pull-stage">
              {featuredProjects.map((proj, idx) => {
                const isCurrent = !isArchiveStop && activeIndex === idx;
                return (
                  <motion.div
                    key={proj.id}
                    className="project-card-new project-pull-card"
                    initial={false}
                    animate={{
                      opacity: isCurrent ? 1 : 0,
                      scale: isCurrent ? 1 : 0.985
                    }}
                    transition={{
                      opacity: { duration: 0.92, ease: LAZY_EASE },
                      scale: { duration: 1.05, ease: LAZY_EASE }
                    }}
                    style={{
                      zIndex: isCurrent ? 2 : 1,
                      pointerEvents: isCurrent ? 'auto' : 'none'
                    }}
                    onClick={() => isCurrent && setSelectedProject(proj)}
                    aria-hidden={!isCurrent}
                  >
                    <ProjectCard project={proj} />
                  </motion.div>
                );
              })}

              <motion.div
                className="project-card-new project-pull-card"
                initial={false}
                animate={{
                  opacity: isArchiveStop ? 1 : 0,
                  scale: isArchiveStop ? 1 : 0.985
                }}
                transition={{
                  opacity: { duration: 0.92, ease: LAZY_EASE },
                  scale: { duration: 1.05, ease: LAZY_EASE }
                }}
                style={{
                  zIndex: isArchiveStop ? 2 : 1,
                  pointerEvents: isArchiveStop ? 'auto' : 'none'
                }}
                onClick={onShowAll}
                aria-hidden={!isArchiveStop}
              >
                <div className="collection-card-inner">
                  <img
                    src={collectionImg}
                    alt="Project Collection"
                    className="collection-card-bg"
                    loading="eager"
                    decoding="sync"
                  />
                  <div className="collection-card-scrim" />
                  <div className="rotating-border-container">
                    <motion.div
                      className="rotating-border-spinner"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                    />
                    <motion.div
                      className="collection-drawer-btn"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                    >
                      <ScrambleText text="Show All Collection" />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* RIGHT SIDE: Open Unboxed Live Demo, GitHub & Tech Stack Spec Rail */}
            <aside className="project-right-rail">
              <AnimatePresence mode="wait" initial={false}>
                {!isArchiveStop ? (
                  <motion.div
                    key={`rail-${activeProject.id}`}
                    className="project-rail-inner"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.95, delay: 0.05, ease: LAZY_EASE } }}
                    exit={{ opacity: 0, y: -10, transition: { duration: 0.28, ease: LAZY_EASE } }}
                  >
                    <div className="rail-section">
                      <span className="rail-kicker">DEPLOYMENTS &amp; SOURCE</span>
                      <div className="rail-action-buttons">
                        <a
                          href={activeProject.liveLink}
                          target="_blank"
                          rel="noreferrer"
                          className="rail-btn rail-btn-live"
                        >
                          <span className="live-status-dot" aria-hidden="true" />
                          <ExternalLink size={15} />
                          <ScrambleText text="LIVE DEMO" />
                          <ArrowUpRight size={15} className="rail-btn-arrow" />
                        </a>

                        <a
                          href={activeProject.githubLink}
                          target="_blank"
                          rel="noreferrer"
                          className="rail-btn rail-btn-github"
                        >
                          <FaGithub size={16} />
                          <ScrambleText text="GITHUB REPO" />
                          <ArrowUpRight size={15} className="rail-btn-arrow" />
                        </a>
                      </div>
                    </div>

                    <div className="rail-section">
                      <span className="rail-kicker">TECH STACK</span>
                      <div className="rail-stack-list">
                        {activeProject.skills.map((skill, idx) => (
                          <motion.span
                            key={skill}
                            className="rail-stack-pill"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, delay: 0.08 + idx * 0.06, ease: LAZY_EASE }}
                          >
                            {skill}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      className="rail-details-link"
                      onClick={() => setSelectedProject(activeProject)}
                    >
                      <span className="rail-details-text">READ FULL OVERVIEW</span>
                      <ArrowUpRight size={15} className="rail-details-arrow" />
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="rail-archive"
                    className="project-rail-inner"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.95, delay: 0.05, ease: LAZY_EASE } }}
                    exit={{ opacity: 0, y: -10, transition: { duration: 0.28, ease: LAZY_EASE } }}
                  >
                    <div className="rail-section">
                      <span className="rail-kicker">COMPLETE ARCHIVE</span>
                      <p className="rail-archive-note">
                        Explore all 15+ full-stack, generative AI, and creative web builds across my repository collection.
                      </p>
                      <button
                        type="button"
                        onClick={onShowAll}
                        className="rail-btn rail-btn-live"
                      >
                        <Sparkles size={15} />
                        <ScrambleText text="OPEN ALL PROJECTS" />
                        <ArrowUpRight size={15} className="rail-btn-arrow" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </aside>
          </div>

          {/* BOTTOM: Open Unboxed Problem → Solution Editorial Strip */}
          <div className="project-problem-solution-bar">
            <AnimatePresence mode="wait" initial={false}>
              {!isArchiveStop ? (
                <motion.div
                  key={`ps-${activeProject.id}`}
                  className="ps-columns"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.95, delay: 0.08, ease: LAZY_EASE } }}
                  exit={{ opacity: 0, y: -10, transition: { duration: 0.28, ease: LAZY_EASE } }}
                >
                  <div className="ps-card ps-problem">
                    <motion.div
                      className="ps-top-rule problem-rule"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.75, delay: 0.08, ease: LAZY_EASE }}
                      style={{ transformOrigin: 'left center' }}
                    />
                    <div className="ps-label-row">
                      <span className="ps-index">01</span>
                      <AlertCircle size={14} className="ps-icon-problem" />
                      <span className="ps-label">THE PROBLEM</span>
                    </div>
                    <p className="ps-copy">
                      <SplitWordsReveal
                        inView={false}
                        words={activeProject.problem.split(' ')}
                        delay={0.08}
                        stagger={0.022}
                        duration={0.85}
                      />
                    </p>
                  </div>

                  <motion.div
                    className="ps-vertical-divider"
                    aria-hidden="true"
                    initial={{ opacity: 0, scaleY: 0.4 }}
                    animate={{ opacity: 1, scaleY: 1 }}
                    transition={{ duration: 0.8, delay: 0.16, ease: LAZY_EASE }}
                  >
                    <div className="ps-divider-beam">
                      <span className="ps-beam-pulse" />
                    </div>

                    <div className="ps-bridge-connector">
                      <span className="ps-bridge-line">
                        <span className="ps-bridge-runner" />
                      </span>
                      <div className="ps-bridge-node">
                        <span className="ps-bridge-ring" />
                        <span className="ps-bridge-ring ps-bridge-ring-delay" />
                        <span className="ps-arrow-conveyor">
                          <ArrowRight size={15} className="ps-arrow-icon ps-arrow-lead" />
                          <ArrowRight size={15} className="ps-arrow-icon ps-arrow-trail" />
                        </span>
                      </div>
                    </div>
                  </motion.div>

                  <div className="ps-card ps-solution">
                    <motion.div
                      className="ps-top-rule solution-rule"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.85, delay: 0.34, ease: LAZY_EASE }}
                      style={{ transformOrigin: 'left center' }}
                    />
                    <div className="ps-label-row">
                      <span className="ps-index">02</span>
                      <Sparkles size={14} className="ps-icon-solution" />
                      <span className="ps-label">THE SOLUTION</span>
                    </div>
                    <p className="ps-copy">
                      <SplitWordsReveal
                        inView={false}
                        words={activeProject.solution.split(' ')}
                        delay={0.28}
                        stagger={0.022}
                        duration={0.85}
                      />
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="ps-archive"
                  className="ps-archive-banner"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.72, ease: LAZY_EASE }}
                >
                  <span className="ps-label">FULL ENGINEERING CATALOG</span>
                  <p className="ps-copy">
                    From enterprise assessment dashboards and vision stylists to developer tools — click above to browse every build.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const mockProjects = [
  {
    id: 1,
    title: 'FlowCraft',
    subtitle: 'Visual Diagramming & Flowchart Studio',
    problem: 'Mapping software architectures and DevOps pipelines usually forces developers into bloated paid tools or mandatory cloud logins.',
    solution: 'Engineered a zero-backend browser studio with React Flow, Dagre auto-layout, IndexedDB storage, an AI diagram assistant, and crisp exports.',
    overview: [
      'FlowCraft is a modern, high-craft visual diagramming studio and flowchart editor built to turn complex architectures, DevOps pipelines, database schemas, and product workflows into clear diagrams directly in the browser.',
      'Unlike heavyweight desktop tools or subscription-locked cloud whiteboards, every diagram, reusable asset, version snapshot, and custom canvas background is stored locally in IndexedDB with full undo/redo history and instant JSON backup portability.'
    ],
    features: [
      { title: 'Interactive Flowchart Canvas', detail: 'Drag-and-drop editing across 14 standard shapes, 145+ Lucide icons in 16 categories, smart orthogonal/curved connectors, and inline label styling.' },
      { title: 'Automatic Dagre Layouts', detail: 'One-click Top-to-Bottom and Left-to-Right graph formatting with intelligent handle routing, snap-to-grid guides, minimap preview, and multi-select alignment.' },
      { title: 'FlowCraft AI Assistant', detail: 'Generate full structured blueprints from prompts or shorthand arrow syntax ("Start -> Validate -> Save -> End"), plus live graph audits.' },
      { title: 'Multi-Format Export Pipeline', detail: 'Export crisp transparent PNGs, JPEGs, scalable vectors (SVG), fitted PDF documents via jsPDF, or full editable JSON snapshots.' }
    ],
    architecture: [
      'Built on React 19, TypeScript, and Vite 8, combining @xyflow/react v13 for interactive node/edge rendering with Dagre graph layout algorithms and Zustand state stores.',
      'Client persistence is powered by Dexie over IndexedDB across four dedicated tables (diagrams, folders, versions, and uploaded image assets), paired with html-to-image and jsPDF for zero-server document exports.'
    ],
    description: 'A browser-based visual diagramming studio and flowchart editor engineered with React Flow, Dagre auto-layout, and IndexedDB persistence.',
    image: flowcraftImg,
    skills: ['TypeScript', 'React', 'React Flow', 'Tailwind'],
    liveLink: 'https://flowcraft-builder.vercel.app/',
    githubLink: 'https://github.com/SanjeevSanju1311/FlowCraft'
  },
  {
    id: 2,
    title: 'Linkify',
    subtitle: 'Global Secure File Sharing Platform',
    problem: 'Sharing large files or sensitive documents across devices often risks privacy, hits strict size caps, or requires slow sign-up flows.',
    solution: 'Built an end-to-end encrypted, zero-friction file sharing platform powered by Node.js, Express, and MongoDB for fast cross-device transfers.',
    overview: [
      'Linkify is an ultra-secure, zero-friction file sharing platform engineered for seamless cross-device transfers across phones, laptops, and desktops without mandatory account creation.',
      'Users can upload documents, code bundles, or media assets and immediately generate time-bounded, shareable retrieval links or QR codes protected by encrypted storage pipelines.'
    ],
    features: [
      { title: 'Zero-Signup Instant Sharing', detail: 'Drag, drop, and generate shareable links in seconds without forcing senders or recipients through onboarding barriers.' },
      { title: 'End-to-End Protected Transfers', detail: 'Secured payload handling and scoped token links designed so only intended recipients can retrieve shared bundles.' },
      { title: 'Cross-Platform Responsive UI', detail: 'Adaptive React interface tuned for quick mobile uploads, real-time progress feedback, and effortless one-tap link copying.' },
      { title: 'Multi-Format File Support', detail: 'Handles documents, images, archives, and media payloads reliably across desktop and mobile browsers.' }
    ],
    architecture: [
      'Implemented with a decoupled MERN stack featuring a React frontend styled for rapid interactions and a Node.js + Express REST backend managing upload streams and metadata.',
      'MongoDB tracks expiring file records, download counts, and short-link mappings cleanly for reliable cleanup and sub-second lookup latency.'
    ],
    description: 'An encrypted, zero-friction file sharing platform built with React, Node.js, Express, and MongoDB.',
    image: linkifyImg,
    skills: ['Node.js', 'Express', 'React', 'MongoDB'],
    liveLink: 'https://linkify-share-pro.vercel.app/',
    githubLink: 'https://github.com/SanjeevSanju1311/Linkify'
  },
  {
    id: 3,
    title: 'UPI-Split',
    subtitle: 'Precision Group Expense & UPI Splitter',
    problem: 'Group trip expenses suffer from rounding discrepancies and awkward manual switching between calculators and UPI QR payment apps.',
    solution: 'Created a mobile-first PWA combining Decimal.js exact arithmetic with an integrated QR scanner and instant dynamic UPI payment QR generation.',
    overview: [
      'UPI-Split is a mobile-ready progressive web application built to simplify group trips, shared apartment bills, and instant peer-to-peer UPI settlements without awkward spreadsheet math.',
      'Instead of forcing users to calculate shares in one app and open a separate payment app manually, UPI-Split computes exact balances and generates ready-to-scan UPI payment QR codes right inside the settlement flow.'
    ],
    features: [
      { title: 'Decimal.js Exact Accounting', detail: 'Eliminates floating-point penny drift across uneven group splits, shared line items, and multi-payer settlements.' },
      { title: 'Dynamic UPI QR Generation', detail: 'Automatically creates standard UPI deep-link QR codes pre-filled with exact settlement amounts via qrcode.react.' },
      { title: 'Integrated Camera QR Scanner', detail: 'Built-in live QR scanning powered by @yudiel/react-qr-scanner and jsQR to capture recipient UPI IDs in one tap.' },
      { title: 'Installable Offline-Ready PWA', detail: 'Configured via vite-plugin-pwa with crisp Framer Motion transitions for native-feeling mobile usability on the go.' }
    ],
    architecture: [
      'Built using React 19, TypeScript, Tailwind CSS v4, and React Router, with Decimal.js handling every financial computation to guarantee deterministic paise/cent accuracy.',
      'Framer Motion orchestrates smooth modal transitions for payment QR drawers, while vite-plugin-pwa caches core assets for reliable spotty-network travel scenarios.'
    ],
    description: 'A mobile-ready PWA combining Decimal.js accounting, QR scanning, and dynamic UPI payment QR generation.',
    image: upiSplitImg,
    skills: ['React', 'Tailwind', 'PWA', 'Framer Motion'],
    liveLink: 'https://upi-money-split.vercel.app/',
    githubLink: 'https://github.com/SanjeevSanju1311/UPI-Split'
  },
  {
    id: 4,
    title: 'PalletteLab',
    subtitle: 'Privacy-First Color & Gradient Studio',
    problem: 'Designers extracting color palettes and auditing WCAG contrast often have to upload unreleased brand assets to third-party servers.',
    solution: 'Built a 100% client-side studio using ColorThief, Canvas API, and Gemini AI to extract gradients, verify AAA contrast, and export CSS or Tailwind tokens.',
    overview: [
      'PalletteLab is a browser-native color extraction, gradient discovery, and accessibility compliance studio crafted for UI/UX designers and frontend engineers.',
      'All image sampling runs strictly locally inside your browser without uploading proprietary mockups or unreleased artwork to remote servers, paired with instant developer-ready code exports.'
    ],
    features: [
      { title: '100% Local Color Extraction', detail: 'Samples dominant color spectrums directly from dropped or pasted images using Canvas pixel analysis and ColorThief.' },
      { title: 'WCAG AAA Contrast Auditor', detail: 'Evaluates text-to-background pairings against WCAG AA and AAA readability tables before components reach production.' },
      { title: 'Linear Gradient Detector & Precision Lens', detail: 'Automatically derives smooth multi-stop gradients and provides an interactive pixel-level sampler for manual refinement.' },
      { title: 'One-Click Code Export & AI Naming', detail: 'Generates semantic palette names via Google GenAI and exports ready-to-paste CSS variables, Tailwind classes, or JSON.' }
    ],
    architecture: [
      'Engineered with React 19, Vite, and Tailwind CSS v4 alongside Motion for fluid interactive palette transitions and Canvas-Confetti feedback.',
      'Uses ColorThief, color-namer, and react-dropzone for local pixel quantization, enriched optionally with @google/genai for contextual palette naming.'
    ],
    description: 'A browser-native color extraction, gradient detection, and WCAG contrast auditing tool with instant CSS/Tailwind exports.',
    image: palletteLabImg,
    skills: ['React', 'Tailwind', 'Gemini', 'Canvas API'],
    liveLink: 'https://palettelab-ai.vercel.app/',
    githubLink: 'https://github.com/SanjeevSanju1311/PalletteLab'
  },
  {
    id: 5,
    title: 'TermsGuard AI',
    subtitle: 'AI Legal Policy & Risk Analyzer',
    problem: 'Everyday users blindly accept 50-page Terms & Conditions filled with hidden data-selling clauses and risky legal commitments.',
    solution: 'Engineered a Gemini-powered legal auditor that turns dense policies into a real-time Trust Score, clause risk alerts, and private in-memory Q&A.',
    overview: [
      'TermsGuard AI is an intelligent legal document auditor designed to protect users from signing away privacy, data rights, or hidden fees buried inside convoluted Terms & Conditions and Privacy Policies.',
      'Within seconds of pasting policy text, it distills thousands of legal words into plain-English insights, visual category breakdowns, and an actionable safety score without storing user documents.'
    ],
    features: [
      { title: 'Real-Time Trust Score (0–100)', detail: 'Computes an immediate risk index alongside visual category breakdowns across Privacy, Data Usage, and Legal Liability.' },
      { title: 'Malicious Clause Alerts', detail: 'Flags red-flag language such as third-party data resale, forced arbitration, silent auto-renewals, and broad IP claims.' },
      { title: '30-Second Executive Summary', detail: 'Condenses multi-page legal agreements into crystal-clear bullet points highlighting what actually affects the user.' },
      { title: 'Interactive Document Q&A', detail: 'Ask natural questions like "Can they delete my account without notice?" and get cited plain-English answers strictly in-memory.' }
    ],
    architecture: [
      'Built on React 19, Tailwind CSS v4, and React Router DOM with structured markdown rendering via react-markdown and fluid Motion transitions.',
      'Powered by @google/genai (Gemini Flash/Pro models) with zero server persistence so sensitive legal contracts remain transient and private.'
    ],
    description: 'An AI legal policy auditor powered by Google Gemini with real-time Trust Scores, clause alerts, and private document Q&A.',
    image: termsguardImg,
    skills: ['React', 'Gemini', 'Tailwind', 'Motion'],
    liveLink: 'https://terms-gaurd-ai.vercel.app/',
    githubLink: 'https://github.com/SanjeevSanju1311/TermsGaurd-AI'
  },
  {
    id: 6,
    title: 'StudyHub',
    subtitle: 'Collaborative Group Study Materials Hub',
    overview: [
      'StudyHub (PeerDesk) is a collaborative academic workspace tailored for student peer groups to organize shared links, unit notes, and exam resources cleanly in one place.',
      'Instead of losing helpful drive links and lecture PDFs in noisy chat threads, everything is structured by semester, subject, and unit with transparent contributor attribution.'
    ],
    features: [
      { title: 'Semester, Subject & Unit Hierarchy', detail: 'Fast drill-down navigation keeping syllabus units, lecture notes, and reference links neatly organized.' },
      { title: 'Contributor Attribution', detail: 'Every shared resource tracks who uploaded or curated it for clear peer accountability.' },
      { title: 'AI Study Assistance', detail: 'Integrated Google Gemini support to help summarize, clarify, and query academic notes.' },
      { title: 'Persistent Peer Sync', detail: 'Real-time multi-user persistence backed by Supabase and an Express TypeScript API.' }
    ],
    architecture: [
      'Developed with React 19, TypeScript, Tailwind CSS v4, Motion animations, and Supabase PostgreSQL schema orchestration via an Express server.'
    ],
    description: 'A collaborative study material hub organized by semester, subject, and unit with contributor attribution and Supabase persistence.',
    image: studyhubImg,
    skills: ['TypeScript', 'React', 'Supabase', 'Gemini'],
    liveLink: 'https://studyhub-eta-three.vercel.app',
    githubLink: 'https://github.com/SanjeevSanju1311/StudyHub'
  },
  {
    id: 7,
    title: 'Catchey',
    subtitle: 'Musical Emotion & Sentiment Engine',
    overview: [
      'Catchey is an AI-driven emotional soundscape generator that reads user sentiment and curates personalized auditory atmospheres matched to mood and focus states.',
      'Combining interactive audio frequency visualizers with procedural Web Audio synthesis, it creates an immersive sensory bridge between human emotion and generative sound.'
    ],
    features: [
      { title: 'Sentiment-Driven Curation', detail: 'Maps expressive user mood inputs into tailored harmonic progressions and ambient textures.' },
      { title: 'Live Audio Visualizer Canvas', detail: 'Real-time frequency spectrum and particle reactions synchronized tightly to audio output.' },
      { title: 'Web Audio API Synthesis', detail: 'Low-latency browser-native mixing, filtering, and atmospheric layering with zero external audio plugins.' }
    ],
    architecture: [
      'Engineered using React, Tailwind CSS, the browser Web Audio API graph, and AI sentiment scoring endpoints for seamless real-time playback.'
    ],
    description: 'An AI-powered emotional soundscape generator with interactive visualizers and Web Audio synthesis.',
    image: catchyImg,
    skills: ['React', 'Web Audio API', 'Tailwind', 'AI Integration'],
    liveLink: 'https://catchey-sound.vercel.app/',
    githubLink: 'https://github.com/SanjeevSanju1311/Catchey'
  },
  {
    id: 8,
    title: 'Lumina AI',
    subtitle: 'Neural Knowledge & Insights Engine',
    overview: [
      'Lumina AI is an enterprise intelligence hub engineered to ingest, index, and query complex multidimensional documents and datasets in natural language.',
      'Built around modern RAG pipelines and vector search, it converts unstructured archives into immediate, cited executive insights and interactive visualizations.'
    ],
    features: [
      { title: 'Semantic Document Indexing', detail: 'Chunks and embeds uploaded PDFs, notes, and reports into high-dimensional vector indices for accurate retrieval.' },
      { title: 'Multi-Step LLM Orchestration', detail: 'LangChain-powered reasoning chains synthesizing cited answers directly from indexed source passages.' },
      { title: 'Executive Analytics UI', detail: 'High-contrast React workspace for inspecting insights, trends, and document sources side by side.' }
    ],
    architecture: [
      'Combines a responsive React frontend with a high-throughput Python + FastAPI backend orchestrating LangChain workflows and vector embeddings.'
    ],
    description: 'An enterprise intelligence hub powered by FastAPI, LangChain, and vector embeddings for instant insights.',
    image: luminaImg,
    skills: ['React', 'Python', 'FastAPI', 'LangChain'],
    liveLink: 'https://lumina-ai-hub.vercel.app/',
    githubLink: 'https://github.com/SanjeevSanju1311/Lumina-AI'
  },
  {
    id: 9,
    title: 'Moda AI',
    subtitle: 'AI Fashion Consultant & Analyzer',
    overview: [
      'Moda AI is a computer vision fashion assistant that evaluates uploaded outfit photos to provide color harmonization scoring, silhouette feedback, and styling recommendations.',
      'Built to act like an on-demand digital stylist, it bridges garment classification and aesthetic color theory inside a sleek modern React interface.'
    ],
    features: [
      { title: 'Visual Outfit Diagnostics', detail: 'Detects garment categories, fabric tones, and seasonal balance from uploaded photography.' },
      { title: 'Color Harmonization Engine', detail: 'Suggests complementary outerwear, footwear, and accessory pairings tailored to skin tone and palette.' },
      { title: 'Wardrobe Pairing Feed', detail: 'Curates cohesive outfit variations for casual, formal, and creative dress codes.' }
    ],
    architecture: [
      'Built with TypeScript, React, and Tailwind CSS connected to computer vision inference endpoints for fast image diagnostics.'
    ],
    description: 'A computer vision fashion platform offering real-time outfit diagnostics, color harmony analysis, and wardrobe advice.',
    image: modaImg,
    skills: ['TypeScript', 'React', 'Tailwind', 'Computer Vision'],
    liveLink: 'https://moda-ai-fashion.vercel.app/',
    githubLink: 'https://github.com/SanjeevSanju1311/Moda-AI'
  },
  {
    id: 10,
    title: 'Exam Pro',
    subtitle: 'Advanced Assessment Dashboard',
    overview: [
      'Exam Pro is a full-featured online examination and institutional analytics suite designed to run reliable timed assessments with automated grading and live candidate telemetry.',
      'It supports real-time integrity monitoring alongside instant post-test performance diagnostics so educators and learners get immediate feedback.'
    ],
    features: [
      { title: 'Timed Assessment Engine', detail: 'Auto-saving response state, question navigation matrix, and deterministic submission locks.' },
      { title: 'Integrity & Telemetry Monitoring', detail: 'Tab-switch detection, focus tracking, and session logs to safeguard high-stakes testing.' },
      { title: 'AI Performance Diagnostics', detail: 'Gemini-assisted weak-topic identification and percentile benchmarking immediately after test completion.' }
    ],
    architecture: [
      'Frontend crafted in React and Tailwind CSS paired with a Node/Express assessment API backend and Gemini diagnostic integration.'
    ],
    description: 'An online testing and analytics suite with anti-cheat telemetry, live monitoring, and AI performance diagnostics.',
    image: examImg,
    skills: ['React', 'Gemini', 'Tailwind', 'AI Integration'],
    liveLink: 'https://exam-pro-system.vercel.app/',
    githubLink: 'https://github.com/SanjeevSanju1311/Exam-Pro'
  },
  {
    id: 11,
    title: 'AI Summarizer',
    subtitle: 'Smart Study & Quiz Companion',
    overview: [
      'AI Summarizer is an academic study copilot built as part of the Exam Pro ecosystem to condense lengthy textbooks, research papers, and lecture transcripts into structured notes.',
      'To maximize active recall rather than passive reading, it also generates customizable practice quizzes directly from any uploaded topic.'
    ],
    features: [
      { title: 'Key-Point Distillation', detail: 'Extracts core definitions, formulas, and executive takeaways from dense study material.' },
      { title: 'Auto-Generated Practice Quizzes', detail: 'Creates instant multiple-choice self-checks with explanations anchored to the source notes.' },
      { title: 'Clean Reading Mode', detail: 'Distraction-free typographic view optimized for fast pre-exam revision.' }
    ],
    architecture: [
      'React frontend communicating with a Node.js + OpenAI API summarization pipeline.'
    ],
    description: 'An intelligent study companion that converts dense research papers and textbooks into summaries and active recall quizzes.',
    image: examImg,
    skills: ['React', 'Node.js', 'OpenAI API'],
    liveLink: 'https://ai-summarizer-pro.vercel.app/',
    githubLink: 'https://github.com/SanjeevSanju1311/AI-Summarizer'
  },
  {
    id: 12,
    title: 'Xenthis',
    subtitle: 'Tech Agency Website',
    overview: [
      'Xenthis is a high-converting digital agency landing experience crafted to present custom software engineering, cloud infrastructure, and UI design services.',
      'Built around crisp editorial typography and 60fps scroll choreography, every section smoothly guides prospective clients from capability discovery to inquiry.'
    ],
    features: [
      { title: '60fps Scroll Choreography', detail: 'Silky Framer Motion section transitions and responsive interactive hover micro-states.' },
      { title: 'Service & Case Study Grid', detail: 'Clear capability breakdowns covering web engineering, cloud scaling, and brand systems.' },
      { title: 'Mobile-First Responsiveness', detail: 'Fluid typography and adaptive grid layouts tuned across mobile, tablet, and widescreen displays.' }
    ],
    architecture: [
      'Built with React, Framer Motion, and Tailwind CSS for clean modular styling and fast static edge delivery.'
    ],
    description: 'A modern digital agency website showcasing bespoke software development and cloud services with smooth Framer Motion transitions.',
    image: xenthisImg,
    skills: ['React', 'Framer Motion', 'Tailwind'],
    liveLink: 'https://xenthis-agency.vercel.app/',
    githubLink: 'https://github.com/SanjeevSanju1311/Xenthis'
  },
  {
    id: 13,
    title: 'QR Code Generator 2.0',
    subtitle: 'Dynamic QR Code Creator',
    overview: [
      'QR Code Generator 2.0 is a client-side utility designed to create crisp, brandable vector and raster QR codes directly in the browser without watermarks.',
      'Users can customize foreground/background gradients, error correction levels, and corner geometry with instant live Canvas preview and high-res download.'
    ],
    features: [
      { title: 'Live Canvas Rendering', detail: 'Updates QR matrices instantaneously on every keystroke for URLs, Wi-Fi payloads, and text.' },
      { title: 'Brand Customization', detail: 'Adjust colors, padding quiet zones, and download print-ready PNG assets cleanly.' }
    ],
    architecture: [
      'Built using vanilla JavaScript, HTML5 Canvas API drawing routines, and modern responsive CSS3.'
    ],
    description: 'A client-side utility for generating customizable high-resolution QR codes with custom colors and instant downloads.',
    image: qrGeneratorImg,
    skills: ['JavaScript', 'Canvas API', 'CSS3'],
    liveLink: 'https://qr-code-gen-v2.vercel.app/',
    githubLink: 'https://github.com/SanjeevSanju1311/QR-Code-Generator'
  },
  {
    id: 14,
    title: 'Responsive Calculator',
    subtitle: 'Web-Based Calculator',
    overview: [
      'Responsive Calculator is a tactile arithmetic and expression utility built with full keyboard shortcut support, expression history, and crisp neumorphic glass surfaces.',
      'Designed for zero input lag across desktop keyboards and touch devices alike.'
    ],
    features: [
      { title: 'Full Keyboard Bindings', detail: 'Supports numeric keys, operators, Enter evaluation, and Backspace editing natively.' },
      { title: 'Persistent Tape History', detail: 'Displays recent evaluated expressions so multi-step calculations remain easy to verify.' }
    ],
    architecture: [
      'Implemented with clean semantic HTML5, modern CSS3 Grid layouts, and vanilla JavaScript evaluation logic.'
    ],
    description: 'A tactile web calculator featuring keyboard hotkeys, calculation history, and responsive neumorphic UI.',
    image: calculatorImg,
    skills: ['HTML5', 'CSS3', 'JavaScript'],
    liveLink: 'https://responsive-calc-pro.vercel.app/',
    githubLink: 'https://github.com/SanjeevSanju1311/Calculator'
  },
  {
    id: 15,
    title: 'TaskMaster To-Do',
    subtitle: 'Interactive Task Manager',
    overview: [
      'TaskMaster To-Do is a lightweight productivity manager crafted to organize daily workflows using priority filters, status toggles, and zero-latency local storage persistence.',
      'Every task edit, completion toggle, and board update syncs immediately in the browser without requiring logins.'
    ],
    features: [
      { title: 'Priority & Status Filters', detail: 'Quickly sort active, completed, and high-priority items in a clean distraction-free layout.' },
      { title: 'Instant LocalStorage Sync', detail: 'Preserves daily tasks reliably across refreshes directly in browser storage.' }
    ],
    architecture: [
      'Developed with React, Tailwind CSS, and browser LocalStorage persistence hooks.'
    ],
    description: 'A clean productivity manager featuring priority categorization, instant filtering, and browser LocalStorage sync.',
    image: todoImg,
    skills: ['React', 'Tailwind', 'LocalStorage'],
    liveLink: 'https://taskmaster-todo.vercel.app/',
    githubLink: 'https://github.com/SanjeevSanju1311/Todo-App'
  }
];

export default Projects;
