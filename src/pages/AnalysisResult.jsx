import { Link } from 'react-router-dom';
import { 
  FiCheckCircle, 
  FiAlertTriangle, 
  FiXCircle, 
  FiArrowRight, 
  FiFileText, 
  FiLayers, 
  FiMap, 
  FiBriefcase, 
  FiShield, 
  FiZap,
  FiInfo,
  FiTrendingUp
} from 'react-icons/fi';
import { useCareer } from '../context/CareerContext';
import ProgressRing from '../components/ProgressRing';
import './AnalysisResult.css';

export default function AnalysisResult() {
  const { selectedCareer, resumeData } = useCareer();

  const careerName = selectedCareer ? selectedCareer.name : 'Software Developer';
  const readiness = resumeData ? resumeData.jobReadiness : 74;
  const breakdown = resumeData ? resumeData.skillBreakdown : [];

  return (
    <div className="analysis-page">
      <div className="container">
        
        {/* TOP BANNER & HEADER */}
        <div className="analysis-header-row">
          <div>
            <div className="analysis-badge-group">
              <span className="badge-pill">✦ AI RESUME BENCHMARK REPORT</span>
              <span className="demo-badge-indicator">
                <FiInfo size={12} />
                <span>Demo Analysis Generated</span>
              </span>
            </div>
            <h1 className="analysis-title">
              Your Career <span className="gradient-text">Analysis Report</span>
            </h1>
            <p className="analysis-subtitle">
              Benchmarking your resume against <strong>{careerName}</strong> industry requirements.
            </p>
          </div>

          <div className="analysis-top-actions">
            <Link to="/assessment" className="btn btn-secondary btn-sm">
              <FiFileText />
              <span>Re-upload Resume</span>
            </Link>
          </div>
        </div>

        {/* OVERALL READINESS SCORECARD */}
        <div className="glass-panel readiness-scorecard">
          <div className="readiness-visual-col">
            <ProgressRing
              progress={readiness}
              size={170}
              radius={70}
              stroke={10}
              label="Job Readiness"
              sublabel="Strong Foundation"
              color="#38BDF8"
              secondaryColor="#6366F1"
            />
          </div>

          <div className="readiness-intel-col">
            <div className="intel-summary-header">
              <h2>Profile Compatibility: <span className="text-emerald">{readiness}% Ready</span></h2>
              <p>
                Your resume demonstrates strong competency in frontend architecture, database querying, and core workflows. Closing 2 critical gaps will place you in the top 10% of applicants.
              </p>
            </div>

            {/* Micro Metrics Grid */}
            <div className="scorecard-metrics-grid">
              <div className="micro-metric-box">
                <div className="micro-metric-val text-emerald">
                  <FiCheckCircle />
                  <span>{resumeData.skillsMatchedCount || 14}</span>
                </div>
                <div className="micro-metric-lbl">Skills Matched</div>
              </div>

              <div className="micro-metric-box">
                <div className="micro-metric-val text-rose">
                  <FiAlertTriangle />
                  <span>{resumeData.skillsMissingCount || 6}</span>
                </div>
                <div className="micro-metric-lbl">Skills Missing</div>
              </div>

              <div className="micro-metric-box">
                <div className="micro-metric-val text-cyan">
                  <FiZap />
                  <span>{resumeData.atsScore || 86}%</span>
                </div>
                <div className="micro-metric-lbl">ATS Match Score</div>
              </div>

              <div className="micro-metric-box">
                <div className="micro-metric-val text-indigo">
                  <FiShield />
                  <span>{resumeData.formattingQuality || 92}%</span>
                </div>
                <div className="micro-metric-lbl">Resume Quality</div>
              </div>
            </div>
          </div>
        </div>

        {/* 2-COLUMN MAIN CONTENT */}
        <div className="analysis-grid-layout">
          
          {/* LEFT: DETAILED SKILL COMPARISON */}
          <div className="analysis-main-col">
            
            <div className="glass-card analysis-card-panel">
              <div className="panel-header-row">
                <div>
                  <h3 className="panel-title">Skill Comparison Matrix</h3>
                  <p className="panel-sub">Comparing your demonstrated experience against required industry proficiency levels.</p>
                </div>
                <Link to="/gap" className="btn btn-outline btn-sm">
                  <span>Deep Gap Matrix</span>
                  <FiArrowRight />
                </Link>
              </div>

              <div className="skill-comparison-table-wrap">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Skill</th>
                      <th>Your Level</th>
                      <th>Required Level</th>
                      <th>Match Level</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {breakdown.map((item) => {
                      const isMatched = item.status === 'Matched';
                      const isImprove = item.status === 'Improve';
                      return (
                        <tr key={item.name}>
                          <td>
                            <strong className="skill-name-cell">{item.name}</strong>
                          </td>
                          <td>
                            <span className="skill-level-text">{item.yourLevel}</span>
                          </td>
                          <td>
                            <span className="skill-level-target">{item.requiredLevel}</span>
                          </td>
                          <td style={{ minWidth: '120px' }}>
                            <div className="table-bar-track">
                              <div 
                                className="table-bar-fill" 
                                style={{ 
                                  width: `${item.percent}%`,
                                  background: isMatched ? 'var(--accent-emerald)' : (isImprove ? 'var(--accent-amber)' : 'var(--accent-rose)')
                                }} 
                              />
                            </div>
                          </td>
                          <td>
                            <span className={`status-pill status-${item.status.toLowerCase()}`}>
                              {isMatched && <FiCheckCircle size={12} />}
                              {isImprove && <FiAlertTriangle size={12} />}
                              {!isMatched && !isImprove && <FiXCircle size={12} />}
                              <span>{item.status}</span>
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* EXPERIENCE & ATS SUMMARY */}
            <div className="glass-card analysis-card-panel">
              <h3 className="panel-title">Resume Quality & ATS Insights</h3>
              <p className="panel-sub">Automated recommendations to elevate your profile in applicant tracking algorithms.</p>

              <div className="ats-insights-grid">
                <div className="ats-insight-box">
                  <div className="ats-box-header">
                    <FiCheckCircle className="text-emerald" />
                    <strong>High Impact Verbs</strong>
                  </div>
                  <p>Your bullets use active ownership verbs ("Architected", "Optimized", "Engineered").</p>
                </div>

                <div className="ats-insight-box">
                  <div className="ats-box-header">
                    <FiAlertTriangle className="text-amber" />
                    <strong>Quantifiable Metrics</strong>
                  </div>
                  <p>Add 2-3 specific business outcomes (e.g., "Reduced page load time by 38%").</p>
                </div>

                <div className="ats-insight-box">
                  <div className="ats-box-header">
                    <FiCheckCircle className="text-emerald" />
                    <strong>Clean Typography & Structure</strong>
                  </div>
                  <p>Single-column layout parsed cleanly with 0 unreadable tables or image artifacts.</p>
                </div>

                <div className="ats-insight-box">
                  <div className="ats-box-header">
                    <FiAlertTriangle className="text-cyan" />
                    <strong>Target Role Keywords</strong>
                  </div>
                  <p>Recommend adding mention of Docker, Cloud Services, and CI/CD pipelines.</p>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT SIDEBAR: STRENGTHS & ROADMAP NEXT STEPS */}
          <aside className="analysis-side-col">
            
            {/* STRENGTHS */}
            <div className="glass-card analysis-side-box">
              <div className="side-box-header text-emerald">
                <FiCheckCircle size={18} />
                <h4>Key Profile Strengths</h4>
              </div>
              <ul className="side-bullets-list">
                {resumeData.strengths.map((str, idx) => (
                  <li key={idx}>
                    <span className="bullet-dot bg-emerald" />
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* AREAS TO IMPROVE */}
            <div className="glass-card analysis-side-box">
              <div className="side-box-header text-amber">
                <FiAlertTriangle size={18} />
                <h4>Critical Areas to Improve</h4>
              </div>
              <ul className="side-bullets-list">
                {resumeData.areasToImprove.map((area, idx) => (
                  <li key={idx}>
                    <span className="bullet-dot bg-amber" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* NEXT STEP CTA */}
            <div className="glass-panel next-step-cta-card">
              <div className="next-step-icon">
                <FiMap size={24} />
              </div>
              <h3>Ready to close your skill gaps?</h3>
              <p>Your personalized 5-phase learning roadmap is prepared.</p>

              <div className="next-step-btn-stack">
                <Link to="/gap" className="btn btn-secondary btn-block">
                  <FiLayers />
                  <span>Inspect Skill Gap</span>
                </Link>
                <Link to="/roadmap" className="btn btn-primary btn-block">
                  <FiMap />
                  <span>Generate Roadmap →</span>
                </Link>
                <Link to="/jobs" className="btn btn-outline btn-block">
                  <FiBriefcase />
                  <span>View 124 Matching Jobs</span>
                </Link>
              </div>
            </div>

          </aside>

        </div>

      </div>
    </div>
  );
}
