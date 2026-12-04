import { Link } from 'react-router-dom';
import { FiZap, FiGithub, FiTwitter, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="container footer-container">
        
        {/* TOP ROW */}
        <div className="footer-top-grid">
          
          {/* BRAND COLUMN */}
          <div className="footer-brand-col">
            <Link to="/" className="footer-logo">
              <div className="logo-icon-wrapper-sm">
                <FiZap className="logo-icon" />
              </div>
              <span className="logo-title">CareerPath<span className="logo-ai-badge">AI</span></span>
            </Link>
            
            <p className="footer-tagline">
              "Your Career. Your Skills. Your Roadmap."
            </p>
            
            <p className="footer-bio">
              Intelligent multi-domain career navigation platform helping professionals uncover hidden skill gaps, build structured portfolios, and unlock career-defining opportunities.
            </p>

            <div className="footer-socials">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="GitHub">
                <FiGithub />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="LinkedIn">
                <FiLinkedin />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="Twitter">
                <FiTwitter />
              </a>
              <a href="mailto:support@careerpathai.dev" className="social-icon-btn" aria-label="Contact Email">
                <FiMail />
              </a>
            </div>
          </div>

          {/* PRODUCT LINKS */}
          <div className="footer-nav-col">
            <h4 className="footer-col-title">Platform</h4>
            <ul className="footer-links-list">
              <li><Link to="/explorer">Explore Careers</Link></li>
              <li><Link to="/assessment">AI Resume Analysis</Link></li>
              <li><Link to="/gap">Skill Gap Dashboard</Link></li>
              <li><Link to="/roadmap">Personalized Roadmap</Link></li>
              <li><Link to="/projects">Portfolio Projects</Link></li>
              <li><Link to="/jobs">Live Jobs & Locations</Link></li>
            </ul>
          </div>

          {/* DOMAINS */}
          <div className="footer-nav-col">
            <h4 className="footer-col-title">Career Domains</h4>
            <ul className="footer-links-list">
              <li><Link to="/explorer?domain=Technology">Technology & Software</Link></li>
              <li><Link to="/explorer?domain=AI%20%26%20Data">AI & Data Science</Link></li>
              <li><Link to="/explorer?domain=Cloud%20%26%20DevOps">Cloud & DevOps</Link></li>
              <li><Link to="/explorer?domain=Cybersecurity">Cybersecurity & SecOps</Link></li>
              <li><Link to="/explorer?domain=Design">UI/UX & Product Design</Link></li>
              <li><Link to="/explorer?domain=Business">Product & Business</Link></li>
            </ul>
          </div>

          {/* COMPANY & LEGAL */}
          <div className="footer-nav-col">
            <h4 className="footer-col-title">Resources & Legal</h4>
            <ul className="footer-links-list">
              <li><Link to="/premium">SaaS Pricing & Plans</Link></li>
              <li><Link to="/dashboard">User Progress Hub</Link></li>
              <li><a href="#demo-notice">Demo Architecture</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
            </ul>
          </div>

        </div>

        {/* BOTTOM ROW */}
        <div className="footer-bottom-bar">
          <div className="footer-copyright">
            © {new Date().getFullYear()} CareerPath AI Technologies Inc. All rights reserved.
          </div>
          <div className="footer-demo-pill">
            <span className="demo-dot" />
            <span>Commercial SaaS Demo Platform · API-Ready Architecture</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
