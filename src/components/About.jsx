import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import IdentityCard3D from './IdentityCard3D';
import { SplitWordsReveal, LineMaskReveal, SoftTextReveal, ScrambleText } from './TextMotion';
import { LAZY_EASE } from '../utils/motion';

const About = ({ onExplorePotential }) => {
  const roles = [
    "Software Developer",
    "Frontend Developer",
    "Backend Developer",
    "Fullstack Developer",
    "UI / UX Designer"
  ];

  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [roles.length]);

  const containerRef = useRef(null);

  return (
    <section 
      id="about" 
      ref={containerRef} 
      className="about-viewport-section"
    >
      {/* 1. Midnight Cyber Architectural Grid */}
      <div className="about-architectural-grid" aria-hidden="true" />

      {/* 2. Deep Royal Sapphire & Electric Cyan Atmospheric Blooms */}
      <div className="about-luxury-bloom bloom-royal-blue" aria-hidden="true" />
      <div className="about-luxury-bloom bloom-electric-cyan" aria-hidden="true" />
      <div className="about-luxury-bloom bloom-deep-indigo" aria-hidden="true" />

      {/* 3. Fluid Non-Boxy Layout Container */}
      <div className="about-fluid-container">
        
        {/* Unified Two-Column Layout: Left Narrative + Right Elevated 3D Identity Badge */}
        <div className="about-editorial-columns">
          
          {/* LEFT COLUMN: Hero Grand Title + Narrative Bio + Core Capabilities */}
          <div className="editorial-col left-col">
            
            {/* Left: HI I AM SANJEEV + DYNAMIC ROTATING ROLE (Changes every 2s) */}
            <div className="about-kinetic-hero">
              <motion.div
                className="about-meta-kicker"
                initial={{ opacity: 0, x: -22 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.15, ease: LAZY_EASE }}
              >
                <span className="kicker-beacon-dot" />
                <ScrambleText text="01 // DOSSIER & ARCHITECTURE" className="kicker-id-tag" />
              </motion.div>

              <h1 className="about-grand-title">
                <span className="hero-greeting-line">
                  <SplitWordsReveal
                    words={['HI,', 'I', 'AM', 'SANJEEV']}
                    delay={0.14}
                    stagger={0.08}
                    duration={1.25}
                    inView
                  />
                </span>
                <span className="hero-role-line">
                  <motion.span
                    className="role-prefix"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 1.1, delay: 0.35, ease: LAZY_EASE }}
                  >
                    I AM A{' '}
                  </motion.span>
                  <span className="dynamic-role-slot">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={roles[roleIdx]}
                        initial={{ opacity: 0, y: 34, filter: "blur(10px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: -28, filter: "blur(10px)" }}
                        transition={{ duration: 0.8, ease: LAZY_EASE }}
                        className="dynamic-role-text"
                      >
                        {roles[roleIdx]}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </span>
              </h1>
            </div>

            {/* 01 // Biography & Craft Heading */}
            <div className="col-header-line">
              <LineMaskReveal delay={0.15} duration={1.15}>
                <span className="col-num">01</span>
              </LineMaskReveal>
              <LineMaskReveal delay={0.24} duration={1.2}>
                <span className="col-heading">BIOGRAPHY &amp; CRAFT</span>
              </LineMaskReveal>
              <motion.span
                className="col-hairline"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.35, delay: 0.3, ease: LAZY_EASE }}
                style={{ transformOrigin: 'left center' }}
              />
            </div>

            {/* Narrative Prose */}
            <div className="editorial-bio-prose">
              <SoftTextReveal as="p" className="bio-lead-paragraph" delay={0.2} duration={1.3} y={26}>
                I'm a final year student and passionate web developer who loves{' '}
                <span className="cyan-glow-word">turning ideas into real, impactful digital experiences</span>. 
                I build applications that are fast, accessible, and visually engaging.
              </SoftTextReveal>
              <SoftTextReveal as="p" className="bio-body-paragraph" delay={0.36} duration={1.3} y={26}>
                I believe in writing{' '}
                <span className="cyan-glow-word">clean code</span>, crafting{' '}
                <span className="cyan-glow-word">smooth animations</span>, and delivering{' '}
                <span className="cyan-glow-word">seamless user experiences</span>. 
                My focus is bridging complex logic and beautiful design to build robust, scalable solutions.
              </SoftTextReveal>
            </div>

            {/* 02 // Core Capabilities */}
            <div className="col-header-line" style={{ marginTop: '1.2rem' }}>
              <LineMaskReveal delay={0.15} duration={1.15}>
                <span className="col-num">02</span>
              </LineMaskReveal>
              <LineMaskReveal delay={0.24} duration={1.2}>
                <span className="col-heading">CORE CAPABILITIES</span>
              </LineMaskReveal>
              <motion.span
                className="col-hairline"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.35, delay: 0.3, ease: LAZY_EASE }}
                style={{ transformOrigin: 'left center' }}
              />
            </div>

            <div className="editorial-capabilities-grid">
              {[
                {
                  title: 'FULL-STACK ARCHITECTURE',
                  desc: 'End-to-end web apps with scalable database schemas and modern frontend systems.'
                },
                {
                  title: 'INTERACTIVE MOTION & FRONTEND',
                  desc: 'Fluid micro-interactions, responsive layouts, and accessible interfaces in React.'
                },
                {
                  title: 'BACKEND & REST APIS',
                  desc: 'Secure authentication flows, server-side logic, and database management with Node.js.'
                },
                {
                  title: 'UI / UX PROTOTYPING',
                  desc: 'Bridging Figma design files into pixel-perfect, production-ready code.'
                }
              ].map((cap, idx) => (
                <motion.div
                  key={cap.title}
                  className="capability-card"
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 1.1, delay: 0.14 * idx, ease: LAZY_EASE }}
                >
                  <div className="cap-header">
                    <span className="cap-sparkle">✦</span>
                    <LineMaskReveal delay={0.18 + 0.12 * idx} duration={1.1} inline>
                      <span className="cap-title">{cap.title}</span>
                    </LineMaskReveal>
                  </div>
                  <SoftTextReveal as="p" className="cap-desc" delay={0.28 + 0.12 * idx} duration={1.15} y={14}>
                    {cap.desc}
                  </SoftTextReveal>
                </motion.div>
              ))}
            </div>

          </div>

          {/* RIGHT COLUMN: 3D Interactive Flippable Identity Card + Bottom Status & Socials */}
          <div className="editorial-col right-col id-card-col">
            <IdentityCard3D onExplorePotential={onExplorePotential} />

            {/* Below ID Card: Design • Code • Impact + Active Status + Crisp Visible Social Icons */}
            <motion.div
              className="id-card-sub-attraction"
              initial={{ opacity: 0.25, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.85, ease: LAZY_EASE }}
            >
              {/* 1. Small attractive non-boxy text: Design • Code • Impact */}
              <div className="sub-ethos-row">
                <ScrambleText text="DESIGN" className="ethos-word" />
                <span className="ethos-dot">✦</span>
                <ScrambleText text="CODE" className="ethos-word" />
                <span className="ethos-dot">✦</span>
                <ScrambleText text="IMPACT" className="ethos-word" />
              </div>

              {/* 2. Available for Internships & Full-Time Roles with blinking active green dot */}
              <div className="sub-active-status-row">
                <span className="active-live-pulse-dot" />
                <span className="active-status-text">Available for Internships &amp; Full-Time Roles</span>
              </div>

              {/* 3. High-contrast social icons */}
              <div className="sub-social-links-row">
                <a
                  href="https://github.com/SanjeevSanju1311"
                  target="_blank"
                  rel="noreferrer"
                  className="sub-social-icon-btn"
                  title="GitHub"
                  aria-label="GitHub"
                >
                  <FaGithub size={17} />
                </a>
                <a
                  href="https://linkedin.com/in/sanjeevk1311"
                  target="_blank"
                  rel="noreferrer"
                  className="sub-social-icon-btn"
                  title="LinkedIn"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin size={17} />
                </a>
                <a
                  href="https://www.instagram.com/kongu_sanju_?igsh=dzJ6Ym0xb29rb2Zs"
                  target="_blank"
                  rel="noreferrer"
                  className="sub-social-icon-btn"
                  title="Instagram"
                  aria-label="Instagram"
                >
                  <FaInstagram size={17} />
                </a>
              </div>
            </motion.div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default About;