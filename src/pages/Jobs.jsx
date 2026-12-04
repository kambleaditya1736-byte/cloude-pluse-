import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  FiBriefcase, 
  FiMapPin, 
  FiClock, 
  FiDollarSign, 
  FiCheckCircle, 
  FiAlertTriangle, 
  FiFilter, 
  FiExternalLink, 
  FiSearch, 
  FiSend, 
  FiX, 
  FiCheck,
  FiInfo,
  FiGlobe,
  FiRadio
} from 'react-icons/fi';
import { SAMPLE_JOBS, CITY_HUBS } from '../data/jobs';
import { CAREERS } from '../data/careers';
import { useCareer } from '../context/CareerContext';
import './Jobs.css';

export default function Jobs() {
  const [searchParams] = useSearchParams();
  const careerParam = searchParams.get('career');

  const { selectedCareer, appliedJobs, toggleApplyJob } = useCareer();

  const [careerFilter, setCareerFilter] = useState(careerParam || (selectedCareer ? selectedCareer.slug : 'All'));
  const [selectedCity, setSelectedCity] = useState('All');
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [expFilter, setExpFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [applyModalJob, setApplyModalJob] = useState(null);
  const [appliedSuccess, setAppliedSuccess] = useState(false);

  const filteredJobs = useMemo(() => {
    return SAMPLE_JOBS.filter((job) => {
      const matchesCareer = careerFilter === 'All' || job.careerSlug.toLowerCase() === careerFilter.toLowerCase() || job.domain.toLowerCase() === careerFilter.toLowerCase();
      const matchesCity = selectedCity === 'All' || job.location.toLowerCase().includes(selectedCity.toLowerCase()) || (selectedCity === 'Remote' && job.isRemote);
      const matchesRemote = !remoteOnly || job.isRemote;
      const matchesExp = expFilter === 'All' || job.experienceLevel.toLowerCase().includes(expFilter.toLowerCase());
      const matchesQuery = 
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.requiredSkills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCareer && matchesCity && matchesRemote && matchesExp && matchesQuery;
    });
  }, [careerFilter, selectedCity, remoteOnly, expFilter, searchQuery]);

  const handleApply = (e) => {
    e.preventDefault();
    if (applyModalJob) {
      toggleApplyJob(applyModalJob.id);
      setAppliedSuccess(true);
      setTimeout(() => {
        setAppliedSuccess(false);
        setApplyModalJob(null);
      }, 1500);
    }
  };

  return (
    <div className="jobs-page">
      <div className="container">
        
        {/* 1. HEADER & NOTICE */}
        <div className="jobs-header-row">
          <div>
            <div className="jobs-badge-group">
              <span className="badge-pill">✦ LIVE OPPORTUNITIES & LOCATION RADAR</span>
              <span className="demo-badge-indicator">
                <FiInfo size={12} />
                <span>Demo Job Data · API-Ready Architecture</span>
              </span>
            </div>
            <h1 className="jobs-title">
              Find Jobs That <span className="gradient-text">Match Your Profile.</span>
            </h1>
            <p className="jobs-subtitle">
              Verified openings with profile match calculations, skill gap cross-referencing, and global tech corridor distribution.
            </p>
          </div>
        </div>

        {/* 2. INTERACTIVE MAP / CITY HUBS VISUALIZATION */}
        <div className="glass-panel map-visualization-panel">
          <div className="map-panel-header">
            <div className="map-header-left">
              <div className="map-icon-circle">
                <FiGlobe size={20} className="text-cyan" />
              </div>
              <div>
                <h3 className="map-panel-title">Global Technology Hubs & Corridors</h3>
                <p className="map-panel-sub">Interactive geographic radar. Click a hub to filter active opportunities in real-time.</p>
              </div>
            </div>
            <span className="map-api-badge">Map Coordinates: WGS-84 (Demo)</span>
          </div>

          <div className="map-visual-grid">
            {/* Visual map radar grid */}
            <div className="radar-grid-bg">
              <div className="radar-sweep" />
              <div className="radar-concentric-1" />
              <div className="radar-concentric-2" />
              <div className="radar-center-dot" />

              {/* City Marker Pins on Radar */}
              {CITY_HUBS.map((hub) => {
                const isActive = selectedCity === hub.city;
                return (
                  <button
                    key={hub.city}
                    className={`city-marker-pin ${isActive ? 'active' : ''}`}
                    onClick={() => setSelectedCity(isActive ? 'All' : hub.city)}
                    title={`${hub.city} (${hub.count} Jobs)`}
                  >
                    <span className="marker-pulse" />
                    <span className="marker-dot" />
                    <span className="marker-tooltip">{hub.city.split(',')[0]} ({hub.count})</span>
                  </button>
                );
              })}
            </div>

            {/* City Hubs Quick Selector */}
            <div className="city-hubs-list">
              <span className="hubs-list-title">Key Innovation Corridors:</span>
              <div className="hubs-buttons-grid">
                <button
                  className={`hub-btn ${selectedCity === 'All' ? 'active' : ''}`}
                  onClick={() => setSelectedCity('All')}
                >
                  <span className="hub-city-name">All Locations</span>
                  <span className="hub-count">{SAMPLE_JOBS.length * 12}</span>
                </button>

                {CITY_HUBS.map((hub) => {
                  const isActive = selectedCity === hub.city;
                  return (
                    <button
                      key={hub.city}
                      className={`hub-btn ${isActive ? 'active' : ''}`}
                      onClick={() => setSelectedCity(isActive ? 'All' : hub.city)}
                    >
                      <div className="hub-btn-main">
                        <span className="hub-city-name">{hub.city}</span>
                        <span className="hub-city-label">{hub.label}</span>
                      </div>
                      <span className="hub-count">{hub.count}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 3. SEARCH & FILTERS BAR */}
        <div className="glass-panel jobs-filters-bar">
          
          <div className="search-filter-input">
            <FiSearch className="filter-search-icon" />
            <input
              type="text"
              placeholder="Search by title, company, keyword (e.g., React, AWS)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="jobs-search-box"
              aria-label="Search job listings"
            />
          </div>

          <div className="filter-dropdowns-row">
            {/* Career filter */}
            <select
              value={careerFilter}
              onChange={(e) => setCareerFilter(e.target.value)}
              className="jobs-filter-select"
            >
              <option value="All">All Roles</option>
              {CAREERS.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>

            {/* Exp filter */}
            <select
              value={expFilter}
              onChange={(e) => setExpFilter(e.target.value)}
              className="jobs-filter-select"
            >
              <option value="All">All Experience</option>
              <option value="Entry">Entry Level</option>
              <option value="Mid">Mid Level</option>
              <option value="Senior">Senior Level</option>
            </select>

            {/* Remote toggle */}
            <button
              className={`remote-toggle-btn ${remoteOnly ? 'active' : ''}`}
              onClick={() => setRemoteOnly(!remoteOnly)}
            >
              <FiRadio size={14} />
              <span>Remote Only</span>
            </button>
          </div>

        </div>

        {/* 4. RESULTS STATS & LISTINGS */}
        <div className="jobs-results-header">
          <div className="jobs-count-text">
            Found <strong>{filteredJobs.length}</strong> matching positions {selectedCity !== 'All' && `in ${selectedCity}`}
          </div>

          {(selectedCity !== 'All' || careerFilter !== 'All' || remoteOnly || searchQuery) && (
            <button
              className="reset-filters-btn"
              onClick={() => {
                setSelectedCity('All');
                setCareerFilter('All');
                setRemoteOnly(false);
                setSearchQuery('');
                setExpFilter('All');
              }}
            >
              <FiX size={13} />
              <span>Clear Filters</span>
            </button>
          )}
        </div>

        {/* JOB CARDS LIST */}
        <div className="jobs-cards-stack">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => {
              const isApplied = appliedJobs.includes(job.id);
              return (
                <div key={job.id} className="glass-card job-card-item">
                  
                  {/* Left Main Meta */}
                  <div className="job-card-main-col">
                    <div className="job-top-tags">
                      <span className="job-company-name">{job.company}</span>
                      <span className="meta-dot">·</span>
                      <span className="job-source-badge">{job.source}</span>
                      <span className="meta-dot">·</span>
                      <span className="job-posted-time">
                        <FiClock size={12} />
                        <span>{job.postedDate}</span>
                      </span>
                    </div>

                    <h3 className="job-title">{job.title}</h3>

                    <div className="job-meta-chips">
                      <span className="job-meta-chip">
                        <FiMapPin size={13} className="text-cyan" />
                        <span>{job.location}</span>
                      </span>
                      <span className="job-meta-chip">
                        <FiBriefcase size={13} className="text-indigo" />
                        <span>{job.workType}</span>
                      </span>
                      <span className="job-meta-chip">
                        <FiDollarSign size={13} className="text-emerald" />
                        <span>{job.salaryRange}</span>
                      </span>
                    </div>

                    <p className="job-desc-snippet">{job.description}</p>

                    {/* Skill Match Breakdown */}
                    <div className="job-skills-match-row">
                      <div className="skills-match-col">
                        <span className="skill-section-lbl text-emerald">
                          <FiCheckCircle size={12} />
                          <span>Matched Skills:</span>
                        </span>
                        <div className="skills-pills-wrap">
                          {job.matchedSkills.map((s) => (
                            <span key={s} className="skill-pill-matched">{s}</span>
                          ))}
                        </div>
                      </div>

                      {job.missingSkills.length > 0 && (
                        <div className="skills-match-col">
                          <span className="skill-section-lbl text-amber">
                            <FiAlertTriangle size={12} />
                            <span>Skills to Learn:</span>
                          </span>
                          <div className="skills-pills-wrap">
                            {job.missingSkills.map((s) => (
                              <span key={s} className="skill-pill-missing">{s}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Match Score & Apply */}
                  <div className="job-card-action-col">
                    <div className="match-score-badge-box">
                      <div className="match-score-num">{job.matchPercentage}%</div>
                      <div className="match-score-lbl">Profile Match</div>
                    </div>

                    <button
                      className={`btn ${isApplied ? 'btn-secondary applied' : 'btn-primary'} btn-block`}
                      onClick={() => setApplyModalJob(job)}
                    >
                      {isApplied ? (
                        <>
                          <FiCheck size={14} />
                          <span>Applied (Demo)</span>
                        </>
                      ) : (
                        <>
                          <FiSend size={14} />
                          <span>Quick Apply</span>
                        </>
                      )}
                    </button>
                  </div>

                </div>
              );
            })
          ) : (
            <div className="glass-card no-jobs-box">
              <FiBriefcase size={40} className="text-muted mb-3" />
              <h3>No matching jobs found</h3>
              <p>Try adjusting your search criteria, clearing city filters, or toggling remote options.</p>
            </div>
          )}
        </div>

      </div>

      {/* QUICK APPLY MODAL */}
      {applyModalJob && (
        <div className="modal-backdrop" onClick={() => setApplyModalJob(null)}>
          <div className="glass-panel job-apply-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="badge-pill mb-1">{applyModalJob.company}</span>
                <h2>Apply to <span className="gradient-text">{applyModalJob.title}</span></h2>
              </div>
              <button 
                className="modal-close-btn"
                onClick={() => setApplyModalJob(null)}
                aria-label="Close modal"
              >
                <FiX size={20} />
              </button>
            </div>

            {appliedSuccess ? (
              <div className="apply-success-message">
                <FiCheckCircle size={48} className="text-emerald mb-3" />
                <h3>Application Submitted! (Demo)</h3>
                <p>Your resume profile was saved to your active applications in the dashboard.</p>
              </div>
            ) : (
              <form onSubmit={handleApply} className="apply-form">
                <div className="modal-demo-notice">
                  <FiInfo size={14} />
                  <span>Demo application workflow. Attaches your current AI-benchmarked profile.</span>
                </div>

                <div className="form-field">
                  <label>Full Name</label>
                  <input type="text" defaultValue="Alex Chen" className="form-input" required />
                </div>

                <div className="form-field">
                  <label>Email Address</label>
                  <input type="email" defaultValue="alex.chen@example.com" className="form-input" required />
                </div>

                <div className="form-field">
                  <label>Attached Resume</label>
                  <div className="attached-resume-box">
                    <FiBriefcase className="text-cyan" />
                    <span>Alex_Chen_Senior_Developer_Resume.pdf (Match: {applyModalJob.matchPercentage}%)</span>
                  </div>
                </div>

                <div className="apply-modal-actions">
                  <button type="submit" className="btn btn-primary btn-block">
                    <FiSend />
                    <span>Confirm & Submit Application</span>
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
