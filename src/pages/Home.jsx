import React from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiLogIn,
  FiUserPlus,
  FiTarget,
  FiTrendingUp,
  FiZap,
} from "react-icons/fi";

import "./Home.css";

export default function Home() {
  return (
    <div className="home-page">

      <div className="home-background-glow home-glow-one" />
      <div className="home-background-glow home-glow-two" />

      <main className="auth-home-container">

        {/* LOGO */}

        <div className="auth-home-logo">
          <div className="auth-home-logo-icon">
            <FiZap />
          </div>

          <span>
            CareerPath
            <strong>AI</strong>
          </span>
        </div>

        {/* HERO */}

        <section className="auth-home-hero">

          <div className="auth-home-badge">
            <FiZap />
            <span>AI-Powered Career Intelligence</span>
          </div>

          <h1>
            Your Career.
            <br />
            <span>Your Skills. Your Roadmap.</span>
          </h1>

          <p>
            Build a career path designed around your skills,
            goals, experience, and future opportunities.
          </p>

          {/* AUTH BUTTONS */}

          <div className="auth-home-actions">

            <Link
              to="/login"
              className="auth-home-btn auth-home-login"
            >
              <FiLogIn />
              <span>Sign In</span>
              <FiArrowRight />
            </Link>

            <Link
              to="/register"
              className="auth-home-btn auth-home-register"
            >
              <FiUserPlus />
              <span>Create Account</span>
              <FiArrowRight />
            </Link>

          </div>

          <div className="auth-home-note">
            Create your account to unlock your personalized
            career intelligence platform.
          </div>

        </section>

        {/* FEATURE PREVIEW */}

        <section className="auth-home-preview">

          <div className="preview-card">

            <div className="preview-card-icon">
              <FiTarget />
            </div>

            <div>
              <h3>Career Intelligence</h3>
              <p>
                Discover careers that match your goals.
              </p>
            </div>

          </div>

          <div className="preview-card">

            <div className="preview-card-icon">
              <FiTrendingUp />
            </div>

            <div>
              <h3>Skill Gap Analysis</h3>
              <p>
                Understand what skills you need next.
              </p>
            </div>

          </div>

          <div className="preview-card">

            <div className="preview-card-icon">
              <FiZap />
            </div>

            <div>
              <h3>Personalized Roadmap</h3>
              <p>
                Follow a roadmap built for your career.
              </p>
            </div>

          </div>

        </section>

        {/* FOOTER TEXT */}

        <div className="auth-home-footer">
          <span>AI Career Intelligence</span>
          <span>•</span>
          <span>Multi-Domain Careers</span>
          <span>•</span>
          <span>Personalized Growth</span>
        </div>

      </main>

    </div>
  );
}