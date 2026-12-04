import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FiLayers, 
  FiClock, 
  FiGithub, 
  FiExternalLink, 
  FiCheckCircle, 
  FiArrowRight, 
  FiX, 
  FiCode, 
  FiCpu, 
  FiShield, 
  FiBriefcase,
  FiBookOpen,
  FiCompass
} from 'react-icons/fi';
import { PROJECTS } from '../data/projects';
import { DOMAINS } from '../data/domains';
import './Projects.css';

export default function Projects() {
  const [selectedDomain, setSelectedDomain] = useState('All');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = PROJECTS.filter((proj) => {
    const matchesDomain = selectedDomain === 'All' || proj.domain.toLowerCase() === selectedDomain.toLowerCase();
    const matchesDiff = difficultyFilter === 'All' || proj.difficulty.toLowerCase().includes(difficultyFilter.toLowerCase());
    return matchesDomain && matchesDiff;
  });

  return (
    <div className="projects-page">
      <div className="container">
        
        {/* HEADER */}
        <div className="projects-header text-center">
          <div className="badge-pill mb-3">
            <span>✦ PORTFOLIO CAPSTONE PROJECTS</span>
          </div>
          <h1 className="projects-title">
            Build Projects That <span className="gradient-text">Prove Your Skills.</span>
          </h1>
          <p className="projects-subtitle">
            Recruiters and hiring managers don't just look at certificates. Build real-world applications with production architectures and verified deliverables.
          </p>
        </div>

        {/* FILTERS BAR */}
        <div className="glass-panel projects-filter-panel">
          
          {/* Domain Filter */}
          <div className="filter-group">
            <span className="filter-group-label">Filter by Domain:</span>
            <div className="filter-chips-list">
              <button
                className={`filter-chip ${selectedDomain === 'All' ? 'active' : ''}`}
                onClick={() => setSelectedDomain('All')}
              >
                All Domains
              </button>
              {['Technology', 'AI & Data', 'Cloud & DevOps', 'Cybersecurity', 'Design', 'Business'].map((dom) => (
                <button
                  key={dom}
                  className={`filter-chip ${selectedDomain === dom ? 'active' : ''}`}
                  onClick={() => setSelectedDomain(dom)}
                >
                  {dom}
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty Filter */}
          <div className="filter-group-diff">
            <span className="filter-group-label">Difficulty:</span>
            <div className="filter-chips-list">
              {['All', 'Beginner', 'Intermediate', 'Advanced'].map((diff) => (
                <button
                  key={diff}
                  className={`filter-chip ${difficultyFilter === diff ? 'active' : ''}`}
                  onClick={() => setDifficultyFilter(diff)}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* PROJECTS GRID */}
        <div className="projects-cards-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="glass-card project-card-item">
              
              <div className="project-top-meta">
                <span className="proj-domain-tag">{project.domain}</span>
                <span className={`proj-diff-badge ${project.difficulty.toLowerCase().replace(/[^a-z]/g, '')}`}>
                  {project.difficulty}
                </span>
              </div>

              <h3 className="project-card-title">{project.title}</h3>
              <p className="project-card-desc">{project.description}</p>

              {/* Architecture strip */}
              <div className="project-arch-box">
                <span className="arch-label">Architecture Pipeline:</span>
                <div className="arch-code-text">{project.architecture}</div>
              </div>

              {/* Skills Demonstrated */}
              <div className="project-skills-block">
                <span className="proj-sub-label">Skills Demonstrated:</span>
                <div className="proj-skills-tags-wrap">
                  {project.skillsDemonstrated.map((s) => (
                    <span key={s} className="proj-skill-badge">
                      <FiCheckCircle size={11} className="text-emerald" />
                      <span>{s}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="project-tech-block">
                <span className="proj-sub-label">Tech Stack:</span>
                <div className="tech-pills-row">
                  {project.skills.slice(0, 5).map((t) => (
                    <span key={t} className="tech-pill">{t}</span>
                  ))}
                </div>
              </div>

              {/* Card Footer */}
              <div className="project-card-footer">
                <div className="proj-time-est">
                  <FiClock size={13} />
                  <span>{project.timeToComplete}</span>
                </div>

                <div className="proj-footer-actions">
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => setSelectedProject(project)}
                  >
                    <span>View Guide</span>
                    <FiArrowRight size={13} />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* BOTTOM CTA */}
        <div className="glass-panel projects-bottom-banner">
          <div>
            <h3>Need a specific career roadmap first?</h3>
            <p>Select your target career to get step-by-step milestones before diving into capstone projects.</p>
          </div>
          <Link to="/roadmap" className="btn btn-secondary btn-lg">
            <FiCompass />
            <span>Open Career Roadmap</span>
          </Link>
        </div>

      </div>

      {/* IMPLEMENTATION GUIDE MODAL */}
      {selectedProject && (
        <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
          <div className="glass-panel project-guide-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="badge-pill mb-2">{selectedProject.domain} · {selectedProject.difficulty}</div>
                <h2>{selectedProject.title}</h2>
              </div>
              <button 
                className="modal-close-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
              >
                <FiX size={20} />
              </button>
            </div>

            <p className="modal-proj-desc">{selectedProject.description}</p>

            {/* Architecture overview */}
            <div className="modal-arch-box">
              <span className="arch-label">Systems Architecture Blueprint:</span>
              <div className="arch-code-blueprint">{selectedProject.architecture}</div>
            </div>

            {/* Step-by-Step Implementation */}
            <div className="modal-steps-section">
              <h3>Step-by-Step Implementation Checklist</h3>
              <div className="modal-steps-list">
                {selectedProject.steps.map((step, idx) => (
                  <div key={idx} className="step-guide-item">
                    <div className="step-guide-num">{idx + 1}</div>
                    <div className="step-guide-text">{step}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Links & Starters */}
            <div className="modal-project-links-row">
              <a 
                href={selectedProject.starterRepo} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <FiGithub />
                <span>GitHub Starter Template (Demo)</span>
              </a>
              <a 
                href={selectedProject.demoUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
              >
                <FiExternalLink />
                <span>Live Demo Prototype</span>
              </a>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
