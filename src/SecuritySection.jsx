// SecuritySection.jsx
import React from 'react';
import './SecuritySection.css';
import ISO from './assets/iso.svg';
import AICPA from './assets/aicpa.svg';
import Security from './assets/security.svg';

const SecuritySection = () => {
  return (
    <div className="security-section-container">
      {/* Security Commitment Section */}
      <section className="security-commitment">
        <div className="security-badge">
          <span className="shield-icon"><img src={Security} alt="" /></span>
          <span>Security & Compliance</span>
        </div>
        
        <h2 className="security-title">Committed to Security</h2>
        
        <p className="security-description">
          We've built our platform with security at its core. From end-to-end encryption 
          to regular third-party audits, we take every measure to ensure your data and 
          workloads are protected.
        </p>

        <div className="certifications">
          <div className="cert-badge soc2">
            <img src={ISO} alt="" />
          </div>
          
          <div className="cert-badge iso">
            <div className="cert-content">
                <img src={AICPA} alt="" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2 className="cta-title">Ready to optimize your GPU infrastructure?</h2>
        <p className="cta-subtitle">Get started today. No credit card required.</p>
        <button className="cta-button">Try for Free</button>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          {/* Brand Section */}
          <div className="footer-brand">
            <div className="brand-logo">
              <div className="logo-icon">⚡</div>
              <span className="brand-name">neuros</span>
            </div>
            <p className="brand-description">
              Scale your infrastructure with confidence. Neuros helps teams deploy 
              and manage AI workloads efficiently across any cloud provider with 
              intelligent orchestration and real-time monitoring.
            </p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="LinkedIn">
                <span className="icon-linkedin">in</span>
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <span className="icon-twitter">𝕏</span>
              </a>
              <a href="#" className="social-link" aria-label="GitHub">
                <span className="icon-github">⚙</span>
              </a>
              <a href="#" className="social-link" aria-label="YouTube">
                <span className="icon-youtube">▶</span>
              </a>
            </div>
          </div>

          {/* Footer Links */}
          <div className="footer-links">
            <div className="footer-column">
              <h4 className="footer-heading">About</h4>
              <ul className="footer-list">
                <li><a href="#">Company</a></li>
                <li><a href="#">Customers</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Careers</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="footer-heading">Product</h4>
              <ul className="footer-list">
                <li><a href="#">Features</a></li>
                <li><a href="#">Pricing</a></li>
                <li><a href="#">Security</a></li>
                <li><a href="#">Enterprise</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="footer-heading">Docs</h4>
              <ul className="footer-list">
                <li><a href="#">Documentation</a></li>
                <li><a href="#">API Reference</a></li>
                <li><a href="#">Guides</a></li>
                <li><a href="#">Support</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SecuritySection;