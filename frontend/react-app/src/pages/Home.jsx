import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

// SVG Icons
const IconHeart = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);

const IconShield = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const IconClock = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const IconSearch = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const IconTrending = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  </svg>
);

const IconChart = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

const IconCheck = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* Navbar */}
      <nav className={`navbar ${scrolled ? 'nav-scrolled' : ''}`}>
        <div className="container nav-container">
          <div className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ cursor: 'pointer' }}>
            <IconHeart />
            FoodMatch
          </div>
          <ul className="nav-links">
            <li><button onClick={() => scrollTo('features')} className="nav-link">Features</button></li>
            <li><button onClick={() => scrollTo('about')} className="nav-link">About</button></li>
          </ul>
          <div className="nav-actions">
            <button className="btn btn-text" onClick={() => navigate('/login')}>Login</button>
            <button className="btn btn-primary" onClick={() => navigate('/signup')}>Sign Up</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-badge">✨ Revolutionizing Food Donation</div>
            <h1 className="hero-title">Turn Surplus Food Into <span className="text-gradient-primary">Hope</span></h1>
            <p className="hero-subtitle">
              FoodMatch connects donors and NGOs to ensure excess food reaches people who need it most before it expires.
            </p>
            <div style={{ marginTop: '16px' }}>
              <button className="btn btn-primary" onClick={() => navigate('/signup')}>Get Started</button>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-wrapper">
              <div className="hero-dashboard-mock">
                <div className="mock-header">
                  <div className="mock-dot red"></div>
                  <div className="mock-dot yellow"></div>
                  <div className="mock-dot green"></div>
                </div>
                <div className="mock-body">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div className="mock-card" style={{ height: '80px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                       <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: '#e2e8f0' }}></div>
                       <div>
                         <div style={{ width: '80px', height: '12px', borderRadius: '4px', background: '#cbd5e1', marginBottom: '8px' }}></div>
                         <div style={{ width: '50px', height: '8px', borderRadius: '4px', background: '#e2e8f0' }}></div>
                       </div>
                    </div>
                    <div className="mock-card" style={{ flex: 1, position: 'relative' }}>
                      <div style={{ position: 'absolute', bottom: '16px', left: '16px', right: '16px', height: '60%', background: 'linear-gradient(180deg, rgba(16,185,129,0.1) 0%, rgba(255,255,255,0) 100%)', borderRadius: '8px', borderTop: '2px solid var(--primary)'}}></div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div className="mock-card" style={{ height: '140px' }}>
                       <div style={{ width: '120px', height: '16px', borderRadius: '4px', background: '#cbd5e1', marginBottom: '16px' }}></div>
                       <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                         <IconCheck /> <div style={{ width: '80%', height: '12px', borderRadius: '4px', background: '#f1f5f9' }}></div>
                       </div>
                       <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                         <IconCheck /> <div style={{ width: '60%', height: '12px', borderRadius: '4px', background: '#f1f5f9' }}></div>
                       </div>
                    </div>
                    <div className="mock-card" style={{ flex: 1 }}>
                       <div style={{ width: '100px', height: '16px', borderRadius: '4px', background: '#cbd5e1', marginBottom: '16px' }}></div>
                       <div style={{ width: '100%', height: '8px', borderRadius: '4px', background: '#f1f5f9', marginBottom: '12px' }}></div>
                       <div style={{ width: '80%', height: '8px', borderRadius: '4px', background: '#f1f5f9', marginBottom: '12px' }}></div>
                       <div style={{ width: '90%', height: '8px', borderRadius: '4px', background: '#f1f5f9', marginBottom: '12px' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Powerful Features</h2>
            <p className="section-desc">Everything you need to manage food donations effectively and efficiently.</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon"><IconHeart /></div>
              <h3 className="feature-title">Food Donation Management</h3>
              <p className="feature-desc">Easily list surplus food with details, quantity, and preparation time to inform NGOs instantly.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><IconShield /></div>
              <h3 className="feature-title">NGO Claim System</h3>
              <p className="feature-desc">Verified NGOs can securely browse and claim available donations in their local area.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><IconClock /></div>
              <h3 className="feature-title">Expiry Tracking & Freshness</h3>
              <p className="feature-desc">Automated alerts and freshness monitoring ensure food is collected and consumed safely.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><IconSearch /></div>
              <h3 className="feature-title">Smart Search & Filtering</h3>
              <p className="feature-desc">Find specific food types, dietary requirements, or donations based on current location.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><IconTrending /></div>
              <h3 className="feature-title">Real-Time Status Tracking</h3>
              <p className="feature-desc">Track exactly when food is claimed, picked up, and successfully delivered to those in need.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><IconChart /></div>
              <h3 className="feature-title">Donation Analytics</h3>
              <p className="feature-desc">Access detailed reports on your impact, quantifying the meals provided and waste reduced.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container about-grid">
          <div className="about-visual">
            <div className="stat-card">
              <div className="stat-number">2.5B</div>
              <div className="stat-label">Tons of food wasted globally</div>
            </div>
            <div className="stat-card" style={{ transform: 'translateX(40px)' }}>
              <div className="stat-number" style={{ color: '#0F172A' }}>100%</div>
              <div className="stat-label">Commitment to reducing hunger</div>
            </div>
          </div>
          <div className="about-content">
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '0' }}>Why FoodMatch?</h2>
            <p className="section-desc">Our platform connects food donors and NGOs through a simple and transparent donation process, helping reduce food waste and support communities.</p>
            
            <div className="about-list">
              <div className="about-item">
                <div className="about-item-icon"><IconCheck /></div>
                <div>
                  <div className="about-item-title">Reduce food waste</div>
                  <div className="about-item-desc">Stop perfectly good food from going to landfills.</div>
                </div>
              </div>
              <div className="about-item">
                <div className="about-item-icon"><IconCheck /></div>
                <div>
                  <div className="about-item-title">Help local communities</div>
                  <div className="about-item-desc">Directly support local hunger relief efforts and shelters.</div>
                </div>
              </div>
              <div className="about-item">
                <div className="about-item-icon"><IconCheck /></div>
                <div>
                  <div className="about-item-title">Fast NGO coordination</div>
                  <div className="about-item-desc">Seamless communication tools for instant pickup arrangements.</div>
                </div>
              </div>
              <div className="about-item">
                <div className="about-item-icon"><IconCheck /></div>
                <div>
                  <div className="about-item-title">Track donation lifecycle</div>
                  <div className="about-item-desc">Visibility from the moment food is listed to final delivery.</div>
                </div>
              </div>
              <div className="about-item">
                <div className="about-item-icon"><IconCheck /></div>
                <div>
                  <div className="about-item-title">Transparent and efficient</div>
                  <div className="about-item-desc">A trustworthy digital trail for every single donation.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="logo">
                <IconHeart />
                FoodMatch
              </div>
              <p className="footer-desc">
                Bridging the gap between excess and access. We are committed to ending food waste and hunger through smart technology and community collaboration.
              </p>
            </div>
            <div className="footer-links-col">
              <h4>Platform</h4>
              <div className="footer-links">
                <button onClick={() => scrollTo('features')} className="footer-link" style={{ textAlign: 'left', padding: 0 }}>Features</button>
                <button onClick={() => scrollTo('about')} className="footer-link" style={{ textAlign: 'left', padding: 0 }}>About</button>
              </div>
            </div>
            <div className="footer-links-col">
              <h4>Account</h4>
              <div className="footer-links">
                <Link to="/login" className="footer-link">Login</Link>
                <Link to="/signup" className="footer-link">Sign Up</Link>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            &copy; {new Date().getFullYear()} FoodMatch. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}