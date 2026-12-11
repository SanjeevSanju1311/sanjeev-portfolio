import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram, FaArrowRight } from 'react-icons/fa';
import resumeFile from '../assets/SANJEEV_RESUME.pdf';
import WebGLFluid from 'webgl-fluid';
import { SplitCharsReveal, SplitWordsReveal, LineMaskReveal, SoftTextReveal, ScrambleText } from './TextMotion';
import { LAZY_EASE } from '../utils/motion';

const FluidBackground = () => {
  const canvasRef = useRef(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (canvasRef.current && !initialized.current) {
      initialized.current = true;
      WebGLFluid(canvasRef.current, {
        TRIGGER: 'hover',
        IMMEDIATE: true,
        AUTO: false,
        INTERVAL: 3000,
        SIM_RESOLUTION: 128,
        DYE_RESOLUTION: 1024,
        CAPTURE_RESOLUTION: 512,
        DENSITY_DISSIPATION: 0.8, // Decreased so the colors stay on screen much longer
        VELOCITY_DISSIPATION: 1.2, // Smoother oily look
        PRESSURE: 0.1,
        PRESSURE_ITERATIONS: 20,
        CURL: 0, // No curl for maximum smoothness
        SPLAT_RADIUS: 0.35, // Reduced radius to prevent massive white blobs
        SPLAT_FORCE: 3000,  // Lower force to keep colors distinct
        SHADING: true,
        COLORFUL: true,
        COLOR_UPDATE_SPEED: 10,
        PAUSED: false,
        TRANSPARENT: true,
        BLOOM: false, // Turned off bloom to reduce the high glowing effect
        BLOOM_ITERATIONS: 8,
        BLOOM_RESOLUTION: 256,
        BLOOM_INTENSITY: 0.5,
        BLOOM_THRESHOLD: 0.6,
        BLOOM_SOFT_KNEE: 0.7,
        SUNRAYS: false, // Turned off sunrays to fix extreme white exposure
        SUNRAYS_RESOLUTION: 196,
        SUNRAYS_WEIGHT: 1.0,
      });
    }
  }, []);

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, overflow: 'hidden' }}>
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          pointerEvents: 'auto'
        }}
      />
    </div>
  );
};

const Home = () => {
  const { scrollY } = useScroll();
  const [mantraIdx, setMantraIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 960 : false
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 960);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const mantras = [
    {
      lead: 'Obsessed with',
      accent: 'clean code',
      tail: '& tactile motion.'
    },
    {
      lead: 'Turning smart',
      accent: 'AI systems',
      tail: 'into daily tools.'
    },
    {
      lead: 'Designing web',
      accent: 'interfaces',
      tail: 'that feel alive.'
    }
  ];

  // Auto-cycle kinetic manifesto line lazily
  useEffect(() => {
    const cycle = setInterval(() => {
      setMantraIdx((prev) => (prev + 1) % mantras.length);
    }, 4800);
    return () => clearInterval(cycle);
  }, [mantras.length]);

  // Dampen the scroll value for ultra-lazy, smooth scroll-outs
  const smoothScrollY = useSpring(scrollY, { damping: 40, stiffness: 40, mass: 2 });

  // Outbound Scroll Transforms
  const fadeOut = useTransform(smoothScrollY, [0, 600], [1, 0]);
  const heroY = useTransform(smoothScrollY, [0, 800], [0, -150]);

  const socialItems = [
    { Icon: FaGithub, link: 'https://github.com/SanjeevSanju1311', label: 'GitHub' },
    { Icon: FaLinkedin, link: 'https://linkedin.com/in/sanjeevk1311', label: 'LinkedIn' },
    { Icon: FaInstagram, link: 'https://www.instagram.com/kongu_sanju_?igsh=dzJ6Ym0xb29rb2Zs', label: 'Instagram' }
  ];

  const openRoles = [
    "FRONTEND DEVELOPER",
    "BACKEND DEVELOPER",
    "JAVA DEVELOPER",
    "SOFTWARE DEVELOPER",
    "REACT DEVELOPER",
    "UI UX DESIGNER",
    "VIBE CODER",
    "WEB DEVELOPER"
  ];

  return (
    <section id="home" className="home-section" data-theme="dark">
      <FluidBackground />

      {/* MAIN HERO CONTENT */}
      <motion.div
        className="hero-editorial-layout"
        style={isMobile ? undefined : { opacity: fadeOut, y: heroY }}
      >
        {/* TOP BAR */}
        <motion.div
          className="hero-top-bar"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.25, delay: 0.25, ease: LAZY_EASE }}
        >
          <div className="hud-status-badge">
            <span className="pulse-dot"></span>
            <ScrambleText text="AVAILABLE FOR WORK" className="hud-status-text" scrambleOnMount />
          </div>
        </motion.div>

        {/* HERO MAIN TWO-COLUMN GRID */}
        <div className="hero-main-grid">
          {/* LEFT COLUMN: MASSIVE BOLD TYPOGRAPHY */}
          <div className="hero-left-column">
            <div className="hero-title-group">
              <h1 className="hero-big-name">
                <SplitCharsReveal text="SANJEEV" delay={0.22} stagger={0.072} duration={1.3} inView={false} />
              </h1>
              <motion.div
                className="hero-developer-badge-wrapper"
                initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0, x: -20 }}
                animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1, x: 0 }}
                transition={{ duration: 1.15, delay: 0.62, ease: LAZY_EASE }}
              >
                <span className="hero-developer-badge">
                  <ScrambleText text="DEVELOPER" />
                </span>
              </motion.div>
            </div>

            <h2 className="hero-big-statement">
              <SplitWordsReveal
                inView={false}
                delay={0.75}
                stagger={0.08}
                duration={1.2}
                words={[
                  'Engineering',
                  'scalable',
                  'web',
                  'architectures',
                  'and',
                  { text: 'intelligent', className: 'hero-statement-highlight' },
                  'digital',
                  'products.'
                ]}
              />
            </h2>
          </div>

          {/* RIGHT COLUMN: OPEN KINETIC EDITORIAL STAGE & ACTIONS */}
          <div className="hero-right-column">
            <div className="hero-kinetic-stage">
              {/* ROTATING TYPOGRAPHIC SEAL + QUOTE */}
              <div className="hero-seal-row">
                <motion.a
                  href="#projects"
                  className="hero-orbit-seal"
                  aria-label="10 plus shipped works - explore projects"
                  initial={{ opacity: 0, scale: 0.78, rotate: -22 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ duration: 1.35, delay: 0.35, ease: LAZY_EASE }}
                >
                  <svg className="orbit-seal-svg" viewBox="0 0 140 140" aria-hidden="true">
                    <defs>
                      <path
                        id="heroSealCircle"
                        d="M 70, 70 m -52, 0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0"
                      />
                    </defs>
                    <text className="orbit-seal-text">
                      <textPath href="#heroSealCircle" textLength="320">
                        CODE • MOTION • AI SYSTEMS • WEB •
                      </textPath>
                    </text>
                  </svg>
                  <div className="orbit-seal-center">
                    <LineMaskReveal inView={false} delay={0.6} duration={1.1}>
                      <span className="seal-count">10+</span>
                    </LineMaskReveal>
                    <LineMaskReveal inView={false} delay={0.75} duration={1.0}>
                      <span className="seal-sub">WORKS</span>
                    </LineMaskReveal>
                  </div>
                </motion.a>

                <blockquote className="hero-editorial-quote">
                  <LineMaskReveal inView={false} delay={0.48} duration={1.25}>
                    <p className="editorial-quote-text">
                      <span className="quote-mark" aria-hidden="true">“</span>
                      I don’t wait for answers — I build{' '}
                      <em className="quote-serif-accent">solutions</em>{' '}
                      for the problems I face.
                      <span className="quote-mark" aria-hidden="true">”</span>
                    </p>
                  </LineMaskReveal>
                  <motion.footer
                    className="editorial-quote-attr"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1.1, delay: 0.82, ease: LAZY_EASE }}
                  >
                    <motion.span
                      className="quote-attr-dash"
                      aria-hidden="true"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 1.0, delay: 0.82, ease: LAZY_EASE }}
                      style={{ transformOrigin: 'left center' }}
                    />
                    <ScrambleText text="PROBLEM-FIRST ENGINEER" scrambleOnMount />
                  </motion.footer>
                </blockquote>
              </div>

              {/* KINETIC MASKED STATEMENT (ZERO BOXES) */}
              <motion.div
                className="hero-mantra-block"
                onClick={() => setMantraIdx((prev) => (prev + 1) % mantras.length)}
                title="Click to cycle"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.15, delay: 0.68, ease: LAZY_EASE }}
              >
                <div className="hero-mantra-viewport">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={mantraIdx}
                      className="hero-mantra-line"
                      initial={{ opacity: 0, y: 26 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -24 }}
                      transition={{ duration: 0.85, ease: LAZY_EASE }}
                    >
                      {mantras[mantraIdx].lead}{' '}
                      <span className="mantra-accent">{mantras[mantraIdx].accent}</span>{' '}
                      {mantras[mantraIdx].tail}
                    </motion.p>
                  </AnimatePresence>
                </div>

                {/* MINIMAL ANIMATED LIME HAIRLINE */}
                <div className="hero-mantra-rule">
                  <motion.span
                    key={mantraIdx}
                    className="hero-mantra-progress"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 4.8, ease: 'linear' }}
                  />
                </div>
              </motion.div>

              {/* OPEN EDITORIAL PROOF SPLIT (ZERO BOXES) */}
              <div className="hero-editorial-split">
                <div className="editorial-split-col">
                  <motion.span
                    className="split-accent-bar"
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.05, delay: 0.82, ease: LAZY_EASE }}
                    style={{ transformOrigin: 'left center' }}
                  />
                  <LineMaskReveal inView={false} delay={0.88} duration={1.15}>
                    <h3 className="split-headline">
                      ZERO <span className="split-lime">TEMPLATES</span>
                    </h3>
                  </LineMaskReveal>
                  <SoftTextReveal inView={false} as="p" className="split-copy" delay={1.04} duration={1.15} y={16}>
                    Every layout, micro-interaction, and backend API crafted from scratch.
                  </SoftTextReveal>
                </div>

                <motion.div
                  className="editorial-split-divider"
                  aria-hidden="true"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 1.15, delay: 0.88, ease: LAZY_EASE }}
                  style={{ transformOrigin: 'top center' }}
                />

                <div className="editorial-split-col">
                  <motion.span
                    className="split-accent-bar"
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.05, delay: 0.96, ease: LAZY_EASE }}
                    style={{ transformOrigin: 'left center' }}
                  />
                  <LineMaskReveal inView={false} delay={1.02} duration={1.15}>
                    <h3 className="split-headline">
                      AI <span className="split-lime">×</span> FULL-STACK
                    </h3>
                  </LineMaskReveal>
                  <SoftTextReveal inView={false} as="p" className="split-copy" delay={1.18} duration={1.15} y={16}>
                    Merging React, Node &amp; Java with Gemini and real-time intelligence.
                  </SoftTextReveal>
                </div>
              </div>
            </div>

            {/* BOTTOM RIGHT: SOCIALS & ACTION BUTTONS */}
            <div className="hero-bottom-actions">
              <div className="hero-social-row">
                {socialItems.map((item, idx) => (
                  <motion.a
                    key={idx}
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="hero-social-btn"
                    aria-label={item.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 0.75, y: 0 }}
                    whileHover={{ opacity: 1, y: -3, color: '#CCFF00' }}
                    transition={{ duration: 0.9, delay: 1.0 + idx * 0.12, ease: LAZY_EASE }}
                  >
                    <item.Icon />
                  </motion.a>
                ))}
              </div>

              <motion.div
                className="hero-action-buttons-group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.15, delay: 1.18, ease: LAZY_EASE }}
              >
                <a href="#projects" className="hero-btn-lime">
                  <ScrambleText text="EXPLORE PROJECTS" />
                  <FaArrowRight className="btn-arrow" />
                </a>
                <a href={resumeFile} target="_blank" rel="noreferrer" className="hero-btn-outline">
                  <ScrambleText text="RESUME" />
                </a>
              </motion.div>
            </div>
          </div>
        </div>

        {/* FULL BLEED NEON MARQUEE RIBBON WITH STICKY FIXED TEXT */}
        <div className="hero-running-marquee">
          <div className="marquee-fixed-badge">
            <span className="marquee-badge-dot">●</span>
            <ScrambleText text="OPEN ROLES" className="marquee-badge-title" />
          </div>

          <div className="marquee-track-container">
            <div className="marquee-track">
              {[1, 2, 3, 4].map((group) => (
                <div key={group} className="marquee-segment">
                  {openRoles.map((role, i) => (
                    <span key={i} className="marquee-item">
                      <span className="marquee-star">✦</span>
                      <span className="marquee-text">{role}</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Home;
