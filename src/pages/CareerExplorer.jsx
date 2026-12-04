import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { 
  FiSearch, 
  FiArrowRight, 
  FiTrendingUp, 
  FiDollarSign, 
  FiFileText, 
  FiFilter, 
  FiCheckCircle,
  FiCode,
  FiCpu,
  FiCloud,
  FiShield,
  FiLayers,
  FiBriefcase,
  FiActivity,
  FiBookOpen,
  FiSettings,
  FiX
} from 'react-icons/fi';
import { DOMAINS } from '../data/domains';
import { CAREERS } from '../data/careers';
import { useCareer } from '../context/CareerContext';
import './CareerExplorer.css';

const domainIconsMap = {
  Technology: FiCode,
  'AI & Data': FiCpu,
  'Cloud & DevOps': FiCloud,
  Cybersecurity: FiShield,
  Design: FiLayers,
  Business: FiBriefcase,
  Marketing: FiTrendingUp,
  Finance: FiDollarSign,
  Healthcare: FiActivity,
  Engineering: FiSettings,
  Education: FiBookOpen
};

export default function CareerExplorer() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialDomain = searchParams.get('domain') || 'All';
  const initialSearch = searchParams.get('search') || '';

  const [selectedDomain, setSelectedDomain] = useState(initialDomain);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [levelFilter, setLevelFilter] = useState('All');
  
  const { selectCareer } = useCareer();

  useEffect(() => {
    const domainFromUrl = searchParams.get('domain');
    const searchFromUrl = searchParams.get('search');
    if (domainFromUrl) setSelectedDomain(domainFromUrl);
    if (searchFromUrl !== null) setSearchQuery(searchFromUrl);
  }, [searchParams]);

  const filteredCareers = useMemo(() => {
    return CAREERS.filter((career) => {
      const matchesDomain = selectedDomain === 'All' || career.domain.toLowerCase() === selectedDomain.toLowerCase();
      const matchesSearch = 
        career.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        career.overview.toLowerCase().includes(searchQuery.toLowerCase()) ||
        career.technicalSkills.some(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()));
      
      return matchesDomain && matchesSearch;
    });
  }, [selectedDomain, searchQuery]);

  const handleDomainSelect = (domainName) => {
    setSelectedDomain(domainName);
    setSearchParams(prev => {
      const params = new URLSearchParams(prev);
      if (domainName === 'All') {
        params.delete('domain');
      } else {
        params.set('domain', domainName);
      }
      return params;
    });
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setSearchParams(prev => {
      const params = new URLSearchParams(prev);
      if (!value) {
        params.delete('search');
      } else {
        params.set('search', value);
      }
      return params;
    });
  };

  return (
    <div className="explorer-page">
      
      {/* 1. HERO HEADER */}
      <section className="explorer-header-section">
        <div className="container text-center">
          <div className="badge-pill mb-3">
            <span>✦ CAREER INTELLIGENCE CATALOG</span>
          </div>
          <h1 className="explorer-title">
            Explore Your <span className="gradient-text">Career Possibilities.</span>
          </h1>
          <p className="explorer-subtitle">
            Benchmark 50+ high-growth careers across 11 major professional domains. Discover real skill requirements, market salaries, and custom milestones.
          </p>

          {/* SEARCH BAR */}
          <div className="explorer-search-wrapper">
            <div className="search-bar-inner">
              <FiSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search by role, tool, or keyword (e.g., Python, Cloud, Product Manager)..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="explorer-search-input"
                aria-label="Search career catalog"
              />
              {searchQuery && (
                <button 
                  className="clear-search-btn"
                  onClick={() => handleSearchChange('')}
                  aria-label="Clear search"
                >
                  <FiX />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. MAIN EXPLORER INTERFACE */}
      <section className="explorer-main-section">
        <div className="container explorer-layout-grid">
          
          {/* LEFT SIDEBAR: DOMAINS */}
          <aside className="explorer-sidebar">
            <div className="glass-panel sidebar-panel">
              <div className="sidebar-header">
                <div className="sidebar-title-group">
                  <FiFilter className="text-cyan" />
                  <h3>Career Domains</h3>
                </div>
                <span className="total-roles-badge">{CAREERS.length} Roles</span>
              </div>

              <div className="domains-nav-list">
                <button
                  className={`domain-nav-btn ${selectedDomain === 'All' ? 'active' : ''}`}
                  onClick={() => handleDomainSelect('All')}
                >
                  <span className="domain-btn-name">All Domains</span>
                  <span className="domain-btn-count">{CAREERS.length}</span>
                </button>

                {DOMAINS.map((dom) => {
                  const Icon = domainIconsMap[dom.name] || FiCode;
                  const isActive = selectedDomain.toLowerCase() === dom.name.toLowerCase();
                  const count = CAREERS.filter(c => c.domain.toLowerCase() === dom.name.toLowerCase()).length;
                  
                  return (
                    <button
                      key={dom.id}
                      className={`domain-nav-btn ${isActive ? 'active' : ''}`}
                      onClick={() => handleDomainSelect(dom.name)}
                    >
                      <div className="domain-nav-left">
                        <Icon className="domain-nav-icon" style={{ color: dom.color }} />
                        <span className="domain-btn-name">{dom.name}</span>
                      </div>
                      <span className="domain-btn-count">{count || dom.careerCount}</span>
                    </button>
                  );
                })}
              </div>

              {/* SIDEBAR CTA */}
              <div className="sidebar-resume-banner">
                <h4>Unsure which fits?</h4>
                <p>Upload your resume and let AI match you with the top 3 roles.</p>
                <Link to="/assessment" className="btn btn-primary btn-sm btn-block">
                  <FiFileText />
                  <span>Resume Assessment</span>
                </Link>
              </div>
            </div>
          </aside>

          {/* RIGHT: CAREER CARDS GRID */}
          <main className="explorer-content-area">
            
            {/* Top Bar Filter Info */}
            <div className="results-top-bar">
              <div className="results-info-group">
                <span className="results-domain-tag">
                  {selectedDomain === 'All' ? 'Showing All Careers' : selectedDomain}
                </span>
                <span className="results-count-text">
                  Showing <strong>{filteredCareers.length}</strong> matching career profiles
                </span>
              </div>

              {searchQuery && (
                <div className="active-filter-chip">
                  <span>Keyword: "{searchQuery}"</span>
                  <button onClick={() => handleSearchChange('')}><FiX size={14} /></button>
                </div>
              )}
            </div>

            {/* Grid of Careers */}
            {filteredCareers.length > 0 ? (
              <div className="careers-cards-grid">
                {filteredCareers.map((career) => {
                  const DomainIcon = domainIconsMap[career.domain] || FiCode;
                  return (
                    <div key={career.id} className="glass-card career-card-item">
                      
                      {/* Top Meta */}
                      <div className="career-card-top">
                        <div className="career-domain-pill">
                          <DomainIcon size={14} />
                          <span>{career.domain}</span>
                        </div>
                        <span className="career-growth-badge">
                          <FiTrendingUp size={12} />
                          <span>{career.salary.growth}</span>
                        </span>
                      </div>

                      {/* Title & Tagline */}
                      <h3 className="career-title">{career.name}</h3>
                      <p className="career-tagline">{career.tagline}</p>

                      {/* Salary Metric */}
                      <div className="career-salary-box">
                        <div className="salary-label">
                          <FiDollarSign size={14} className="text-emerald" />
                          <span>Median Market Compensation</span>
                        </div>
                        <div className="salary-value">{career.salary.median}</div>
                      </div>

                      {/* Required Skills Tags */}
                      <div className="career-skills-section">
                        <span className="skills-heading">Core Skills Required:</span>
                        <div className="skills-pills-wrap">
                          {career.technicalSkills.slice(0, 4).map((skill) => (
                            <span key={skill.name} className="skill-mini-pill">
                              {skill.name}
                            </span>
                          ))}
                          {career.technicalSkills.length > 4 && (
                            <span className="skill-mini-pill-more">
                              +{career.technicalSkills.length - 4} more
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="career-card-actions">
                        <Link 
                          to={`/career/${career.slug}`} 
                          className="btn btn-primary btn-sm flex-1"
                          onClick={() => selectCareer(career.id)}
                        >
                          <span>View Career Details</span>
                          <FiArrowRight size={14} />
                        </Link>
                        <Link 
                          to={`/assessment?career=${career.slug}`}
                          className="btn btn-secondary btn-sm"
                          title="Analyze your resume against this role"
                          onClick={() => selectCareer(career.id)}
                        >
                          <FiFileText size={14} />
                        </Link>
                      </div>

                    </div>
                  );
                })}
              </div>
            ) : (
              /* No Results State */
              <div className="glass-card no-results-box">
                <div className="no-results-icon">🔍</div>
                <h3>No Careers Found</h3>
                <p>We couldn't find any career matching "<strong>{searchQuery}</strong>" under {selectedDomain}.</p>
                <button 
                  className="btn btn-secondary btn-sm mt-4"
                  onClick={() => {
                    setSelectedDomain('All');
                    setSearchQuery('');
                  }}
                >
                  Reset All Filters
                </button>
              </div>
            )}

          </main>

        </div>
      </section>

    </div>
  );
}