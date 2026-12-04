import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FiCrosshair, 
  FiBookOpen, 
  FiCheckCircle, 
  FiAlertTriangle, 
  FiXCircle, 
  FiArrowRight, 
  FiExternalLink, 
  FiMap, 
  FiBriefcase, 
  FiX, 
  FiYoutube, 
  FiFileText,
  FiAward
} from 'react-icons/fi';
import { useCareer } from '../context/CareerContext';
import { getResourcesForSkill } from '../data/resources';
import { CAREERS } from '../data/careers';
import ProgressRing from '../components/ProgressRing';
import './SkillGap.css';

export default function SkillGap() {
  const { selectedCareer, selectCareer, resumeData } = useCareer();
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeSkillModal, setActiveSkillModal] = useState(null);

  const skills = resumeData ? resumeData.skillBreakdown : [];

  const filteredSkills = skills.filter((item) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Matched') return item.status === 'Matched';
    if (activeFilter === 'Improve') return item.status === 'Improve';
    if (activeFilter === 'Missing') return item.status === 'Missing';
    return true;
  });

  const matchedCount = skills.filter(s => s.status === 'Matched').length;
  const improveCount = skills.filter(s => s.status === 'Improve').length;
  const missingCount = skills.filter(s => s.status === 'Missing').length;

  const currentResources = activeSkillModal ? getResourcesForSkill(activeSkillModal.name) : [];

  return (
    <div className="skill-gap-page">
      <div className="container">
        
        {/* HEADER & CAREER SWITCHER */}
        <div className="gap-header-row">
          <div>
            <div className="badge-pill mb-3">
              <span>✦ SKILL MATRIX & GAP INTELLIGENCE</span>
            </div>
            <h1 className="gap-title">
              Your Precision <span className="gradient-text">Skill Gap Matrix</span>
            </h1>
            <p className="gap-subtitle">
              Granular breakdown of your current mastery vs. standard requirements for <strong>{selectedCareer ? selectedCareer.name : 'Target Career'}</strong>.
            </p>
          </div>

          <div className="career-switch-box">
            <label htmlFor="gap-career-select" className="switch-label">Target Career Goal:</label>
            <select
              id="gap-career-select"
              value={selectedCareer ? selectedCareer.id : ''}
              onChange={(e) => selectCareer(e.target.value)}
              className="gap-career-dropdown"
            >
              {CAREERS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.domain})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* SUMMARY HERO BAR */}
        <div className="glass-panel gap-overview-panel">
          <div className="gap-score-gauge">
            <ProgressRing
              progress={resumeData ? resumeData.jobReadiness : 74}
              size={130}
              radius={55}
              stroke={8}
              label="Coverage"
              color="#38BDF8"
              secondaryColor="#6366F1"
            />
          </div>

          <div className="gap-status-counts-grid">
            <div className="status-stat-card border-emerald" onClick={() => setActiveFilter('Matched')}>
              <div className="stat-card-icon text-emerald">
                <FiCheckCircle size={20} />
              </div>
              <div className="stat-card-num">{matchedCount}</div>
              <div className="stat-card-label">Strong / Matched</div>
            </div>

            <div className="status-stat-card border-amber" onClick={() => setActiveFilter('Improve')}>
              <div className="stat-card-icon text-amber">
                <FiAlertTriangle size={20} />
              </div>
              <div className="stat-card-num">{improveCount}</div>
              <div className="stat-card-label">Needs Improvement</div>
            </div>

            <div className="status-stat-card border-rose" onClick={() => setActiveFilter('Missing')}>
              <div className="stat-card-icon text-rose">
                <FiXCircle size={20} />
              </div>
              <div className="stat-card-num">{missingCount}</div>
              <div className="stat-card-label">Missing Skills</div>
            </div>
          </div>
        </div>

        {/* FILTER TABS */}
        <div className="gap-filter-bar">
          <div className="filter-tabs-wrap">
            {['All', 'Matched', 'Improve', 'Missing'].map((tab) => (
              <button
                key={tab}
                className={`filter-tab-btn ${activeFilter === tab ? 'active' : ''}`}
                onClick={() => setActiveFilter(tab)}
              >
                <span>{tab === 'All' ? 'All Skills' : (tab === 'Matched' ? 'Strong' : tab)}</span>
                <span className="tab-count-badge">
                  {tab === 'All' ? skills.length : (tab === 'Matched' ? matchedCount : (tab === 'Improve' ? improveCount : missingCount))}
                </span>
              </button>
            ))}
          </div>

          <div className="gap-action-links">
            <Link to="/roadmap" className="btn btn-outline btn-sm">
              <FiMap />
              <span>Open Roadmap</span>
            </Link>
          </div>
        </div>

        {/* SKILL CARDS GRID */}
        <div className="skills-matrix-grid">
          {filteredSkills.map((skill) => {
            const isMatched = skill.status === 'Matched';
            const isImprove = skill.status === 'Improve';

            return (
              <div key={skill.name} className="glass-card skill-matrix-card">
                
                {/* Top Row */}
                <div className="skill-card-top-row">
                  <div className="skill-card-left-header">
                    <h3 className="skill-card-title">{skill.name}</h3>
                    <span className={`importance-tag ${skill.importance.toLowerCase()}`}>
                      {skill.importance} Priority
                    </span>
                  </div>
                  <span className={`status-pill status-${skill.status.toLowerCase()}`}>
                    {isMatched && <FiCheckCircle size={12} />}
                    {isImprove && <FiAlertTriangle size={12} />}
                    {!isMatched && !isImprove && <FiXCircle size={12} />}
                    <span>{skill.status}</span>
                  </span>
                </div>

                {/* Level Comparison */}
                <div className="level-comparison-row">
                  <div className="level-box">
                    <span className="level-label">Your Current Level</span>
                    <strong className="level-val">{skill.yourLevel}</strong>
                  </div>
                  <div className="level-arrow">➔</div>
                  <div className="level-box text-right">
                    <span className="level-label">Target Role Level</span>
                    <strong className="level-val text-cyan">{skill.requiredLevel}</strong>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="skill-matrix-progress-wrap">
                  <div className="matrix-progress-bar">
                    <div 
                      className="matrix-progress-fill" 
                      style={{ 
                        width: `${skill.percent}%`,
                        background: isMatched ? 'var(--accent-emerald)' : (isImprove ? 'var(--accent-amber)' : 'var(--accent-rose)')
                      }}
                    />
                  </div>
                  <div className="matrix-progress-labels">
                    <span>Proficiency Match</span>
                    <span>{skill.percent}%</span>
                  </div>
                </div>

                {/* Learn Button */}
                <div className="skill-card-action">
                  <button 
                    className="btn btn-secondary btn-sm btn-block"
                    onClick={() => setActiveSkillModal(skill)}
                  >
                    <FiBookOpen size={14} />
                    <span>Learn This Skill →</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* BOTTOM ROADMAP TRANSITION */}
        <div className="glass-panel gap-bottom-cta">
          <div className="cta-left">
            <h3>Turn your skill gaps into completed milestones.</h3>
            <p>Access structured learning resources and step-by-step projects customized for {selectedCareer ? selectedCareer.name : 'your career'}.</p>
          </div>
          <div className="cta-right">
            <Link to="/roadmap" className="btn btn-primary btn-lg">
              <FiMap />
              <span>Go to Personalized Roadmap</span>
            </Link>
          </div>
        </div>

      </div>

      {/* LEARNING RESOURCES MODAL */}
      {activeSkillModal && (
        <div className="modal-backdrop" onClick={() => setActiveSkillModal(null)}>
          <div className="glass-panel skill-resources-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="badge-pill mb-1">CURATED LEARNING PATH</span>
                <h2>Learning Resources for <span className="gradient-text">{activeSkillModal.name}</span></h2>
              </div>
              <button 
                className="modal-close-btn"
                onClick={() => setActiveSkillModal(null)}
                aria-label="Close modal"
              >
                <FiX size={20} />
              </button>
            </div>

            <div className="modal-skill-summary">
              <span>Target Level: <strong>{activeSkillModal.requiredLevel}</strong></span>
              <span className="summary-dot">·</span>
              <span>Priority: <strong>{activeSkillModal.importance}</strong></span>
              <span className="summary-dot">·</span>
              <span className="demo-badge-indicator">Verified Learning Tracks (Demo)</span>
            </div>

            {/* Resources List */}
            <div className="modal-resources-list">
              {currentResources.map((res, idx) => (
                <div key={idx} className="resource-item-card glass-card">
                  <div className="res-icon-box">
                    {res.type === 'YouTube' ? <FiYoutube className="text-rose" size={20} /> : <FiFileText className="text-cyan" size={20} />}
                  </div>
                  <div className="res-details">
                    <span className="res-type-badge">{res.type} · {res.provider}</span>
                    <h4 className="res-title">{res.title}</h4>
                    <div className="res-meta-line">
                      <span>Est. Time: {res.duration}</span>
                      <span>Difficulty: {res.difficulty}</span>
                    </div>
                  </div>
                  <a 
                    href={res.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-primary btn-sm res-open-btn"
                  >
                    <span>Open Resource</span>
                    <FiExternalLink size={14} />
                  </a>
                </div>
              ))}
            </div>

            <div className="modal-footer">
              <Link 
                to="/projects" 
                className="btn btn-outline btn-sm"
                onClick={() => setActiveSkillModal(null)}
              >
                <span>Find Projects Demonstrating {activeSkillModal.name}</span>
                <FiArrowRight />
              </Link>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
