import { ArrowUpRight } from 'lucide-react';

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card-inner-box">
      {/* Crisp Product Mockup Stage (Static, Zero Image Animation) */}
      <div className="project-card-image-box">
        <img
          src={project.image}
          alt={project.title}
          className="project-card-image"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
        />
      </div>

      {/* Minimal Static Case Study Cue */}
      <div className="project-card-overlay">
        <div className="project-card-bottom-bar">
          <span className="project-card-inspect-pill">
            <span>VIEW CASE STUDY</span>
            <span className="inspect-pill-arrow">
              <ArrowUpRight size={15} />
            </span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
