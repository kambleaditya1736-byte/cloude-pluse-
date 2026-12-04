import { useState } from 'react';
import { 
  FiCheck, 
  FiZap, 
  FiShield, 
  FiHelpCircle, 
  FiX, 
  FiArrowRight,
  FiInfo,
  FiStar
} from 'react-icons/fi';
import './Premium.css';

export default function Premium() {
  const [isYearly, setIsYearly] = useState(true);
  const [checkoutModalPlan, setCheckoutModalPlan] = useState(null);

  const plans = [
    {
      id: 'free',
      name: 'Free Starter',
      badge: 'Community',
      priceMonthly: '$0',
      priceYearly: '$0',
      billingPeriod: 'Forever Free',
      description: 'Essential career exploration and basic profile analysis for learners and students.',
      features: [
        'Explore careers across all 11 domains',
        'Basic skill assessment & overview',
        'Standard career progression roadmaps',
        'Preview 10 demo job opportunities',
        'Public learning resource directory'
      ],
      ctaText: 'Get Started Free',
      isPopular: false
    },
    {
      id: 'pro',
      name: 'Pro Career Accelerator',
      badge: 'Most Popular',
      priceMonthly: '$19',
      priceYearly: '$15',
      billingPeriod: isYearly ? '$180 billed annually (Save 20%)' : 'billed monthly',
      description: 'Complete AI-powered career roadmap, precision skill gap intelligence, and live job matching.',
      features: [
        'Unlimited AI Resume parsing & ATS scoring',
        'Deep granular skill gap matrix with benchmarks',
        'Customized 5-phase career master roadmap',
        'Full Live Jobs & Geographic Location Radar',
        'Production capstone projects with architecture guides',
        'Curated YouTube, docs & course learning tracks',
        'Exportable PDF career action plan'
      ],
      ctaText: 'Upgrade to Pro',
      isPopular: true
    },
    {
      id: 'career-plus',
      name: 'Career+ Enterprise',
      badge: 'Executive',
      priceMonthly: '$49',
      priceYearly: '$39',
      billingPeriod: isYearly ? '$468 billed annually' : 'billed monthly',
      description: 'Advanced career intelligence, executive salary benchmarks, and 1-on-1 mentor guidance.',
      features: [
        'Everything included in Pro plan',
        'Executive compensation & equity benchmarks',
        'AI Resume keyword re-writer & optimizer',
        'Priority interview preparation drills',
        '1-on-1 career strategy session allocation',
        'Priority access to future AI career agents'
      ],
      ctaText: 'Get Career+',
      isPopular: false
    }
  ];

  const faqs = [
    {
      q: 'How does CareerPath AI analyze my resume?',
      a: 'Our AI engine extracts your core competencies, tech stacks, and demonstrated tenure, comparing them against verified job specifications across 11 professional domains.'
    },
    {
      q: 'Can I switch or cancel my plan anytime?',
      a: 'Yes, absolutely. You can upgrade, downgrade, or cancel your subscription at any time without long-term lock-in.'
    },
    {
      q: 'Are the jobs listed real or demo data?',
      a: 'This demonstration release features curated demo job listings designed for real-time API integration with LinkedIn, Indeed, and company ATS platforms.'
    },
    {
      q: 'Do you support non-technical career paths?',
      a: 'Yes! CareerPath AI supports Technology, AI & Data, Cloud, Cybersecurity, Design, Business, Marketing, Finance, Healthcare, Engineering, and Education.'
    }
  ];

  return (
    <div className="pricing-page">
      <div className="container">
        
        {/* HEADER */}
        <div className="pricing-header text-center">
          <div className="badge-pill mb-3">
            <span>✦ TRANSPARENT SAAS PLANS</span>
          </div>
          <h1 className="pricing-title">
            Invest in Your <span className="gradient-text">Career Trajectory.</span>
          </h1>
          <p className="pricing-subtitle">
            Choose the plan that fits your growth goals. Unlock unlimited AI resume parsing, precision skill gap matrices, and live job intelligence.
          </p>

          {/* BILLING TOGGLE */}
          <div className="billing-toggle-container">
            <span className={`toggle-label ${!isYearly ? 'active' : ''}`}>Monthly</span>
            <button
              className={`billing-switch-btn ${isYearly ? 'yearly' : ''}`}
              onClick={() => setIsYearly(!isYearly)}
              aria-label="Toggle annual or monthly billing"
            >
              <span className="switch-knob" />
            </button>
            <span className={`toggle-label ${isYearly ? 'active' : ''}`}>
              Yearly
              <span className="save-badge">Save 20%</span>
            </span>
          </div>
        </div>

        {/* PRICING CARDS GRID */}
        <div className="pricing-cards-grid">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`glass-card pricing-card ${plan.isPopular ? 'popular-card' : ''}`}
            >
              {plan.isPopular && (
                <div className="popular-badge-ribbon">
                  <FiStar size={12} />
                  <span>MOST POPULAR</span>
                </div>
              )}

              <div className="plan-header">
                <span className="plan-badge-tag">{plan.badge}</span>
                <h3 className="plan-name">{plan.name}</h3>
                <p className="plan-desc">{plan.description}</p>
              </div>

              <div className="plan-pricing-row">
                <span className="plan-price">{isYearly ? plan.priceYearly : plan.priceMonthly}</span>
                <div className="plan-period-group">
                  <span className="period-month">/ month</span>
                  <span className="period-sub">{plan.billingPeriod}</span>
                </div>
              </div>

              <button
                className={`btn ${plan.isPopular ? 'btn-primary' : 'btn-secondary'} btn-block btn-lg plan-cta-btn`}
                onClick={() => setCheckoutModalPlan(plan)}
              >
                <span>{plan.ctaText}</span>
                <FiArrowRight size={14} />
              </button>

              <div className="plan-features-list">
                <span className="features-list-title">What's included:</span>
                <ul>
                  {plan.features.map((feat, i) => (
                    <li key={i}>
                      <FiCheck className="feat-check-icon text-emerald" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ))}
        </div>

        {/* FAQ SECTION */}
        <div className="pricing-faq-section">
          <div className="section-header">
            <span className="section-tag">FREQUENTLY ASKED QUESTIONS</span>
            <h2>Got Questions? <span className="gradient-text">We've Got Answers.</span></h2>
          </div>

          <div className="faq-cards-grid">
            {faqs.map((faq, i) => (
              <div key={i} className="glass-card faq-card">
                <div className="faq-question-row">
                  <FiHelpCircle className="faq-icon text-cyan" />
                  <h4>{faq.q}</h4>
                </div>
                <p className="faq-answer">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* CHECKOUT COMING SOON MODAL */}
      {checkoutModalPlan && (
        <div className="modal-backdrop" onClick={() => setCheckoutModalPlan(null)}>
          <div className="glass-panel checkout-coming-soon-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="badge-pill mb-1">COMMERCIAL SAAS PROTOTYPE</span>
                <h2>{checkoutModalPlan.name} Upgrade</h2>
              </div>
              <button 
                className="modal-close-btn"
                onClick={() => setCheckoutModalPlan(null)}
                aria-label="Close modal"
              >
                <FiX size={20} />
              </button>
            </div>

            <div className="coming-soon-content">
              <div className="coming-soon-icon-box">
                <FiZap size={36} className="text-cyan" />
              </div>
              <h3>Payment Integration Coming Soon</h3>
              <p>
                CareerPath AI is currently operating in <strong>Interactive Demo Mode</strong> with all intelligence and roadmap features fully accessible for free during our public preview.
              </p>

              <div className="demo-features-included-box">
                <div className="included-item">
                  <FiCheck className="text-emerald" />
                  <span>Full access to all 11 career domains</span>
                </div>
                <div className="included-item">
                  <FiCheck className="text-emerald" />
                  <span>AI resume analysis & skill gap engine enabled</span>
                </div>
                <div className="included-item">
                  <FiCheck className="text-emerald" />
                  <span>5-phase roadmaps & capstone guides unlocked</span>
                </div>
              </div>

              <button
                className="btn btn-primary btn-block"
                onClick={() => setCheckoutModalPlan(null)}
              >
                <span>Continue Exploring Platform</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
