import { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, animate } from 'framer-motion';
import { MapPin, Phone, ShieldCheck, Sparkles, ArrowUpRight, RotateCw, Award, Terminal, Download } from 'lucide-react';
import { LineMaskReveal, SoftTextReveal, ScrambleText } from './TextMotion';
import aboutImage from '../assets/image.png';
import resumeFile from '../assets/SANJEEV_RESUME.pdf';

const IdentityCard3D = ({ onExplorePotential }) => {
  const containerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const hasDraggedRef = useRef(false);

  // Motion values for physical displacement
  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);

  // Spring physics for smooth following
  const smoothX = useSpring(cardX, { stiffness: 280, damping: 15, mass: 0.7 });
  const smoothY = useSpring(cardY, { stiffness: 280, damping: 15, mass: 0.7 });

  // Separate motion value for the pendulum swing angle so we can trigger natural damped oscillations
  const swingAngle = useMotionValue(0);
  const smoothSwing = useSpring(swingAngle, { stiffness: 220, damping: 12 });

  // 3D angles derived from motion and hover
  const hoverRotateX = useMotionValue(0);
  const hoverRotateY = useMotionValue(0);
  const smoothHoverX = useSpring(hoverRotateX, { stiffness: 200, damping: 18 });
  const smoothHoverY = useSpring(hoverRotateY, { stiffness: 200, damping: 18 });

  // Smooth flip motion value (0 = front face, 180 = back face)
  const flipValue = useMotionValue(0);
  const smoothFlip = useSpring(flipValue, { stiffness: 170, damping: 22, mass: 0.8 });

  // Animate flip when state changes
  useEffect(() => {
    flipValue.set(isFlipped ? 180 : 0);
  }, [isFlipped, flipValue]);

  // Pendulum roll (rotateZ): combines swing angle and horizontal drag displacement
  const rotateZ = useTransform([smoothSwing, smoothX], ([swing, x]) => {
    return swing + (x * -0.2);
  });

  // Pitch tilt (rotateX): tilts toward viewer as it's pulled down + mouse hover tilt
  const rotateX = useTransform([smoothY, smoothHoverX], ([y, hx]) => {
    return (y * -0.18) + hx;
  });

  // Yaw tilt (rotateY): slight side turn + mouse hover tilt + 180deg flip!
  const rotateY = useTransform([smoothX, smoothHoverY, smoothFlip], ([x, hy, flip]) => {
    return (x * 0.12) + hy + flip;
  });

  // Dynamic strap height: long, elegant base tag length (~140px), extends naturally as pulled down!
  const baseStrapHeight = 140;
  const strapHeight = useTransform(smoothY, (y) => Math.max(baseStrapHeight, baseStrapHeight + y));

  // Dynamic strap angle pointing toward the card
  const strapRotate = useTransform([smoothX, smoothY], ([x, y]) => {
    const totalDist = baseStrapHeight + y;
    const rad = Math.atan2(x, totalDist);
    return -(rad * (180 / Math.PI));
  });

  // Specular sheen highlight coordinate that glides across the card
  const glareX = useTransform(smoothX, [-100, 100], [20, 80]);
  const glareY = useTransform(smoothY, [0, 140], [20, 80]);

  // Dynamic shadow displacement & scale beneath card
  const shadowX = useTransform(smoothX, (x) => x * 0.5);
  const shadowY = useTransform(smoothY, [0, 140], [24, 60]);
  const shadowScale = useTransform(smoothY, [0, 140], [1, 1.2]);
  const shadowBlur = useTransform(smoothY, [0, 140], [25, 55]);
  const shadowOpacity = useTransform(smoothY, [0, 140], [0.65, 0.85]);

  // Ambient gentle floating pendulum sway when idle
  useEffect(() => {
    let controls;
    if (!isDragging && !isHovered) {
      controls = animate(swingAngle, [0, 1.6, -1.6, 1.1, -1.1, 0], {
        duration: 7.5,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "mirror"
      });
    }
    return () => controls && controls.stop();
  }, [isDragging, isHovered, swingAngle]);

  // Handle 3D perspective tilt on mouse hover
  const handleMouseMove = (e) => {
    if (isDragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;

    hoverRotateY.set((mouseX / (rect.width / 2)) * 8);
    hoverRotateX.set(-(mouseY / (rect.height / 2)) * 8);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    hoverRotateX.set(0);
    hoverRotateY.set(0);
  };

  // Drag start
  const handleDragStart = () => {
    setIsDragging(true);
    hasDraggedRef.current = false;
  };

  // Dragging movement
  const handleDrag = () => {
    hasDraggedRef.current = true;
  };

  // When drag ends: release with authentic damped pendulum physics!
  const handleDragEnd = () => {
    setIsDragging(false);
    const releaseX = cardX.get();
    const releaseY = cardY.get();

    // Damped harmonic pendulum oscillation on release
    const initialTilt = (releaseX * -0.32) + (releaseY > 20 ? (releaseX >= 0 ? 8 : -8) : 0);

    if (Math.abs(initialTilt) > 2) {
      animate(
        swingAngle,
        [
          initialTilt,
          -initialTilt * 0.68,
          initialTilt * 0.44,
          -initialTilt * 0.26,
          initialTilt * 0.12,
          -initialTilt * 0.05,
          0
        ],
        {
          duration: 2.2,
          ease: "easeOut"
        }
      );
    } else {
      animate(
        swingAngle,
        [4, -3.5, 2.5, -1.5, 0.8, 0],
        {
          duration: 1.8,
          ease: "easeOut"
        }
      );
    }

    // Keep hasDraggedRef true for a tiny tick to prevent accidental flip click
    setTimeout(() => {
      hasDraggedRef.current = false;
    }, 120);
  };

  // Card click: flip front/back if user didn't drag
  const handleCardClick = () => {
    if (!hasDraggedRef.current && !isDragging) {
      setIsFlipped((prev) => !prev);
    }
  };

  return (
    <div 
      className="id-card-3d-stage" 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      
      {/* Top Helper Hint */}
      <div className="id-card-hint">
        <Sparkles size={11} className="hint-star" />
        <span>PULL TO SWING • CLICK TO FLIP BADGE</span>
      </div>

      {/* FIXED CEILING ANCHOR BRACKET ("STICKED TAG") */}
      <div className="lanyard-ceiling-anchor">
        <div className="anchor-rivet left" />
        <div className="anchor-bracket-body">
          <div className="anchor-metal-loop" />
        </div>
        <div className="anchor-rivet right" />
      </div>

      {/* DYNAMIC WOVEN LANYARD STRAP RIBBON (Longer length, stretches & tilts dynamically) */}
      <motion.div 
        className="lanyard-ribbon-strap"
        style={{ 
          height: strapHeight,
          rotateZ: strapRotate,
          transformOrigin: "center top"
        }}
      >
        <div className="strap-weave-pattern" />
        <div className="strap-stitching-left" />
        <div className="strap-stitching-right" />
        <span className="strap-brand-text">SANJEEV // CREATIVE DEV</span>
      </motion.div>

      {/* 3D DRAGGABLE & FLIPPABLE IDENTITY CARD */}
      <motion.div
        className={`id-card-physical-body ${isFlipped ? 'is-flipped' : ''}`}
        drag
        dragSnapToOrigin={true}
        dragElastic={0.38}
        dragConstraints={{ top: 0, bottom: 150, left: -90, right: 90 }}
        dragTransition={{
          bounceStiffness: 280,
          bounceDamping: 14
        }}
        onDragStart={handleDragStart}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        onClick={handleCardClick}
        style={{
          x: cardX,
          y: cardY,
          rotateX,
          rotateY,
          rotateZ,
          transformOrigin: "50% 0%",
          cursor: isDragging ? "grabbing" : "grab"
        }}
        whileHover={{ scale: 1.015 }}
      >
        
        {/* METALLIC CARABINER CLASP & SWIVEL HOOK */}
        <div className="lanyard-metal-clip-assembly">
          <div className="clip-swivel-ring" />
          <div className="clip-metal-latch" />
        </div>

        {/* Punched Oval Slot at top of black border */}
        <div className="id-card-punched-slot">
          <div className="slot-inner-hole" />
        </div>

        {/* Dynamic 3D Specular Sheen & Glare Overlay */}
        <motion.div 
          className="id-card-specular-glare"
          style={{
            background: useTransform(
              [glareX, glareY],
              ([gx, gy]) =>
                `radial-gradient(ellipse 280px 200px at ${gx}% ${gy}%, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.08) 50%, transparent 75%)`
            )
          }}
        />

        {/* ========================================================
            CARD FACE 1: FRONT FACE (Identity Details)
            ======================================================== */}
        <div className="id-card-face id-card-front-face">
          
          {/* Top Brand Strip & Hologram Security Chip */}
          <div className="id-card-top-strip">
            <div className="brand-logo-group">
              <span className="brand-icon">✦</span>
              <ScrambleText text="CREATIVE DOSSIER" className="brand-title" />
            </div>
            <div className="brand-holo-chip">
              <div className="chip-micro-pattern" />
            </div>
          </div>

          {/* Portrait Photo Frame with Security Badge */}
          <div className="id-card-photo-wrapper">
            <div className="photo-outer-rim">
              <img 
                src={aboutImage} 
                alt="Sanjeev - Software Developer" 
                className="id-card-photo-img"
              />
            </div>
            <div className="photo-verified-stamp">
              <ShieldCheck size={11} className="stamp-icon" />
              <ScrambleText text="VERIFIED" />
            </div>
          </div>

          {/* Name & Role Designation */}
          <div className="id-card-identity-block">
            <LineMaskReveal delay={0.22} duration={1.15}>
              <h3 className="id-card-name">SANJEEV K</h3>
            </LineMaskReveal>
            <div className="id-card-role-pill">
              <ScrambleText text="SOFTWARE DEVELOPER" />
            </div>
          </div>

          {/* Official Details Table */}
          <SoftTextReveal className="id-card-meta-table" delay={0.32} duration={1.15} y={14}>
            <div className="meta-table-row">
              <span className="meta-row-label">
                <MapPin size={11} className="meta-icon" /> CITY
              </span>
              <span className="meta-row-value">Coimbatore, India</span>
            </div>
            
            <div className="meta-table-row">
              <span className="meta-row-label">
                <Phone size={11} className="meta-icon" /> MOBILE
              </span>
              <a 
                href="tel:+919944597940" 
                className="meta-row-value cyan-val" 
                onClick={(e) => {
                  e.stopPropagation();
                  if (isDragging) e.preventDefault();
                }}
              >
                +91 9944597940
              </a>
            </div>

            <div className="meta-table-row">
              <span className="meta-row-label">BADGE ID</span>
              <ScrambleText text="SK-2024-DEV" className="meta-row-value monospace" />
            </div>
          </SoftTextReveal>

          {/* Download Resume Action Button (Above Barcode) */}
          <a 
            href={resumeFile} 
            download="SANJEEV_RESUME.pdf" 
            target="_blank" 
            rel="noreferrer"
            className="id-card-resume-btn"
            onClick={(e) => {
              e.stopPropagation();
              if (isDragging) e.preventDefault();
            }}
          >
            <div className="resume-btn-left">
              <Download size={13} className="resume-dl-icon" />
              <ScrambleText text="DOWNLOAD RESUME" />
            </div>
            <span className="resume-btn-badge">PDF</span>
          </a>

          {/* Scannable Barcode & Security Micro-Footer at Bottom of Card */}
          <div className="id-card-bottom-footer">
            <div className="id-barcode-graphic">
              <div className="barcode-bars" />
              <span className="barcode-digits">9 9 4 4 5 9 7 9 4 0</span>
            </div>
            <div className="id-flip-prompt-indicator" title="Click to flip badge">
              <RotateCw size={10} className="flip-icon" />
              <span>FLIP</span>
            </div>
            <div className="id-hologram-seal">
              <span className="seal-glint" />
            </div>
          </div>

        </div>

        {/* ========================================================
            CARD FACE 2: BACK FACE (Projects, Hackathons, Certificates)
            ======================================================== */}
        <div className="id-card-face id-card-back-face">
          
          {/* Top Magnetic Swipe Stripe */}
          <div className="id-card-back-header">
            <div className="card-magnetic-stripe" />
            <div className="back-meta-row">
              <span className="back-kicker">AUTHENTICATED CREDENTIALS</span>
              <span className="back-chip-id">SEC-04</span>
            </div>
          </div>

          {/* 3 Telemetry Interactive Buttons / Pods */}
          <div className="id-card-back-buttons-vault">
            
            {/* Button 1: 10+ PROJECTS */}
            <div 
              className="id-card-metric-card"
              onClick={(e) => {
                e.stopPropagation();
                const el = document.getElementById('projects');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <div className="metric-card-top">
                <span className="metric-card-tag">// 01 PRODUCTION</span>
                <Terminal size={11} className="metric-card-icon" />
              </div>
              <div className="metric-card-main">
                <span className="metric-card-number">10<span className="plus-sign">+</span></span>
                <div className="metric-card-info">
                  <span className="metric-card-title">PROJECTS</span>
                  <span className="metric-card-subtitle">Completed</span>
                </div>
              </div>
            </div>

            {/* Button 2: 4+ HACKATHONS */}
            <div 
              className="id-card-metric-card"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="metric-card-top">
                <span className="metric-card-tag">// 02 ARENAS</span>
                <Award size={11} className="metric-card-icon" />
              </div>
              <div className="metric-card-main">
                <span className="metric-card-number">4<span className="plus-sign">+</span></span>
                <div className="metric-card-info">
                  <span className="metric-card-title">HACKATHONS</span>
                  <span className="metric-card-subtitle">Competitive</span>
                </div>
              </div>
            </div>

            {/* Button 3: 30+ CERTIFICATES (Clickable Credentials Vault) */}
            <div 
              className="id-card-metric-card is-primary-clickable"
              onClick={(e) => {
                e.stopPropagation();
                if (onExplorePotential) onExplorePotential();
              }}
            >
              <div className="metric-card-top">
                <span className="metric-card-tag highlight">// 03 VERIFIED</span>
                <span className="vault-pill">OPEN VAULT ↗</span>
              </div>
              <div className="metric-card-main">
                <span className="metric-card-number cyan">30<span className="plus-sign">+</span></span>
                <div className="metric-card-info">
                  <span className="metric-card-title">CERTIFICATES</span>
                  <span className="metric-card-subtitle with-link">
                    Credentials Vault <ArrowUpRight size={11} className="sub-arrow" />
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Back Signature Strip & Return Prompt */}
          <div className="id-card-back-footer">
            <div className="back-signature-strip">
              <span className="sig-label">AUTH SIGNATURE:</span>
              <span className="sig-script">Sanjeev K</span>
            </div>
            <div className="back-flip-return-btn">
              <RotateCw size={10} className="flip-icon" />
              <span>FLIP FRONT</span>
            </div>
          </div>

        </div>

      </motion.div>

      {/* Real-time 3D Dynamic Floor Shadow */}
      <motion.div 
        className="id-card-dynamic-shadow"
        style={{
          x: shadowX,
          y: shadowY,
          scaleX: shadowScale,
          opacity: shadowOpacity,
          filter: useTransform(shadowBlur, (b) => `blur(${b}px)`)
        }}
      />

    </div>
  );
};

export default IdentityCard3D;
