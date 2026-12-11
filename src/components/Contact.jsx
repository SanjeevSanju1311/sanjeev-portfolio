import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Mail, Phone, ArrowUpRight, MessageCircle } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { ScrambleText } from './TextMotion';
import { LAZY_EASE } from '../utils/motion';

const contactChannels = [
  {
    id: 0,
    label: "EMAIL",
    value: "k.sanjeevsanju2005@gmail.com",
    link: "mailto:k.sanjeevsanju2005@gmail.com",
    icon: <Mail size={28} />,
    color: "#ff4b4b",
    color_rgb: "255, 75, 75",
    desc: "Send me an email for collaboration inquiries, project proposals, or just to say hello. I'll get back to you within 24 hours."
  },
  {
    id: 1,
    label: "WHATSAPP",
    value: "+91 9944597940",
    link: "https://wa.me/919944597940",
    icon: <MessageCircle size={28} />,
    color: "#25D366",
    color_rgb: "37, 211, 102",
    desc: "Let's chat directly on WhatsApp. Best for quick discussions, brief updates, and real-time messaging."
  },
  {
    id: 2,
    label: "PHONE CALL",
    value: "+91 9944597940",
    link: "tel:+919944597940",
    icon: <Phone size={28} />,
    color: "#00f0ff",
    color_rgb: "0, 240, 255",
    desc: "Prefer a direct phone conversation? Schedule a call or ring me directly. Available weekdays from 9 AM to 6 PM."
  },
  {
    id: 3,
    label: "LINKEDIN",
    value: "linkedin.com/in/sanjeevk1311",
    link: "https://linkedin.com/in/sanjeevk1311",
    icon: <FaLinkedin size={28} />,
    color: "#0077b5",
    color_rgb: "0, 119, 181",
    desc: "Connect with me professionally on LinkedIn. View my endorsement records, network, and corporate career milestones."
  }
];

const Contact = ({ onExplorePotential }) => {
  const containerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [rotation, setRotation] = useState(0);
  const isClicking = useRef(false);

  // Scroll tracking to rotate the wheel on scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  // Map scroll progress (0 to 1) to wheel rotation (0 to -270 degrees)
  const scrollAngle = useTransform(scrollYProgress, [0.1, 0.9], [0, -270]);

  useMotionValueEvent(scrollAngle, "change", (latest) => {
    if (isClicking.current) return;
    setRotation(latest);
    // Determine active index based on scroll position
    const progress = scrollYProgress.get();
    const idx = progress < 0.25 ? 0 : progress < 0.5 ? 1 : progress < 0.75 ? 2 : 3;
    setActiveIdx(idx);
  });

  const handleNodeClick = (idx) => {
    isClicking.current = true;
    setActiveIdx(idx);
    // Target rotation to center the selected node at the right active zone (0 degrees)
    const targetAngle = -idx * 90;
    setRotation(targetAngle);

    // Release lock after animation finishes
    setTimeout(() => {
      isClicking.current = false;
    }, 800);
  };

  const activeChannel = contactChannels[activeIdx];

  return (
    <section ref={containerRef} id="contact" className="contact-section-v3">
      <header className="contact-v3-header">
        <motion.h2
          className="contact-big-title"
          initial={{ opacity: 0.25, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.85, ease: LAZY_EASE }}
        >
          <span className="contact-title-solid">GET IN </span>
          <span className="contact-title-accent">TOUCH</span>
        </motion.h2>
        <p className="contact-v3-subtitle">
          Direct channels for collaborations, engineering roles, and product inquiries.
        </p>
      </header>

      <div className="contact-grid-v3">
        {/* Left Column: Interactive Spin Wheel */}
        <div className="wheel-viewport">
          <div className="wheel-outer-ring">
            {/* Spinning core */}
            <motion.div
              className="wheel-inner-core"
              animate={{ rotate: rotation }}
              transition={{ type: "spring", stiffness: 90, damping: 18 }}
            >
              {/* Central track line */}
              <div className="wheel-track-line" />

              {/* Orbital Nodes */}
              {contactChannels.map((channel, idx) => {
                const nodeAngleRad = (idx * 90 * Math.PI) / 180;
                const radius = 112; // px radius scaled cleanly for 1-page viewport fit
                const x = radius * Math.cos(nodeAngleRad);
                const y = radius * Math.sin(nodeAngleRad);
                const isActive = activeIdx === idx;

                return (
                  <motion.button
                    key={channel.id}
                    type="button"
                    aria-label={channel.label}
                    className={`wheel-node ${isActive ? 'active' : ''}`}
                    onClick={() => handleNodeClick(idx)}
                    style={{
                      x: `calc(-50% + ${x}px)`,
                      y: `calc(-50% + ${y}px)`,
                      border: `2px solid ${isActive ? channel.color : 'rgba(255,255,255,0.12)'}`,
                      boxShadow: isActive ? `0 0 20px rgba(${channel.color_rgb}, 0.4)` : 'none'
                    }}
                    animate={{ rotate: -rotation }}
                    transition={{ type: "spring", stiffness: 90, damping: 18 }}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div
                      className="node-icon-wrapper"
                      style={{ color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)' }}
                    >
                      {channel.icon}
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>

            {/* Holographic Active Icon Display Core */}
            <div
              className="hologram-display-core"
              style={{
                borderColor: activeChannel.color,
                boxShadow: `0 0 35px rgba(${activeChannel.color_rgb}, 0.25), inset 0 0 20px rgba(${activeChannel.color_rgb}, 0.15)`
              }}
            >
              <div className="hologram-grid-overlay" />
              <motion.div
                key={activeIdx}
                initial={{ scale: 0, opacity: 0, rotate: -45 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                style={{ color: activeChannel.color }}
                className="hologram-active-icon"
              >
                {activeChannel.icon}
              </motion.div>
              <div
                className="hologram-glow-dot"
                style={{ backgroundColor: activeChannel.color }}
              />
            </div>
          </div>
        </div>

        {/* Right Column: HUD Channel Detail Panel */}
        <div className="hud-panel-container">
          <AnimatePresence mode="wait">
            <motion.div
              className="hud-details-card"
              key={activeIdx}
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.65, ease: LAZY_EASE }}
              style={{
                borderColor: `rgba(${activeChannel.color_rgb}, 0.28)`,
                boxShadow: `0 15px 45px rgba(0, 0, 0, 0.35), inset 0 0 15px rgba(${activeChannel.color_rgb}, 0.06)`
              }}
            >
              <div className="hud-header">
                <span className="hud-channel-num" style={{ color: activeChannel.color }}>0{activeIdx + 1} //</span>
                <span className="hud-channel-label" style={{ color: activeChannel.color }}>{activeChannel.label}</span>
              </div>

              <div className="hud-body">
                <h3 className="hud-value">{activeChannel.value}</h3>
                <p className="hud-desc">{activeChannel.desc}</p>
              </div>

              <div className="hud-actions">
                <a
                  href={activeChannel.link}
                  target="_blank"
                  rel="noreferrer"
                  className="hud-action-btn"
                  style={{
                    background: `rgba(${activeChannel.color_rgb}, 0.12)`,
                    border: `1px solid ${activeChannel.color}`,
                    color: 'var(--text-primary)',
                    boxShadow: `0 0 15px rgba(${activeChannel.color_rgb}, 0.18)`
                  }}
                >
                  <ScrambleText text="INITIATE CHANNEL" />
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Unified Aligned Bottom Bar: Social Links Left + Potential CTA Right */}
      <div className="contact-bottom-bar">
        <div className="social-dock">
          <span className="dock-label">CONNECT ELSEWHERE</span>
          <div className="dock-icons">
            {[
              { name: 'GitHub', icon: FaGithub, link: 'https://github.com/SanjeevSanju1311', brandClass: 'social-github' },
              { name: 'LinkedIn', icon: FaLinkedin, link: 'https://linkedin.com/in/sanjeevk1311', brandClass: 'social-linkedin' },
              { name: 'Instagram', icon: FaInstagram, link: 'https://www.instagram.com/kongu_sanju_?igsh=dzJ6Ym0xb29rb2Zs', brandClass: 'social-instagram' }
            ].map((social) => (
              <motion.a
                key={social.name}
                href={social.link}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                title={social.name}
                className={`social-dock-icon ${social.brandClass}`}
                whileHover={{ scale: 1.12, y: -4 }}
                whileTap={{ scale: 0.94 }}
              >
                <social.icon size={20} />
              </motion.a>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={onExplorePotential}
          className="potential-cta-btn premium-glass"
        >
          <span className="btn-glow"></span>
          <ScrambleText text="EXPLORE MY POTENTIAL" />
          <ArrowUpRight className="cta-arrow" size={18} />
        </button>
      </div>
    </section>
  );
};

export default Contact;
