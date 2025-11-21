import { useState } from 'react'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="app">
      <nav className="navbar">
        <div className="container navbar-content">
          <div className="logo">
            <span className="text-gradient">EnApp</span>
          </div>
          <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact" className="btn btn-primary nav-cta">Get Started</a>
          </div>
          <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            ☰
          </button>
        </div>
      </nav>

      <header className="hero">
        <div className="container hero-content">
          <h1 className="hero-title">
            Build the future with <br />
            <span className="text-gradient">Limitless Potential</span>
          </h1>
          <p className="hero-subtitle">
            Experience the next generation of web development. Fast, secure, and beautifully designed to scale with your ambition.
          </p>
          <div className="hero-actions">
            <a href="#" className="btn btn-primary">Start Building</a>
            <a href="#" className="btn btn-secondary">Learn More</a>
          </div>
        </div>
        <div className="hero-background">
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>
        </div>
      </header>

      <section id="features" className="features">
        <div className="container">
          <h2 className="section-title">Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3>Lightning Fast</h3>
              <p>Optimized for speed and performance, ensuring your users never have to wait. Our edge network delivers content in milliseconds.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3>Secure by Default</h3>
              <p>Enterprise-grade security built into every layer. We handle compliance, encryption, and identity management so you don't have to.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✨</div>
              <h3>Premium Design</h3>
              <p>Stunning aesthetics that captivate your audience. Our UI kit provides accessible, beautiful components out of the box.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔄</div>
              <h3>Seamless Sync</h3>
              <p>Real-time synchronization across all devices. Keep your data consistent and accessible wherever you go.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Deep Analytics</h3>
              <p>Gain actionable insights with our built-in analytics dashboard. Understand user behavior and grow your business.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🛠️</div>
              <h3>Developer First</h3>
              <p>Built by developers, for developers. Extensive documentation, robust APIs, and a CLI that makes you smile.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2 className="section-title" style={{ textAlign: 'left' }}>Our Mission</h2>
              <p>
                At <span className="text-gradient">EnApp</span>, we believe that technology should lift you up, not weigh you down.
                We started with a simple idea: to make high-performance web development accessible to everyone,
                from solo founders to enterprise teams.
              </p>
              <p>
                Our team consists of industry veterans who have built systems for millions of users.
                We're passionate about open source, clean code, and creating tools that spark joy.
                Join us on our journey to redefine what's possible on the web.
              </p>
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-number">10k+</span>
                  <span className="stat-label">Developers</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">99.9%</span>
                  <span className="stat-label">Uptime</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">500+</span>
                  <span className="stat-label">Components</span>
                </div>
              </div>
            </div>
            <div className="about-image">
              <div className="image-placeholder">
                <span>Team at work</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="pricing">
        <div className="container">
          <h2 className="section-title">Simple, Transparent Pricing</h2>
          <p className="section-subtitle">Choose the plan that fits your needs. No hidden fees.</p>

          <div className="pricing-grid">
            {/* Starter Plan */}
            <div className="pricing-card">
              <div className="pricing-header">
                <h3>Starter</h3>
                <div className="price">Free</div>
                <p>Perfect for hobby projects and prototypes.</p>
              </div>
              <ul className="pricing-features">
                <li>✅ 1 Project</li>
                <li>✅ Community Support</li>
                <li>✅ Basic Analytics</li>
                <li>✅ 5GB Bandwidth</li>
              </ul>
              <a href="#" className="btn btn-secondary full-width">Get Started</a>
            </div>

            {/* Pro Plan */}
            <div className="pricing-card popular">
              <div className="popular-badge">Most Popular</div>
              <div className="pricing-header">
                <h3>Pro</h3>
                <div className="price">$29<span>/mo</span></div>
                <p>For serious developers and growing businesses.</p>
              </div>
              <ul className="pricing-features">
                <li>✅ Unlimited Projects</li>
                <li>✅ Priority Support</li>
                <li>✅ Advanced Analytics</li>
                <li>✅ 100GB Bandwidth</li>
                <li>✅ Custom Domains</li>
              </ul>
              <a href="#" className="btn btn-primary full-width">Start Free Trial</a>
            </div>

            {/* Enterprise Plan */}
            <div className="pricing-card">
              <div className="pricing-header">
                <h3>Enterprise</h3>
                <div className="price">Custom</div>
                <p>Tailored solutions for large-scale organizations.</p>
              </div>
              <ul className="pricing-features">
                <li>✅ Everything in Pro</li>
                <li>✅ Dedicated Account Manager</li>
                <li>✅ SLA Guarantees</li>
                <li>✅ SSO & Audit Logs</li>
                <li>✅ On-premise Deployment</li>
              </ul>
              <a href="#" className="btn btn-secondary full-width">Contact Sales</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-brand">
            <span className="text-gradient">EnApp</span>
            <p>© 2025 All rights reserved.</p>
          </div>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Twitter</a>
            <a href="#">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
