import { motion } from 'framer-motion';
import { X, ExternalLink, Layers, CheckCircle2, Cpu } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { SplitWordsReveal, SoftTextReveal, ScrambleText } from './TextMotion';
import { LAZY_EASE } from '../utils/motion';

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  const overviewParagraphs =
    project.overview && project.overview.length > 0
      ? project.overview
      : [project.description];

  return (
    <motion.div
      className="project-modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: LAZY_EASE }}
      onClick={onClose}
    >
      <motion.div
        className="project-modal-content"
        initial={{ y: 56, opacity: 0, scale: 0.96 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 44, opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.68, ease: LAZY_EASE }}
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
      >
        <button className="project-modal-close" onClick={onClose} aria-label="Close modal">
          <X size={22} />
        </button>

        <div className="project-modal-image-container">
          <img src={project.image} alt={project.title} className="project-modal-image" />
        </div>

        <div className="project-modal-details">
          {project.subtitle && (
            <div className="project-modal-kicker">{project.subtitle}</div>
          )}

          <h2 className="project-modal-title">
            <SplitWordsReveal
              words={project.title.split(' ')}
              inView={false}
              delay={0.12}
              stagger={0.07}
              duration={1.1}
            />
          </h2>

          <div className="project-modal-skills">
            {project.skills?.map((skill, index) => (
              <motion.span
                key={index}
                className="skill-tag modal-skill-tag"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 + index * 0.05, ease: LAZY_EASE }}
              >
                {skill}
              </motion.span>
            ))}
          </div>

          {/* README Section 1: Multi-Paragraph Overview */}
          <div className="modal-readme-section">
            <div className="modal-readme-heading">
              <Layers size={15} />
              <span>01 // OVERVIEW</span>
            </div>
            <div className="modal-readme-paragraphs">
              {overviewParagraphs.map((para, idx) => (
                <SoftTextReveal
                  key={idx}
                  as="p"
                  className="project-modal-desc"
                  inView={false}
                  delay={0.26 + idx * 0.09}
                  duration={1.05}
                  y={16}
                >
                  {para}
                </SoftTextReveal>
              ))}
            </div>
          </div>

          {/* README Section 2: Problem & Solution (if present) */}
          {(project.problem || project.solution) && (
            <SoftTextReveal
              className="modal-readme-section modal-ps-grid"
              inView={false}
              delay={0.34}
              duration={1.05}
              y={16}
            >
              {project.problem && (
                <div className="modal-ps-item">
                  <span className="modal-ps-tag problem">THE PROBLEM</span>
                  <p className="modal-ps-text">{project.problem}</p>
                </div>
              )}
              {project.solution && (
                <div className="modal-ps-item">
                  <span className="modal-ps-tag solution">THE SOLUTION</span>
                  <p className="modal-ps-text">{project.solution}</p>
                </div>
              )}
            </SoftTextReveal>
          )}

          {/* README Section 3: Key Features & Highlights */}
          {project.features && project.features.length > 0 && (
            <SoftTextReveal
              className="modal-readme-section"
              inView={false}
              delay={0.4}
              duration={1.05}
              y={16}
            >
              <div className="modal-readme-heading">
                <CheckCircle2 size={15} />
                <span>02 // KEY FEATURES &amp; CAPABILITIES</span>
              </div>
              <ul className="modal-feature-list">
                {project.features.map((feat, idx) => (
                  <li key={idx} className="modal-feature-item">
                    <strong>{feat.title}:</strong> {feat.detail}
                  </li>
                ))}
              </ul>
            </SoftTextReveal>
          )}

          {/* README Section 4: Architecture & Technical Execution */}
          {project.architecture && project.architecture.length > 0 && (
            <SoftTextReveal
              className="modal-readme-section"
              inView={false}
              delay={0.46}
              duration={1.05}
              y={16}
            >
              <div className="modal-readme-heading">
                <Cpu size={15} />
                <span>03 // ARCHITECTURE &amp; IMPLEMENTATION</span>
              </div>
              <div className="modal-readme-paragraphs">
                {project.architecture.map((para, idx) => (
                  <p key={idx} className="project-modal-desc">
                    {para}
                  </p>
                ))}
              </div>
            </SoftTextReveal>
          )}

          <SoftTextReveal
            className="project-modal-actions"
            inView={false}
            delay={0.5}
            duration={1.0}
            y={16}
          >
            {project.liveLink && (
              <a href={project.liveLink} className="modal-action-btn primary" target="_blank" rel="noreferrer">
                <ExternalLink size={18} />
                <ScrambleText text="Visit Live" />
              </a>
            )}
            {project.githubLink && (
              <a href={project.githubLink} className="modal-action-btn secondary" target="_blank" rel="noreferrer">
                <FaGithub size={18} />
                <ScrambleText text="View Source" />
              </a>
            )}
          </SoftTextReveal>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectModal;
