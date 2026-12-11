import { useRef, useState, useEffect } from 'react';
import { motion, useTransform, useSpring, useMotionValue, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap, FaNodeJs, FaJava, 
  FaGitAlt, FaDocker, FaFigma, FaGithub
} from 'react-icons/fa';
import { SiTailwindcss, SiExpress, SiMongodb, SiMysql, SiCanva } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { LineMaskReveal, SoftTextReveal, ScrambleText } from './TextMotion';
import { LAZY_EASE } from '../utils/motion';

const skillCategories = [
  {
    id: 0,
    title: "Frontend",
    tagline: "Modern UI / UX Architecture",
    description: "Crafting fluid, responsive interfaces and high-performance web experiences.",
    color: "#38BDF8",
    rgb: "56, 189, 248",
    bigTypo: "FRONTEND",
    icon: <FaReact className="card-main-icon" style={{ color: '#38BDF8' }} />,
    tabIcon: <FaReact color="#38BDF8" />,
    skills: [
      { name: "HTML", icon: <FaHtml5 color="#E34F26" /> },
      { name: "CSS", icon: <FaCss3Alt color="#1572B6" /> },
      { name: "JavaScript", icon: <FaJs color="#F7DF1E" /> },
      { name: "React.js", icon: <FaReact color="#38BDF8" /> },
      { name: "Tailwind", icon: <SiTailwindcss color="#06B6D4" /> },
      { name: "Bootstrap", icon: <FaBootstrap color="#7952B3" /> }
    ]
  },
  {
    id: 1,
    title: "Backend",
    tagline: "Scalable APIs & Services",
    description: "Developing robust, secure backend architectures and scalable microservices.",
    color: "#10B981",
    rgb: "16, 185, 129",
    bigTypo: "BACKEND",
    icon: <FaNodeJs className="card-main-icon" style={{ color: '#10B981' }} />,
    tabIcon: <FaNodeJs color="#10B981" />,
    skills: [
      { name: "Node.js", icon: <FaNodeJs color="#339933" /> },
      { name: "Express.js", icon: <SiExpress color='var(--text-primary)' /> },
      { name: "Java", icon: <FaJava color="#007396" /> },
      { name: "MongoDB", icon: <SiMongodb color="#47A248" /> },
      { name: "MySQL", icon: <SiMysql color="#4479A1" /> }
    ]
  },
  {
    id: 2,
    title: "Tools & Platforms",
    tagline: "DevOps, Cloud & Tooling",
    description: "Boosting velocity and precision with modern dev environments and pipelines.",
    color: "#F97316",
    rgb: "249, 115, 22",
    bigTypo: "TOOLING",
    icon: <FaGitAlt className="card-main-icon" style={{ color: '#F97316' }} />,
    tabIcon: <FaGitAlt color="#F97316" />,
    skills: [
      { name: "Git", icon: <FaGitAlt color="#F05032" /> },
      { name: "GitHub", icon: <FaGithub color='var(--text-primary)' /> },
      { name: "VS Code", icon: <VscVscode color="#007ACC" /> },
      { name: "Docker", icon: <FaDocker color="#2496ED" /> },
      { name: "Figma", icon: <FaFigma color="#F24E1E" /> },
      { name: "Canva", icon: <SiCanva color="#00C4CC" /> },
      { name: "Antigravity", icon: <div style={{fontWeight: 'bold', color: 'var(--text-primary)'}}>AG</div> }
    ]
  },
  {
    id: 3,
    title: "Soft Skills",
    tagline: "Leadership & Collaboration",
    description: "Interpersonal communication, adaptive leadership, and high-impact teamwork.",
    color: "#FBBF24",
    rgb: "251, 191, 36",
    bigTypo: "LEADERSHIP",
    icon: <div className="card-main-icon emoji-icon">🤝</div>,
    tabIcon: <span style={{ fontSize: '1rem' }}>🤝</span>,
    skills: [
      { name: "Communication", icon: "🗣️" },
      { name: "Leadership", icon: "👑" },
      { name: "Collaboration", icon: "👥" },
      { name: "Problem Solving", icon: "🧩" },
      { name: "Creative Thinking", icon: "💡" }
    ]
  },
  {
    id: 4,
    title: "AI Assistants",
    tagline: "Generative AI Engineering",
    description: "Leveraging cutting-edge AI architectures for rapid prototyping and automation.",
    color: "#A855F7",
    rgb: "168, 85, 247",
    bigTypo: "AI SYSTEMS",
    icon: <div className="card-main-icon emoji-icon">🤖</div>,
    tabIcon: <span style={{ fontSize: '1rem' }}>🤖</span>,
    skills: [
      { name: "ChatGPT", icon: "💬" },
      { name: "Claude", icon: "🧠" },
      { name: "Google Gemini", icon: "✨" },
      { name: "GitHub Copilot", icon: "✈️" }
    ]
  }
];

// Timeline parameters:
// Card 0 rests firmly centered for the first 16% of scroll while full-screen
// Cards 0 -> 4 transition smoothly across the active 64% range
// Card 4 (AI Assistants) rests firmly centered for the final 20% before unpinning to Projects
const START_BUFFER = 0.16;
const END_BUFFER = 0.20;
const ACTIVE_RANGE = 1.0 - START_BUFFER - END_BUFFER; // 0.64

const Skills = () => {
  const containerRef = useRef(null);
  const carouselRef = useRef(null);
  
  const [isMobile, setIsMobile] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const isProgrammaticRef = useRef(false);
  const lockTimerRef = useRef(null);
  const dragStartMotionVal = useRef(0);
  const hasMovedRef = useRef(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Motion value for the active index (float 0 to 4)
  const targetMotionIndex = useMotionValue(0);
  // Ultra-smooth "lazy luxury" spring for high-end cinematic momentum
  const smoothIndex = useSpring(targetMotionIndex, {
    damping: 30,
    stiffness: 75,
    mass: 0.85
  });

  // Track active index change to update state
  useMotionValueEvent(smoothIndex, "change", (latest) => {
    const rounded = Math.round(latest);
    if (rounded >= 0 && rounded < skillCategories.length && rounded !== activeIndex) {
      setActiveIndex(rounded);
    }
  });

  // Ground-truth scroll tracking based on container's actual viewport position (rect.top)
  useEffect(() => {
    if (isMobile) return;

    const handleScrollProgress = () => {
      if (!containerRef.current || isDragging || isProgrammaticRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const scrollableDistance = containerRef.current.offsetHeight - window.innerHeight;
      if (scrollableDistance <= 0) return;

      // 1. While the section is entering the viewport (rect.top > 0),
      // Card 0 (Frontend) is 100% LOCKED at index 0. Cards NEVER move prematurely.
      if (rect.top > 0) {
        if (targetMotionIndex.get() !== 0) {
          targetMotionIndex.set(0);
        }
        return;
      }

      // 2. The section has reached or passed top: 0 (pinned full screen).
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / scrollableDistance));

      let target = 0;
      if (progress <= START_BUFFER) {
        // Card 0 (Frontend) stays firmly centered for the first 16% of scroll while full-screen!
        target = 0;
      } else if (progress >= 1.0 - END_BUFFER) {
        // Card 4 (AI Assistants) stays firmly centered for the last 20% before going down!
        target = skillCategories.length - 1;
      } else {
        // Active scrubbing zone: smoothly scrub through cards 0 -> 4
        const normalized = (progress - START_BUFFER) / ACTIVE_RANGE;
        target = normalized * (skillCategories.length - 1);
      }

      targetMotionIndex.set(target);
    };

    // Initial check on mount
    handleScrollProgress();

    // Listen to native window scroll and resize
    window.addEventListener('scroll', handleScrollProgress, { passive: true });
    window.addEventListener('resize', handleScrollProgress);

    // Also sync directly with Lenis smooth scroll updates
    let unsubscribeLenis = null;
    if (window.__lenis) {
      window.__lenis.on('scroll', handleScrollProgress);
      unsubscribeLenis = () => window.__lenis.off('scroll', handleScrollProgress);
    } else {
      const checkLenis = setInterval(() => {
        if (window.__lenis) {
          clearInterval(checkLenis);
          window.__lenis.on('scroll', handleScrollProgress);
          unsubscribeLenis = () => window.__lenis.off('scroll', handleScrollProgress);
        }
      }, 100);
      setTimeout(() => clearInterval(checkLenis), 2000);
    }

    return () => {
      window.removeEventListener('scroll', handleScrollProgress);
      window.removeEventListener('resize', handleScrollProgress);
      if (unsubscribeLenis) unsubscribeLenis();
    };
  }, [isMobile, isDragging]);

  const setProgrammaticLock = (duration = 900) => {
    isProgrammaticRef.current = true;
    if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    lockTimerRef.current = setTimeout(() => {
      isProgrammaticRef.current = false;
    }, duration);
  };

  const goToCard = (index) => {
    const target = Math.max(0, Math.min(skillCategories.length - 1, index));
    setProgrammaticLock(900);
    targetMotionIndex.set(target);
    setActiveIndex(target);

    // Sync window scroll if on desktop
    if (!isMobile && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const containerTop = window.scrollY + rect.top;
      const scrollable = containerRef.current.offsetHeight - window.innerHeight;
      if (scrollable > 0) {
        let targetScrollProgress = 0;
        if (target === 0) {
          targetScrollProgress = START_BUFFER * 0.5;
        } else if (target === skillCategories.length - 1) {
          targetScrollProgress = (1.0 - END_BUFFER) + (END_BUFFER * 0.5);
        } else {
          targetScrollProgress = START_BUFFER + (target / (skillCategories.length - 1)) * ACTIVE_RANGE;
        }

        const targetScrollY = containerTop + targetScrollProgress * scrollable;
        
        if (window.__lenis) {
          window.__lenis.scrollTo(targetScrollY, { duration: 0.8 });
        } else {
          window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
        }
      }
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.7 && rect.bottom > window.innerHeight * 0.3;
      if (!inView) return;

      if (e.key === 'ArrowRight') {
        goToCard(activeIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        goToCard(activeIndex - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  // Drag handlers
  const handleDragStart = () => {
    setIsDragging(true);
    hasMovedRef.current = false;
    dragStartMotionVal.current = targetMotionIndex.get();
    setProgrammaticLock(1400);
  };

  const handleDrag = (event, info) => {
    if (Math.abs(info.offset.x) > 6) {
      hasMovedRef.current = true;
    }
    const step = isMobile ? 180 : 270;
    const deltaIndex = -info.offset.x / step;
    const rawVal = dragStartMotionVal.current + deltaIndex;
    const clamped = Math.max(-0.25, Math.min(skillCategories.length - 0.75, rawVal));
    targetMotionIndex.set(clamped);
  };

  const handleDragEnd = (event, info) => {
    setIsDragging(false);
    setTimeout(() => {
      hasMovedRef.current = false;
    }, 120);

    const step = isMobile ? 180 : 270;
    let delta = 0;
    
    // Swipe threshold & velocity detection
    if (info.offset.x < -35 || info.velocity.x < -200) {
      delta = 1;
    } else if (info.offset.x > 35 || info.velocity.x > 200) {
      delta = -1;
    } else {
      delta = Math.round(-info.offset.x / step);
    }

    const currentBase = Math.round(dragStartMotionVal.current);
    const target = Math.max(0, Math.min(skillCategories.length - 1, currentBase + delta));
    goToCard(target);
  };

  const handleCardClick = (index) => {
    if (isDragging || hasMovedRef.current) return;
    goToCard(index);
  };

  const activeCat = skillCategories[activeIndex] || skillCategories[0];

  return (
    <section 
      ref={containerRef} 
      id="skills" 
      className="skills-scroll-container"
    >
      <div 
        className="skills-sticky-wrapper"
        style={{
          '--cat-color': activeCat.color,
          '--cat-rgb': activeCat.rgb
        }}
      >
        
        {/* Pure Plain Black Background */}
        <div className="skills-cinematic-bg" aria-hidden="true" />

        {/* Header */}
        <div className="skills-header-3d">
          <motion.div 
            className="eyebrow-badge"
            initial={{ opacity: 0, y: -14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.1, ease: LAZY_EASE }}
          >
            <span className="dot" style={{ background: activeCat.color }}></span> 
            <ScrambleText text="WHAT I DO BEST" />
          </motion.div>
          
          <h2 className="section-title">
            <LineMaskReveal delay={0.12} duration={1.25} inline>
              <span className="title-solid" style={{ color: 'var(--text-primary)' }}>MY</span>
            </LineMaskReveal>{' '}
            <LineMaskReveal delay={0.28} duration={1.25} inline>
              <span style={{ color: activeCat.color, transition: 'color 0.6s ease' }}>SKILLS</span>
            </LineMaskReveal>
          </h2>

          {/* Quick-Access Category Navigation Tabs */}
          <div className="skills-category-tabs">
            {skillCategories.map((cat, idx) => {
              const isActive = activeIndex === idx;
              return (
                <motion.button
                  key={cat.id}
                  className={`category-tab-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => goToCard(idx)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.9, delay: 0.16 + idx * 0.09, ease: LAZY_EASE }}
                  style={{
                    '--tab-color': cat.color,
                    '--tab-rgb': cat.rgb
                  }}
                  type="button"
                >
                  <span className="tab-icon">{cat.tabIcon}</span>
                  <span className="tab-label">{cat.title}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryPill"
                      className="category-active-glow-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* 3D Coverflow Deck with Drag & Swipe Gesture Handling */}
        <div className="coverflow-stage-wrapper">
          <motion.div 
            className="coverflow-container" 
            ref={carouselRef}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragStart={handleDragStart}
            onDrag={handleDrag}
            onDragEnd={handleDragEnd}
            style={{
              cursor: isDragging ? 'grabbing' : 'grab'
            }}
          >
            {skillCategories.map((category, index) => {
              return (
                <SkillCard 
                  key={category.id} 
                  category={category} 
                  index={index} 
                  currentIndex={smoothIndex}
                  isMobile={isMobile}
                  isCenterCard={activeIndex === index}
                  onCardClick={handleCardClick}
                />
              );
            })}
          </motion.div>
        </div>

        {/* Clean Interactive Pagination Dots */}
        <div className="skills-pagination-dots">
          {skillCategories.map((cat, idx) => (
            <button
              key={cat.id}
              className={`pagination-dot ${activeIndex === idx ? 'is-active' : ''}`}
              onClick={() => goToCard(idx)}
              style={{
                '--dot-color': cat.color,
                '--dot-rgb': cat.rgb
              }}
              aria-label={`Jump to ${cat.title}`}
              type="button"
            >
              <span className="dot-inner" />
            </button>
          ))}
        </div>

        {/* Bottom Tech Dock with Interactive Hover */}
        <div className="tech-dock-container">
          <div className="tech-dock-label">
            <span className="line"></span>
            <span>TECH I WORK WITH</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={activeCat.id}
                className="cat-badge"
                style={{ color: activeCat.color, display: 'inline-block' }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.55, ease: LAZY_EASE }}
              >
                • {activeCat.title.toUpperCase()}
              </motion.span>
            </AnimatePresence>
            <span className="line"></span>
          </div>
          
          <div 
            className="tech-dock"
            style={{
              borderColor: `rgba(${activeCat.rgb}, 0.28)`,
              boxShadow: `0 12px 30px rgba(0, 0, 0, 0.6), 0 0 30px rgba(${activeCat.rgb}, 0.12)`
            }}
          >
            <AnimatePresence mode="popLayout">
              {activeCat.skills.map((skill, i) => (
                <motion.div 
                  key={skill.name}
                  className="tech-icon-item"
                  initial={{ opacity: 0, scale: 0.72, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.72, y: -14 }}
                  whileHover={{ y: -6, scale: 1.15 }}
                  transition={{ duration: 0.5, delay: i * 0.05, ease: LAZY_EASE }}
                >
                  <div className="dock-icon-wrapper" style={{ fontSize: '1.35rem', display: 'flex' }}>
                    {skill.icon}
                  </div>
                  <span style={{ color: activeCat.color }}>{skill.name}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <SoftTextReveal className="tech-dock-footer" delay={0.22} duration={1.25} y={16}>
            <div className="star-icon" style={{ color: activeCat.color }}>★</div> 
            Always learning. Always building.{' '}
            <span style={{ color: activeCat.color, transition: 'color 0.6s ease' }}>Always improving.</span>
          </SoftTextReveal>
        </div>

      </div>
    </section>
  );
};

// Glassmorphic 3D Skill Card with Clean Coverflow
const SkillCard = ({ category, index, currentIndex, isMobile, isCenterCard, onCardClick }) => {
  const distance = useTransform(currentIndex, (val) => index - val);

  // Responsive X position offsets
  const xOffsetsDesktop = [-540, -360, -200, 0, 200, 360, 540];
  const xOffsetsMobile = [-340, -230, -130, 0, 130, 230, 340];
  const xOffset = useTransform(
    distance,
    [-3, -2, -1, 0, 1, 2, 3],
    isMobile ? xOffsetsMobile : xOffsetsDesktop
  );

  // Z position (Depth)
  const zOffset = useTransform(
    distance,
    [-3, -2, -1, 0, 1, 2, 3],
    [-220, -150, -70, 35, -70, -150, -220]
  );

  // Scale: Active card is crisp & elevated
  const scale = useTransform(
    distance,
    [-3, -2, -1, 0, 1, 2, 3],
    isMobile ? [0.72, 0.8, 0.9, 1.02, 0.9, 0.8, 0.72] : [0.72, 0.8, 0.9, 1.02, 0.9, 0.8, 0.72]
  );

  // 3D Perspective Rotation around Y-axis: signature Coverflow fold
  const rotateY = useTransform(
    distance,
    [-3, -2, -1, 0, 1, 2, 3],
    [30, 24, 16, 0, -16, -24, -30]
  );

  // Opacity
  const opacity = useTransform(
    distance,
    [-3, -2, -1, 0, 1, 2, 3],
    [0, 0.35, 0.88, 1, 0.88, 0.35, 0]
  );

  // Darken side cards for contrast
  const brightness = useTransform(
    distance,
    [-2, -1, 0, 1, 2],
    [0.35, 0.6, 1, 0.6, 0.35]
  );

  // Z-Index layer sorting
  const zIndex = useTransform(distance, (val) => 100 - Math.round(Math.abs(val) * 15));

  // Dynamic Border & Glow for active center card
  const isCenter = useTransform(distance, (val) => Math.abs(val) < 0.5);
  const borderColor = useTransform(isCenter, (center) => 
    center ? category.color : 'rgba(255, 255, 255, 0.08)'
  );
  const boxShadow = useTransform(isCenter, (center) =>
    center 
      ? `0 25px 60px rgba(0, 0, 0, 0.85), 0 0 50px rgba(${category.rgb}, 0.32), inset 0 1px 1px rgba(255, 255, 255, 0.25)` 
      : '0 10px 25px rgba(0, 0, 0, 0.5), 0 0 0px transparent'
  );

  return (
    <motion.div 
      className={`coverflow-card ${isCenterCard ? 'is-active-card' : 'is-side-card'}`}
      onClick={() => onCardClick(index)}
      style={{
        x: xOffset,
        z: zOffset,
        scale,
        rotateY,
        opacity,
        filter: useTransform(brightness, (b) => `brightness(${b})`),
        borderColor,
        boxShadow,
        zIndex,
        pointerEvents: useTransform(distance, (val) => Math.abs(val) > 2.2 ? 'none' : 'auto'),
        '--card-color': category.color,
        '--card-rgb': category.rgb
      }}
      whileHover={!isCenterCard ? { scale: 0.92, transition: { duration: 0.2 } } : {}}
    >
      {/* Top Header with Category Badge and Index Counter */}
      <div className="card-top-bar">
        <span className="card-badge-pill" style={{ color: category.color }}>
          <span className="card-badge-dot" style={{ background: category.color }} />
          <span>{category.title}</span>
        </span>
        <span className="card-index-indicator">0{index + 1} / 0{skillCategories.length}</span>
      </div>

      <div className="card-content-top">
        <div className="card-main-icon-wrapper">
          {category.icon}
        </div>
        <motion.h3
          animate={{ y: isCenterCard ? 0 : 6, opacity: isCenterCard ? 1 : 0.78 }}
          transition={{ duration: 0.75, ease: LAZY_EASE }}
        >
          {category.title}
        </motion.h3>
        <motion.span
          className="card-tagline"
          animate={{ opacity: isCenterCard ? 1 : 0.68 }}
          transition={{ duration: 0.75, delay: 0.08, ease: LAZY_EASE }}
        >
          {category.tagline}
        </motion.span>
        <motion.p
          animate={{ y: isCenterCard ? 0 : 6, opacity: isCenterCard ? 1 : 0.72 }}
          transition={{ duration: 0.85, delay: 0.14, ease: LAZY_EASE }}
        >
          {category.description}
        </motion.p>
      </div>

      <div className="card-skills-grid">
        {category.skills.map((skill, idx) => (
          <div key={idx} className="skill-pill">
            <span className="skill-icon">{skill.icon}</span>
            <span className="skill-name">{skill.name}</span>
          </div>
        ))}
      </div>

      {/* Interior Ambient Glow Sheen */}
      <div 
        className="card-ambient-flare" 
        style={{
          background: `radial-gradient(circle at 50% 0%, rgba(${category.rgb}, 0.16) 0%, transparent 70%)`
        }} 
      />
    </motion.div>
  );
};

export default Skills;
