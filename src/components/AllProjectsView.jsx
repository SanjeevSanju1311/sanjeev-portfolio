import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import ProjectModal from './ProjectModal';
import { SplitWordsReveal, LineMaskReveal, SoftTextReveal, ScrambleText } from './TextMotion';
import { LAZY_EASE } from '../utils/motion';

const AllProjectsView = ({ projects, onClose }) => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <motion.div
      className="all-projects-overlay"
      data-lenis-prevent
      initial={{ opacity: 0, y: "100%" }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: "100%" }}
      transition={{ duration: 0.9, ease: LAZY_EASE }}
    >
      <div className="all-projects-header">
        <h2>
          <SplitWordsReveal
            words={['ALL', 'PROJECTS']}
            inView={false}
            delay={0.28}
            stagger={0.1}
            duration={1.2}
          />
        </h2>
        <button onClick={onClose} className="all-projects-close-btn">
          <ScrambleText text="CLOSE" />
          <X size={24} />
        </button>
      </div>

      <div className="all-projects-list-full">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            className="project-row-item"
            onClick={() => setSelectedProject(project)}
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.25 + index * 0.08, ease: LAZY_EASE }}
          >
            <div className="row-number">
              {String(index + 1).padStart(2, '0')}
            </div>

            <div className="row-image-container">
              <img src={project.image} alt={project.title} />
            </div>

            <div className="row-content">
              <h3 className="row-title">
                <LineMaskReveal delay={0.1 + index * 0.04} duration={1.05} inline>
                  {project.title}
                </LineMaskReveal>
              </h3>
              <SoftTextReveal as="p" className="row-subtitle" delay={0.18 + index * 0.04} duration={1.1} y={14}>
                {project.subtitle || `${project.skills?.[0]} Project Template`}
              </SoftTextReveal>

              <div className="row-actions">
                <a href={project.githubLink || '#'} onClick={(e) => e.stopPropagation()} target="_blank" rel="noopener noreferrer" className="row-action-btn icon-btn">
                  <FaGithub size={18} />
                </a>
                <a href={project.liveLink || '#'} onClick={(e) => e.stopPropagation()} target="_blank" rel="noopener noreferrer" className="row-action-btn icon-btn">
                  <ExternalLink size={18} />
                </a>
                <button onClick={(e) => { e.stopPropagation(); setSelectedProject(project); }} className="row-action-btn text-btn">
                  <ScrambleText text="More Details" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AllProjectsView;
