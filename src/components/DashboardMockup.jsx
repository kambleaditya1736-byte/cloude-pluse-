import React from 'react';
import './DashboardMockup.css';

function DashboardMockup({ simple }) {
  const skills = [
    { name: 'Linux', percent: 85 },
    { name: 'Git', percent: 80 },
    { name: 'Docker', percent: 65 },
    { name: 'Kubernetes', percent: 40 },
    { name: 'AWS', percent: 35 },
  ];

  return (
    <div className={simple ? 'dashboard-mockup simple' : 'dashboard-mockup'}>
      <div className="card career-goal">
        <h4>Career Goal</h4>
        <p>DevOps Engineer</p>
      </div>
      <div className="card career-readiness">
        <h4>Career Readiness</h4>
        <p>68%</p>
        <div className="progress-bar">
          <div className="filled" style={{ width: '68%' }} />
        </div>
      </div>
      <div className="card skill-progress">
        <h4>Your Skills</h4>
        {skills.map(s => (
          <div key={s.name} className="skill-item">
            <span className="skill-name">{s.name}</span>
            <div className="progress-bar">
              <div className="filled" style={{ width: `${s.percent}%` }} />
            </div>
            <span className="skill-percent">{s.percent}%</span>
          </div>
        ))}
      </div>
      <div className="card next-skill">
        <h4>Next Skill</h4>
        <p>Kubernetes</p>
      </div>
      {simple && (
        <div className="floating-card skill-gap-found">
          <h5>Skill Gap Found</h5>
          <p>3 Skills to Improve</p>
        </div>
      )}
    </div>
  );
}

export default DashboardMockup;
