import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  FiArrowRight, 
  FiFileText, 
  FiBriefcase, 
  FiDollarSign, 
  FiTrendingUp, 
  FiCheckCircle, 
  FiLayers, 
  FiMap, 
  FiCode, 
  FiShield, 
  FiArrowLeft,
  FiAward,
  FiZap,
  FiInfo
} from 'react-icons/fi';
import { getCareerById, CAREERS } from '../data/careers';
import { useCareer } from '../context/CareerContext';
import { PROJECTS } from '../data/projects';
import './CareerDetails.css';

export default function CareerDetails() {
  const { careerName } = useParams();
  const navigate = useNavigate();
  const { selectCareer } = useCareer();

  const career = getCareerById(careerName);

  useEffect(() => {
    if (career) {
      selectCareer(career.id);
      window.scrollTo(0, 0);
    }
  }, [careerName]);

  if (!career) {
    return (
      <div className="container py-16 text-center">
        <h2>Career Not Found</h2>
        <Link to="/explorer" className="btn btn-primary mt-4">Return to Explorer</Link>
      </div>
    );
  }

  // Recommended projects for this career
  const matchingProjects = PROJECTS.filter(p => p.careerSlug === career.slug || p.domain === career.domain);

  return (
    <div className="career-details-page">
      
      {/* 1. TOP BREADCRUMB & HERO */}
      <section className="career-hero-section">
        <div className="container">
          
          <Link to="/explorer" className="back-link">
            <FiArrowLeft />
            <span>Back to Explorer</span>
          </Link>

          <div className="career-hero-grid">
            <div className="career-hero-main">
              
              <div className="career-meta-row">
                <span className="domain-pill">{career.domain}</span>
                <span className="demo-badge-indicator">
                  <FiInfo size={12} />
                  <span>Demo Career Benchmark</span>
                </span>
                <span className="growth-pill">
                  <FiTrendingUp size={13} />
                  <span>{career.salary.growth}</span>
                </span>
              </div>

              <h1 className="career-hero-title">{career.name}</h1>
              <p className="career-hero-tagline">{career.tagline}</p>
              <p className="career-hero-overview">{career.overview}</p>

              {/* ACTION BUTTONS */}
              <div className="career-hero-actions">
                <Link 
                  to={`/assessment?career=${career.slug}`} 
                  className="btn btn-primary btn-lg"
                >
                  <FiZap />
                  <span>Analyze My Resume For This Role</span>
                </Link>
                <Link 
                  to={`/jobs?career=${career.slug}`} 
                  className="btn btn-secondary btn-lg"
                >
                  <FiBriefcase />
                  <span>View Matching Jobs</span>
                </Link>
              </div>

            </div>

            {/* Quick Compensation & Level Card */}
            <div className="career-hero-card glass-panel">
              <div className="salary-card-header">
                <span className="salary-card-label">COMPENSATION MATRIX</span>
                <span className="salary-median-badge">{career.salary.median}</span>
              </div>

              <div className="salary-tier-list">
                {career.experienceLevels.map((tier, idx) => (
                  <div key={idx} className="salary-tier-item">
                    <div className="tier-header">
                      <span className="tier-name">{tier.level}</span>
                      <strong className="tier-range">{tier.salary}</strong>
                    </div>
                    <p className="tier-desc">{tier.expectation}</p>
                  </div>
                ))}
              </div>

              <div className="salary-card-footer">
                <span className="demo-note">*Market estimates compiled from verified SaaS tech salary benchmarks.</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 2. BODY CONTENT SECTIONS */}
      <section className="career-body-section">
        <div className="container career-layout-2col">
          
          {/* LEFT COLUMN: PRIMARY DETAILS */}
          <div className="career-content-col">
            
            {/* Responsibilities */}
            <div className="glass-card detail-block">
              <div className="block-header">
                <FiCheckCircle className="block-icon text-cyan" />
                <h2>What You'll Do in This Role</h2>
              </div>
              <ul className="responsibility-list">
                {career.responsibilities.map((resp, i) => (
                  <li key={i} className="responsibility-item">
                    <span className="resp-bullet" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Required Technical Skills */}
            <div className="glass-card detail-block">
              <div className="block-header">
                <FiCode className="block-icon text-indigo" />
                <h2>Required Technical Skills</h2>
              </div>
              <p className="block-intro">
                Industry standards based on analysis of 1,000+ commercial job descriptions.
              </p>

              <div className="skills-table-wrap">
                <table className="skills-table">
                  <thead>
                    <tr>
                      <th>Skill / Technology</th>
                      <th>Category</th>
                      <th>Target Mastery</th>
                      <th>Importance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {career.technicalSkills.map((skill) => (
                      <tr key={skill.name}>
                        <td>
                          <span className="skill-cell-name">{skill.name}</span>
                        </td>
                        <td>
                          <span className="skill-category-badge">{skill.category}</span>
                        </td>
                        <td>
                          <span className="skill-level-badge">{skill.level}</span>
                        </td>
                        <td>
                          <span className={`skill-importance-badge ${skill.importance.toLowerCase()}`}>
                            {skill.importance}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Soft Skills */}
            <div className="glass-card detail-block">
              <div className="block-header">
                <FiAward className="block-icon text-amber" />
                <h2>Essential Soft Skills & Leadership</h2>
              </div>
              <div className="soft-skills-grid">
                {career.softSkills.map((soft, i) => (
                  <div key={i} className="soft-skill-chip">
                    <span className="soft-dot" />
                    <span>{soft}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 5-Phase Learning Path Preview */}
            <div className="glass-card detail-block">
              <div className="block-header-with-action">
                <div className="block-header-left">
                  <FiMap className="block-icon text-blue" />
                  <h2>5-Phase Learning & Mastery Roadmap</h2>
                </div>
                <Link to="/roadmap" className="btn btn-outline btn-sm">
                  <span>Interactive Roadmap</span>
                  <FiArrowRight />
                </Link>
              </div>

              <div className="phases-timeline-list">
                {career.phases.map((phase) => (
                  <div key={phase.phase} className="timeline-phase-item">
                    <div className="phase-badge-col">
                      <span className="phase-num">0{phase.phase}</span>
                      <span className="phase-duration">{phase.duration}</span>
                    </div>
                    <div className="phase-content-col">
                      <h4>{phase.title}</h4>
                      <p>{phase.description}</p>
                      <div className="phase-skills-chips">
                        {phase.skills.map((s) => (
                          <span key={s} className="phase-skill-pill">{s}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Projects */}
            <div className="glass-card detail-block">
              <div className="block-header-with-action">
                <div className="block-header-left">
                  <FiLayers className="block-icon text-emerald" />
                  <h2>Recommended Portfolio Projects</h2>
                </div>
                <Link to="/projects" className="btn btn-outline btn-sm">
                  <span>All Projects</span>
                  <FiArrowRight />
                </Link>
              </div>

              <div className="recommended-projects-list">
                {matchingProjects.slice(0, 2).map((proj) => (
                  <div key={proj.id} className="rec-project-card">
                    <div className="rec-proj-top">
                      <span className="proj-difficulty-pill">{proj.difficulty}</span>
                      <span className="proj-time">{proj.timeToComplete}</span>
                    </div>
                    <h4>{proj.title}</h4>
                    <p>{proj.description}</p>
                    <div className="proj-skills-wrap">
                      {proj.skills.slice(0, 4).map((s) => (
                        <span key={s} className="proj-skill-tag">{s}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: SIDEBAR */}
          <aside className="career-side-col">
            
            {/* AI Resume Check Card */}
            <div className="glass-panel side-cta-card">
              <div className="side-cta-icon-box">
                <FiZap size={24} />
              </div>
              <h3>Benchmark Your Resume</h3>
              <p>
                Get an instant skill comparison report specifically tailored for <strong>{career.name}</strong>.
              </p>
              <Link 
                to={`/assessment?career=${career.slug}`} 
                className="btn btn-primary btn-block"
              >
                <FiFileText />
                <span>Upload Resume</span>
              </Link>
            </div>

            {/* Career Growth Progression */}
            <div className="glass-card side-info-card">
              <h3 className="side-card-title">Career Progression Path</h3>
              <div className="growth-steps-list">
                {career.growthPath.map((step, idx) => (
                  <div key={idx} className="growth-step-item">
                    <div className="growth-step-indicator">
                      <span className="growth-dot" />
                      {idx < career.growthPath.length - 1 && <span className="growth-line" />}
                    </div>
                    <span className="growth-step-text">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Careers */}
            <div className="glass-card side-info-card">
              <h3 className="side-card-title">Related Career Paths</h3>
              <div className="related-careers-list">
                {career.relatedCareers.map((relName) => {
                  const relCareer = CAREERS.find(c => c.name.toLowerCase() === relName.toLowerCase());
                  const targetSlug = relCareer ? relCareer.slug : relName.toLowerCase().replace(/\s+/g, '-');
                  return (
                    <Link 
                      key={relName} 
                      to={`/career/${targetSlug}`}
                      className="related-career-link"
                    >
                      <span>{relName}</span>
                      <FiArrowRight size={14} />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Live Jobs Banner */}
            <div className="glass-card side-info-card jobs-teaser-card">
              <h3 className="side-card-title">Active Job Opportunities</h3>
              <p>Explore 40+ verified openings matching {career.name} requirements.</p>
              <Link to={`/jobs?career=${career.slug}`} className="btn btn-secondary btn-sm btn-block mt-3">
                <FiBriefcase />
                <span>Search Live Jobs</span>
              </Link>
            </div>

          </aside>

        </div>
      </section>

    </div>
  );
}
