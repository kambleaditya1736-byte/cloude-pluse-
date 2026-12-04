import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FiMap, 
  FiCheckCircle, 
  FiCircle, 
  FiClock, 
  FiLayers, 
  FiBriefcase, 
  FiChevronDown, 
  FiChevronUp, 
  FiAward, 
  FiBookOpen, 
  FiCheck,
  FiZap,
  FiExternalLink
} from 'react-icons/fi';
import { useCareer } from '../context/CareerContext';
import { CAREERS } from '../data/careers';
import ProgressRing from '../components/ProgressRing';
import './Roadmap.css';

export default function Roadmap() {
  const { selectedCareer, selectCareer, completedMilestones, toggleMilestone } = useCareer();
  const [expandedPhases, setExpandedPhases] = useState({ 1: true, 2: true, 3: false, 4: false, 5: false });

  const career = selectedCareer || CAREERS[0];
  const phases = career.phases || [];

  // Calculate overall milestone completion
  const allSkills = phases.flatMap(p => p.skills);
  const completedCount = allSkills.filter(s => completedMilestones[s]).length;
  const progressPercent = allSkills.length > 0 ? Math.round((completedCount / allSkills.length) * 100) : 40;

  const togglePhaseExpand = (phaseNum) => {
    setExpandedPhases(prev => ({ ...prev, [phaseNum]: !prev[phaseNum] }));
  };

  return (
    <div className="roadmap-page">
      <div className="container">
        
        {/* HEADER & CAREER SWITCHER */}
        <div className="roadmap-header-row">
          <div>
            <div className="badge-pill mb-3">
              <span>✦ 5-PHASE CAREER MASTER PLAN</span>
            </div>
            <h1 className="roadmap-title">
              Your Personalized <span className="gradient-text">Career Roadmap</span>
            </h1>
            <p className="roadmap-subtitle">
              Structured step-by-step pathway from foundation to job readiness for <strong>{career.name}</strong>. Check off skills as you learn.
            </p>
          </div>

          <div className="roadmap-career-switcher">
            <label htmlFor="roadmap-career-select" className="switcher-label">Target Role:</label>
            <select
              id="roadmap-career-select"
              value={career.id}
              onChange={(e) => selectCareer(e.target.value)}
              className="roadmap-career-select"
            >
              {CAREERS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.domain})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* PROGRESS OVERVIEW HERO */}
        <div className="glass-panel roadmap-progress-hero">
          <div className="progress-gauge-col">
            <ProgressRing
              progress={progressPercent}
              size={135}
              radius={55}
              stroke={9}
              label="Roadmap"
              sublabel={`${completedCount}/${allSkills.length} Done`}
              color="#38BDF8"
              secondaryColor="#6366F1"
            />
          </div>

          <div className="progress-details-col">
            <div className="progress-top-line">
              <h2>Roadmap Completion: <span className="text-cyan">{progressPercent}%</span></h2>
              <span className="estimated-total-pill">
                <FiClock size={13} />
                <span>Total Estimated Time: 20-24 Weeks</span>
              </span>
            </div>
            <p className="progress-desc">
              Track your journey through 5 progressive milestones. Check off items as you complete tutorials, master concepts, and build production projects.
            </p>

            <div className="quick-phase-pills">
              {phases.map((p) => {
                const phaseCompletedCount = p.skills.filter(s => completedMilestones[s]).length;
                const isPhaseDone = phaseCompletedCount === p.skills.length && p.skills.length > 0;
                return (
                  <div key={p.phase} className={`phase-mini-pill ${isPhaseDone ? 'done' : ''}`}>
                    <span className="mini-pill-num">P{p.phase}</span>
                    <span className="mini-pill-title">{p.title.split(':')[1] || p.title}</span>
                    <span className="mini-pill-status">
                      {isPhaseDone ? '✓ Completed' : `${phaseCompletedCount}/${p.skills.length}`}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 5-PHASE TIMELINE */}
        <div className="roadmap-timeline-wrapper">
          <div className="roadmap-vertical-track" />

          <div className="timeline-phases-stack">
            {phases.map((phase) => {
              const isExpanded = expandedPhases[phase.phase];
              const phaseCompleted = phase.skills.filter(s => completedMilestones[s]).length;
              const isDone = phaseCompleted === phase.skills.length && phase.skills.length > 0;

              return (
                <div key={phase.phase} className={`glass-card timeline-phase-card ${isDone ? 'phase-completed' : ''}`}>
                  
                  {/* Phase Header Accordion */}
                  <div 
                    className="phase-card-header"
                    onClick={() => togglePhaseExpand(phase.phase)}
                  >
                    <div className="phase-header-left">
                      <div className={`phase-number-box ${isDone ? 'done' : ''}`}>
                        {isDone ? <FiCheck size={18} /> : `0${phase.phase}`}
                      </div>
                      <div>
                        <div className="phase-meta-line">
                          <span className="phase-tag">Phase 0{phase.phase}</span>
                          <span className="phase-time">
                            <FiClock size={12} />
                            <span>{phase.duration}</span>
                          </span>
                        </div>
                        <h3 className="phase-card-title">{phase.title}</h3>
                      </div>
                    </div>

                    <div className="phase-header-right">
                      <span className="phase-completion-badge">
                        {phaseCompleted} of {phase.skills.length} skills mastered
                      </span>
                      <button className="accordion-toggle-btn" aria-label="Toggle phase expansion">
                        {isExpanded ? <FiChevronUp size={18} /> : <FiChevronDown size={18} />}
                      </button>
                    </div>
                  </div>

                  {/* Phase Expanded Content */}
                  {isExpanded && (
                    <div className="phase-card-body">
                      <p className="phase-body-desc">{phase.description}</p>

                      <div className="milestones-checklist-section">
                        <span className="checklist-heading">Skill Milestones & Verification:</span>
                        <div className="milestones-grid">
                          {phase.skills.map((skillName) => {
                            const isChecked = !!completedMilestones[skillName];
                            return (
                              <div
                                key={skillName}
                                className={`milestone-check-item ${isChecked ? 'checked' : ''}`}
                                onClick={() => toggleMilestone(skillName)}
                              >
                                <div className="checkbox-box">
                                  {isChecked ? <FiCheck size={14} /> : null}
                                </div>
                                <div className="milestone-text-group">
                                  <span className="milestone-name">{skillName}</span>
                                  <span className="milestone-status-hint">
                                    {isChecked ? 'Mastered · Click to toggle' : 'Pending · Click to complete'}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Phase Action Footnote */}
                      <div className="phase-footer-bar">
                        <div className="phase-footer-left">
                          <FiZap className="text-cyan" />
                          <span>Recommended action: Build 1 capstone project before advancing.</span>
                        </div>
                        <Link to="/projects" className="btn btn-secondary btn-sm">
                          <FiLayers size={13} />
                          <span>View Projects</span>
                        </Link>
                      </div>

                    </div>
                  )}

                </div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM CTA */}
        <div className="glass-panel roadmap-bottom-panel">
          <div className="bottom-panel-left">
            <h3>Complete your roadmap with real proof of work.</h3>
            <p>Employers prioritize verifiable GitHub repositories, live demo URLs, and documented architecture decisions.</p>
          </div>
          <div className="bottom-panel-actions">
            <Link to="/projects" className="btn btn-primary btn-lg">
              <FiLayers />
              <span>Browse Capstone Projects</span>
            </Link>
            <Link to="/jobs" className="btn btn-secondary btn-lg">
              <FiBriefcase />
              <span>View Target Jobs</span>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
