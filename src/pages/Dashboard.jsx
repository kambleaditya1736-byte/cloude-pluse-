import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FiTarget, 
  FiTrendingUp, 
  FiCheckCircle, 
  FiBriefcase, 
  FiMap, 
  FiLayers, 
  FiFileText, 
  FiArrowRight, 
  FiBookOpen, 
  FiClock, 
  FiZap,
  FiActivity,
  FiExternalLink
} from 'react-icons/fi';
import { useCareer } from '../context/CareerContext';
import { CAREERS } from '../data/careers';
import { SAMPLE_JOBS } from '../data/jobs';
import { PROJECTS } from '../data/projects';
import ProgressRing from '../components/ProgressRing';
import './Dashboard.css';

export default function Dashboard() {
  const { selectedCareer, selectCareer, resumeData, completedMilestones, appliedJobs } = useCareer();

  const career = selectedCareer || CAREERS[0];
  const readiness = resumeData ? resumeData.jobReadiness : 74;
  const breakdown = resumeData ? resumeData.skillBreakdown : [];

  const allSkills = (career.phases || []).flatMap(p => p.skills);
  const completedCount = allSkills.filter(s => completedMilestones[s]).length;

  const matchingJobs = SAMPLE_JOBS.slice(0, 3);
  const matchingProjects = PROJECTS.slice(0, 2);

  const activities = [
    { text: 'Completed milestone: React 19 component architecture', time: '2 hours ago', icon: FiCheckCircle, color: 'text-emerald' },
    { text: 'AI Resume parsed against Software Developer profile', time: 'Yesterday', icon: FiFileText, color: 'text-cyan' },
    { text: 'Applied to Senior Full Stack Engineer at NovaTech (Demo)', time: '2 days ago', icon: FiBriefcase, color: 'text-indigo' },
    { text: 'Initiated 5-phase career mastery roadmap', time: '3 days ago', icon: FiMap, color: 'text-amber' }
  ];

  return (
    <div className="dashboard-page">
      <div className="container">
        
        {/* HEADER & GOAL SELECTOR */}
        <div className="dashboard-header-row">
          <div>
            <div className="badge-pill mb-2">
              <span>✦ ACTIVE CAREER INTELLIGENCE HUB</span>
            </div>
            <h1 className="dashboard-title">
              Good morning 👋 <span className="gradient-text">Here's your career progress.</span>
            </h1>
            <p className="dashboard-sub">
              Your personalized command center tracking skill mastery, capstone projects, and live market opportunities.
            </p>
          </div>

          <div className="dashboard-career-switch">
            <label htmlFor="dash-career-select" className="dash-switch-label">Target Career Goal:</label>
            <select
              id="dash-career-select"
              value={career.id}
              onChange={(e) => selectCareer(e.target.value)}
              className="dash-career-dropdown"
            >
              {CAREERS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.domain})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 4 TOP STAT CARDS */}
        <div className="dash-stat-cards-grid">
          
          <div className="glass-card dash-stat-card">
            <div className="dash-stat-header">
              <span className="dash-stat-title">Target Career</span>
              <div className="dash-stat-icon-box bg-indigo">
                <FiTarget />
              </div>
            </div>
            <div className="dash-stat-main-text">{career.name}</div>
            <div className="dash-stat-meta text-cyan">{career.domain} Domain</div>
          </div>

          <div className="glass-card dash-stat-card">
            <div className="dash-stat-header">
              <span className="dash-stat-title">Job Readiness</span>
              <div className="dash-stat-icon-box bg-emerald">
                <FiTrendingUp />
              </div>
            </div>
            <div className="dash-stat-main-text text-emerald">{readiness}%</div>
            <div className="dash-stat-meta text-emerald">+8% from last week</div>
          </div>

          <div className="glass-card dash-stat-card">
            <div className="dash-stat-header">
              <span className="dash-stat-title">Roadmap Skills</span>
              <div className="dash-stat-icon-box bg-cyan">
                <FiMap />
              </div>
            </div>
            <div className="dash-stat-main-text">{completedCount} / {allSkills.length}</div>
            <div className="dash-stat-meta text-secondary">Milestones Mastered</div>
          </div>

          <div className="glass-card dash-stat-card">
            <div className="dash-stat-header">
              <span className="dash-stat-title">Applications</span>
              <div className="dash-stat-icon-box bg-rose">
                <FiBriefcase />
              </div>
            </div>
            <div className="dash-stat-main-text">{appliedJobs.length} Active</div>
            <div className="dash-stat-meta text-secondary">Demo Trackers</div>
          </div>

        </div>

        {/* MAIN 2-COLUMN DASHBOARD GRID */}
        <div className="dash-main-layout">
          
          {/* LEFT COLUMN: READINESS, SKILLS, ACTIVE ROADMAP */}
          <div className="dash-col-left">
            
            {/* Career Readiness & ATS Gauge */}
            <div className="glass-card dash-panel">
              <div className="dash-panel-header">
                <div>
                  <h3 className="panel-heading">Career Readiness Matrix</h3>
                  <p className="panel-subtext">Overall algorithmic compatibility score against senior market standards.</p>
                </div>
                <Link to="/assessment" className="btn btn-outline btn-sm">
                  <FiFileText size={13} />
                  <span>Update Resume</span>
                </Link>
              </div>

              <div className="readiness-gauge-row">
                <ProgressRing
                  progress={readiness}
                  size={140}
                  radius={60}
                  stroke={8}
                  label="Match"
                  color="#38BDF8"
                  secondaryColor="#6366F1"
                />

                <div className="readiness-gauge-stats">
                  <div className="gauge-stat-box">
                    <span className="stat-lbl">ATS Resume Score</span>
                    <strong className="stat-val text-cyan">{resumeData.atsScore || 86}%</strong>
                  </div>
                  <div className="gauge-stat-box">
                    <span className="stat-lbl">Skills Matched</span>
                    <strong className="stat-val text-emerald">{resumeData.skillsMatchedCount || 14} / 20</strong>
                  </div>
                  <div className="gauge-stat-box">
                    <span className="stat-lbl">Critical Gaps</span>
                    <strong className="stat-val text-amber">{resumeData.skillsMissingCount || 6} Pending</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Skill Progress Breakdown */}
            <div className="glass-card dash-panel">
              <div className="dash-panel-header">
                <div>
                  <h3 className="panel-heading">Skill Proficiency Levels</h3>
                  <p className="panel-subtext">Your verified capabilities vs target requirements.</p>
                </div>
                <Link to="/gap" className="btn btn-outline btn-sm">
                  <span>Full Gap Matrix</span>
                  <FiArrowRight size={13} />
                </Link>
              </div>

              <div className="dash-skills-bars-list">
                {breakdown.slice(0, 5).map((skill) => (
                  <div key={skill.name} className="dash-skill-item">
                    <div className="skill-item-header">
                      <span className="skill-name-bold">{skill.name}</span>
                      <span className="skill-level-text">{skill.yourLevel} ➔ {skill.requiredLevel}</span>
                    </div>
                    <div className="dash-bar-track">
                      <div 
                        className="dash-bar-fill"
                        style={{
                          width: `${skill.percent}%`,
                          background: skill.status === 'Matched' ? 'var(--accent-emerald)' : (skill.status === 'Improve' ? 'var(--accent-amber)' : 'var(--accent-rose)')
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Active Roadmap Phase */}
            <div className="glass-card dash-panel">
              <div className="dash-panel-header">
                <div>
                  <h3 className="panel-heading">Active Roadmap Milestones</h3>
                  <p className="panel-subtext">Currently working through Phase 2.</p>
                </div>
                <Link to="/roadmap" className="btn btn-primary btn-sm">
                  <FiMap size={13} />
                  <span>Resume Roadmap</span>
                </Link>
              </div>

              <div className="active-roadmap-banner">
                <div className="roadmap-phase-title">Phase 2: Modern Architecture & State</div>
                <p className="roadmap-phase-desc">Deep dive into custom hooks, TypeScript types, and server components.</p>

                <div className="dash-milestones-inline">
                  {['React 19', 'TypeScript', 'Tailwind/Vanilla CSS'].map((item) => (
                    <div key={item} className="inline-milestone-chip">
                      <FiCheckCircle className="text-emerald" size={14} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: RECOMMENDED JOBS, PROJECTS, ACTIVITY */}
          <div className="dash-col-right">
            
            {/* Recommended Jobs */}
            <div className="glass-card dash-panel">
              <div className="dash-panel-header">
                <h3 className="panel-heading">Recommended Opportunities</h3>
                <Link to="/jobs" className="view-all-link">View All Jobs →</Link>
              </div>

              <div className="dash-jobs-list">
                {matchingJobs.map((job) => (
                  <div key={job.id} className="dash-job-card">
                    <div className="dash-job-top">
                      <h4 className="dash-job-title">{job.title}</h4>
                      <span className="job-match-pill">{job.matchPercentage}% Match</span>
                    </div>
                    <div className="dash-job-company">{job.company} · {job.location}</div>
                    <div className="dash-job-salary">{job.salaryRange}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Capstone Projects */}
            <div className="glass-card dash-panel">
              <div className="dash-panel-header">
                <h3 className="panel-heading">Recommended Capstone</h3>
                <Link to="/projects" className="view-all-link">All Projects →</Link>
              </div>

              <div className="dash-projects-list">
                {matchingProjects.map((proj) => (
                  <div key={proj.id} className="dash-project-item">
                    <span className="dash-proj-diff">{proj.difficulty}</span>
                    <h4 className="dash-proj-title">{proj.title}</h4>
                    <p className="dash-proj-desc">{proj.description}</p>
                    <Link to="/projects" className="dash-proj-link">
                      <span>View implementation guide</span>
                      <FiArrowRight size={12} />
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="glass-card dash-panel">
              <div className="dash-panel-header">
                <h3 className="panel-heading">Recent Activity</h3>
              </div>

              <div className="activity-timeline">
                {activities.map((act, i) => {
                  const Icon = act.icon;
                  return (
                    <div key={i} className="activity-item">
                      <div className={`activity-icon-dot ${act.color}`}>
                        <Icon size={14} />
                      </div>
                      <div className="activity-text-wrap">
                        <div className="activity-text">{act.text}</div>
                        <div className="activity-time">{act.time}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
