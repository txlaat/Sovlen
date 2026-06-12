'use client';

import { useState, useEffect } from 'react';
import HeroFuturistic from '@/components/ui/hero-futuristic';
import { Check, CheckCircle2, ChevronRight, MessageSquare, Code, Layout, Cpu } from 'lucide-react';

export default function Home() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [isAnnual, setIsAnnual] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 4);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main>
      {/* ── HEADER ── */}
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-inner">
          <a href="#" className="nav-logo">
            <svg className="nav-logo-icon" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--color-mercury-blue)" />
                  <stop offset="100%" stopColor="var(--color-ghost-blue)" />
                </linearGradient>
              </defs>
              <path d="M16 3L3 10L16 17L29 10L16 3Z" fill="url(#logo-grad)"/>
              <path d="M3 21L16 28L29 21" stroke="url(#logo-grad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M3 15L16 22L29 15" stroke="url(#logo-grad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="nav-logo-text">Sovlen</span>
          </a>
          <ul className="nav-links">
            <li><a href="#features" className="nav-link">Features</a></li>
            <li><a href="#how-it-works" className="nav-link">How it works</a></li>
            <li><a href="#pricing" className="nav-link">Pricing</a></li>
          </ul>
          <div className="nav-cta-group">
            <a href="#" className="nav-link">Log in</a>
            <button className="btn-header-pill">Get Started</button>
          </div>
          <button className="mobile-menu-btn" aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* ── HERO (3D) ── */}
      <HeroFuturistic />

      {/* ── LOGO BAR ── */}
      <section className="logo-bar-section">
        <div className="container">
          <p className="logo-bar-label">Trusted by innovative teams at</p>
          <div className="logo-bar-track-wrap">
            <div className="logo-bar-track">
              <span className="logo-mark">ACME CORP</span>
              <span className="logo-mark">GLOBEX</span>
              <span className="logo-mark">SOYLENT</span>
              <span className="logo-mark">INITECH</span>
              <span className="logo-mark">UMBRELLA</span>
              <span className="logo-mark">MASSIVE DYNAMIC</span>
              {/* Duplicate for infinite scroll */}
              <span className="logo-mark">ACME CORP</span>
              <span className="logo-mark">GLOBEX</span>
              <span className="logo-mark">SOYLENT</span>
              <span className="logo-mark">INITECH</span>
              <span className="logo-mark">UMBRELLA</span>
              <span className="logo-mark">MASSIVE DYNAMIC</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="section features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-eyebrow">The Command Center</h2>
            <h3 className="section-heading">Everything in one place.</h3>
            <p className="section-subtext">Stop switching context. Sovlen unifies your team's knowledge, communication, and workflows.</p>
          </div>

          <div className="features-layout">
            <div className="feature-list">
              {[
                { title: 'Universal Search', desc: 'Find anything across all your tools instantly.' },
                { title: 'Real-time Sync', desc: 'Changes reflect instantly across all connected clients.' },
                { title: 'AI Assistant', desc: 'Let AI summarize threads, draft replies, and find insights.' },
                { title: 'Custom Workflows', desc: 'Automate repetitive tasks with a drag-and-drop builder.' },
              ].map((feat, i) => (
                <div
                  key={i}
                  className={`feature-item ${activeFeature === i ? 'active' : ''}`}
                  onClick={() => setActiveFeature(i)}
                >
                  <div className="feature-item-inner">
                    <span className="feature-number">0{i + 1}</span>
                    <div>
                      <h4 className="feature-title">{feat.title}</h4>
                      <p className="feature-desc">{feat.desc}</p>
                    </div>
                  </div>
                  {activeFeature === i && (
                    <div className="feature-progress">
                      <div className="feature-progress-bar" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="feature-visual-wrap">
              <div className="feature-visual">
                {/* Panel 1 */}
                <div className={`feature-panel ${activeFeature === 0 ? 'active' : ''}`}>
                  <div className="panel-mockup">
                    <div className="mockup-topbar">
                      <div className="dot dot-red" />
                      <div className="dot dot-yellow" />
                      <div className="dot dot-green" />
                      <span className="mockup-title">Universal Search</span>
                    </div>
                    <div className="mockup-body" style={{ alignItems: 'center', justifyContent: 'center', padding: 24 }}>
                      <div style={{ background: 'rgba(23,23,33,0.8)', width: '100%', borderRadius: 8, border: '1px solid rgba(82,102,235,0.4)', padding: 12, display: 'flex', gap: 12, alignItems: 'center' }}>
                        <span style={{ color: 'var(--color-mercury-blue)' }}>/</span>
                        <span style={{ color: 'var(--color-starlight)', fontSize: 14 }}>Search files, messages, or tasks...</span>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Panel 2 */}
                <div className={`feature-panel ${activeFeature === 1 ? 'active' : ''}`}>
                  <div className="panel-mockup">
                    <div className="mockup-topbar">
                      <div className="dot dot-red" />
                      <div className="dot dot-yellow" />
                      <div className="dot dot-green" />
                      <span className="mockup-title">Sync</span>
                    </div>
                    <div className="mockup-body collab-body">
                      <div className="collab-text">
                        <div className="text-line t-heading" />
                        <div className="text-line" />
                        <div className="text-line" />
                        <div className="text-line short" />
                      </div>
                      <div className="collab-cursor" style={{ top: '60px', left: '120px' }}>
                        <svg width="12" height="16" viewBox="0 0 12 16" fill="none"><path d="M0 0L12 6.5L4.5 9L2.5 16L0 0Z" fill="var(--color-mercury-blue)" /></svg>
                        <span className="cursor-tag">Sarah</span>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Panel 3 */}
                <div className={`feature-panel ${activeFeature === 2 ? 'active' : ''}`}>
                  <div className="panel-mockup">
                    <div className="mockup-topbar">
                      <div className="dot dot-red" />
                      <div className="dot dot-yellow" />
                      <div className="dot dot-green" />
                      <span className="mockup-title">AI Assistant</span>
                    </div>
                    <div className="mockup-body ai-body">
                      <div className="ai-message user-msg">
                        <span>Summarize last week's product updates.</span>
                      </div>
                      <div className="ai-message">
                        <div className="ai-avatar">AI</div>
                        <div className="ai-bubble">
                          <span>Here are the key points:<br />- Launched new dashboard<br />- Fixed 12 high-priority bugs</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Panel 4 */}
                <div className={`feature-panel ${activeFeature === 3 ? 'active' : ''}`}>
                  <div className="panel-mockup">
                    <div className="mockup-topbar">
                      <div className="dot dot-red" />
                      <div className="dot dot-yellow" />
                      <div className="dot dot-green" />
                      <span className="mockup-title">Workflows</span>
                    </div>
                    <div className="mockup-body" style={{ padding: 24, gap: 16, flexDirection: 'column' }}>
                      <div style={{ padding: 12, border: '1px solid rgba(82,102,235,0.4)', borderRadius: 6, background: 'rgba(82,102,235,0.1)' }}>
                        <span style={{ fontSize: 12, color: 'var(--color-starlight)' }}>When a new issue is created</span>
                      </div>
                      <div style={{ width: 2, height: 16, background: 'var(--color-mercury-blue)', marginLeft: 24 }} />
                      <div style={{ padding: 12, border: '1px solid rgba(112,112,125,0.2)', borderRadius: 6, background: 'rgba(23,23,33,0.6)' }}>
                        <span style={{ fontSize: 12, color: 'var(--color-starlight)' }}>Send message to #engineering</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="section how-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-eyebrow">Process</h2>
            <h3 className="section-heading">How it works.</h3>
          </div>
          <div className="steps-wrap">
            <div className="steps-line" />
            <div className="steps-list">
              <div className="step-item reveal">
                <div className="step-num">1</div>
                <div>
                  <h4 className="step-title">Connect your tools</h4>
                  <p className="step-text">Integrate with Slack, Jira, GitHub, and 100+ other tools in one click.</p>
                </div>
              </div>
              <div className="step-item reveal" style={{ '--delay': '200ms' } as React.CSSProperties}>
                <div className="step-num">2</div>
                <div>
                  <h4 className="step-title">Sync your team</h4>
                  <p className="step-text">Invite your team members and organize them into specialized workspaces.</p>
                </div>
              </div>
              <div className="step-item reveal" style={{ '--delay': '400ms' } as React.CSSProperties}>
                <div className="step-num">3</div>
                <div>
                  <h4 className="step-title">Take command</h4>
                  <p className="step-text">Manage everything from a unified interface with AI assistance built-in.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="section pricing-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-eyebrow">Pricing</h2>
            <h3 className="section-heading">Simple, transparent pricing.</h3>
          </div>

          <div className="pricing-toggle">
            <button className={`toggle-btn ${!isAnnual ? 'active' : ''}`} onClick={() => setIsAnnual(false)}>Monthly</button>
            <button className={`toggle-btn ${isAnnual ? 'active' : ''}`} onClick={() => setIsAnnual(true)}>
              Annual <span className="toggle-badge">Save 20%</span>
            </button>
          </div>

          <div className="pricing-cards">
            {/* Starter */}
            <div className="pricing-card reveal">
              <div className="pricing-tier">Starter</div>
              <div className="pricing-price">
                <span className="price-amount">{isAnnual ? '$0' : '$0'}</span>
                <span className="price-period">/mo</span>
              </div>
              <div className="pricing-features">
                <div className="pf-item"><CheckCircle2 className="text-mercury-blue" size={16} /> Up to 5 users</div>
                <div className="pf-item"><CheckCircle2 className="text-mercury-blue" size={16} /> 3 integrations</div>
                <div className="pf-item pf-dim"><CheckCircle2 size={16} /> Standard support</div>
              </div>
              <button className="btn-ghost-pill w-full mt-6">Get Started</button>
            </div>

            {/* Pro */}
            <div className="pricing-card featured-pricing reveal" style={{ '--delay': '150ms' } as React.CSSProperties}>
              <div className="pricing-badge-popular">Most Popular</div>
              <div className="pricing-tier" style={{ color: 'var(--color-starlight)' }}>Pro</div>
              <div className="pricing-price">
                <span className="price-amount">{isAnnual ? '$19' : '$24'}</span>
                <span className="price-period">/user/mo</span>
              </div>
              <div className="pricing-features">
                <div className="pf-item"><CheckCircle2 className="text-mercury-blue" size={16} /> Unlimited users</div>
                <div className="pf-item"><CheckCircle2 className="text-mercury-blue" size={16} /> All integrations</div>
                <div className="pf-item"><CheckCircle2 className="text-mercury-blue" size={16} /> Advanced AI</div>
                <div className="pf-item"><CheckCircle2 className="text-mercury-blue" size={16} /> Priority support</div>
              </div>
              <button className="btn-primary w-full mt-6">Start 14-day trial</button>
            </div>

            {/* Enterprise */}
            <div className="pricing-card reveal" style={{ '--delay': '300ms' } as React.CSSProperties}>
              <div className="pricing-tier">Enterprise</div>
              <div className="pricing-price">
                <span className="price-amount enterprise-price">Custom</span>
              </div>
              <div className="pricing-features">
                <div className="pf-item"><CheckCircle2 className="text-mercury-blue" size={16} /> Dedicated servers</div>
                <div className="pf-item"><CheckCircle2 className="text-mercury-blue" size={16} /> Custom integrations</div>
                <div className="pf-item"><CheckCircle2 className="text-mercury-blue" size={16} /> SLA 99.99%</div>
                <div className="pf-item"><CheckCircle2 className="text-mercury-blue" size={16} /> 24/7 phone support</div>
              </div>
              <button className="btn-ghost-pill w-full mt-6">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="final-cta-section">
        <div className="container">
          <div className="final-cta-inner">
            <div className="cta-glow-ring">
              <div className="glow-ring ring-1" />
              <div className="glow-ring ring-2" />
              <div className="glow-ring ring-3" />
            </div>
            <h2 className="final-cta-heading">Ready to take command?</h2>
            <p className="final-cta-sub">Join 12,000+ teams already using Sovlen to work better.</p>
            <div className="final-cta-buttons">
              <button className="btn-primary btn-xl">Get Started Free</button>
              <button className="btn-ghost-pill">Book a Demo</button>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="nav-logo">
                <svg className="nav-logo-icon" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 3L3 10L16 17L29 10L16 3Z" fill="url(#logo-grad)"/>
                  <path d="M3 21L16 28L29 21" stroke="url(#logo-grad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M3 15L16 22L29 15" stroke="url(#logo-grad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="nav-logo-text">Sovlen</span>
              </div>
              <p className="footer-tagline">The operating layer for modern distributed teams.</p>
            </div>
            <div className="footer-links-grid">
              <div className="footer-col">
                <h5 className="footer-col-heading">Product</h5>
                <a href="#" className="footer-link">Features</a>
                <a href="#" className="footer-link">Integrations</a>
                <a href="#" className="footer-link">Pricing</a>
                <a href="#" className="footer-link">Changelog</a>
              </div>
              <div className="footer-col">
                <h5 className="footer-col-heading">Company</h5>
                <a href="#" className="footer-link">About Us</a>
                <a href="#" className="footer-link">Careers</a>
                <a href="#" className="footer-link">Blog</a>
                <a href="#" className="footer-link">Contact</a>
              </div>
              <div className="footer-col">
                <h5 className="footer-col-heading">Legal</h5>
                <a href="#" className="footer-link">Privacy Policy</a>
                <a href="#" className="footer-link">Terms of Service</a>
                <a href="#" className="footer-link">Cookie Policy</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span className="footer-copy">© 2026 Sovlen Inc. All rights reserved.</span>
            <div className="footer-social">
              <a href="#" className="social-link">Twitter</a>
              <a href="#" className="social-link">GitHub</a>
              <a href="#" className="social-link">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
