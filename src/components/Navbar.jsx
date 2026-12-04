import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

import {
  FiCompass,
  FiBriefcase,
  FiMap,
  FiLayers,
  FiLayout,
  FiCreditCard,
  FiFileText,
  FiMenu,
  FiX,
  FiZap,
  FiLogIn,
  FiUserPlus
} from 'react-icons/fi';

import './Navbar.css';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem('careerpath_user')
  );

  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);

    setIsLoggedIn(
      !!localStorage.getItem('careerpath_user')
    );
  }, [location.pathname]);

  const navLinks = [
    {
      to: '/explorer',
      label: 'Explore Careers',
      icon: FiCompass
    },
    {
      to: '/roadmap',
      label: 'Roadmap',
      icon: FiMap
    },
    {
      to: '/projects',
      label: 'Projects',
      icon: FiLayers
    },
    {
      to: '/jobs',
      label: 'Jobs',
      icon: FiBriefcase
    },
    {
      to: '/dashboard',
      label: 'Dashboard',
      icon: FiLayout
    },
    {
      to: '/premium',
      label: 'Pricing',
      icon: FiCreditCard
    }
  ];

  return (
    <header
      className={`navbar-header ${scrolled ? 'navbar-scrolled' : ''
        }`}
    >
      <div className="container navbar-container">

        {/* LOGO */}

        <Link
          to="/"
          className="navbar-logo"
          aria-label="CareerPath AI Home"
        >
          <div className="logo-icon-wrapper">
            <FiZap className="logo-icon" />
            <div className="logo-icon-glow" />
          </div>

          <div className="logo-text-group">
            <span className="logo-title">
              CareerPath
              <span className="logo-ai-badge">
                AI
              </span>
            </span>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}

        {isLoggedIn && (
          <nav
            className="desktop-nav"
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => {
              const Icon = link.icon;

              const isActive =
                location.pathname === link.to;

              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`nav-link ${isActive
                      ? 'nav-link-active'
                      : ''
                    }`}
                >
                  <Icon className="nav-link-icon" />

                  <span>
                    {link.label}
                  </span>

                  {isActive && (
                    <div className="nav-active-pill" />
                  )}
                </Link>
              );
            })}
          </nav>
        )}

        {/* ACTIONS */}

        <div className="navbar-actions">

          {!isLoggedIn ? (
            <>
              <Link
                to="/login"
                className="btn btn-sm btn-secondary"
              >
                <FiLogIn />
                <span>Sign In</span>
              </Link>

              <Link
                to="/register"
                className="btn btn-sm btn-primary"
              >
                <FiUserPlus />
                <span>Get Started</span>
              </Link>
            </>
          ) : (
            <Link
              to="/assessment"
              className="btn btn-sm btn-primary nav-cta"
            >
              <FiFileText />
              <span>Analyze Resume</span>
            </Link>
          )}

          {/* MOBILE MENU */}

          <button
            className="mobile-toggle-btn"
            onClick={() =>
              setMobileMenuOpen(!mobileMenuOpen)
            }
            aria-label={
              mobileMenuOpen
                ? 'Close Navigation Menu'
                : 'Open Navigation Menu'
            }
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <FiX size={22} />
            ) : (
              <FiMenu size={22} />
            )}
          </button>

        </div>
      </div>

      {/* MOBILE DRAWER */}

      {mobileMenuOpen && (
        <div
          className="mobile-drawer-overlay"
          onClick={() =>
            setMobileMenuOpen(false)
          }
        >
          <div
            className="mobile-drawer"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <div className="mobile-drawer-header">

              <span className="mobile-drawer-title">
                Navigation
              </span>

              <button
                className="mobile-close-btn"
                onClick={() =>
                  setMobileMenuOpen(false)
                }
                aria-label="Close Menu"
              >
                <FiX size={20} />
              </button>

            </div>

            <div className="mobile-nav-list">

              <Link
                to="/"
                className={`mobile-nav-item ${location.pathname === '/'
                    ? 'active'
                    : ''
                  }`}
              >
                <FiZap />
                <span>Home</span>
              </Link>

              {/* LOGGED-IN FEATURES */}

              {isLoggedIn &&
                navLinks.map((link) => {
                  const Icon = link.icon;

                  const isActive =
                    location.pathname ===
                    link.to;

                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      className={`mobile-nav-item ${isActive
                          ? 'active'
                          : ''
                        }`}
                    >
                      <Icon />

                      <span>
                        {link.label}
                      </span>
                    </Link>
                  );
                })}

            </div>

            <div className="mobile-drawer-footer">

              {!isLoggedIn ? (
                <>
                  <Link
                    to="/login"
                    className="btn btn-secondary btn-block"
                  >
                    <FiLogIn />
                    <span>Sign In</span>
                  </Link>

                  <Link
                    to="/register"
                    className="btn btn-primary btn-block"
                  >
                    <FiUserPlus />
                    <span>Create Account</span>
                  </Link>
                </>
              ) : (
                <Link
                  to="/assessment"
                  className="btn btn-primary btn-block"
                >
                  <FiFileText />
                  <span>
                    Analyze My Resume
                  </span>
                </Link>
              )}

              <div className="mobile-drawer-tagline">
                Your Career. Your Skills. Your Roadmap.
              </div>

            </div>

          </div>
        </div>
      )}

    </header>
  );
}