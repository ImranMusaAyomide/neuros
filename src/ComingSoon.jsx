// ComingSoon.jsx
import React from 'react';
import './ComingSoon.css';

const ComingSoon = () => {
  return (
    <div className="coming-soon-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="coming-soon-badge">Coming Soon</div>
        <h1 className="hero-title">New Features on the Horizon</h1>
        <p className="hero-subtitle">
          We're constantly innovating to bring you the best in AI infrastructure management.
        </p>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-grid">
          {/* Health Alarms Feature */}
          <div className="feature-card">
            <div className="feature-icon">
              <span className="icon-bell">🔔</span>
            </div>
            <h3 className="feature-title">Health Alarms</h3>
            <p className="feature-description">
              Automatically surface insights and concerns raised by Claude, eliminating the need for manual health monitoring.
            </p>
          </div>

          {/* Neuros Scheduler Feature */}
          <div className="feature-card feature-card-center">
            <div className="feature-icon">
              <span className="icon-calendar">📅</span>
            </div>
            <h3 className="feature-title">Neuros Scheduler</h3>
            <p className="feature-description">
              Effortlessly schedule AI workloads at scale with our intelligent task scheduling API, now boarding compute.
            </p>
          </div>

          {/* Federated Multi-Cloud Feature */}
          <div className="feature-card">
            <div className="feature-icon">
              <span className="icon-cloud">☁️</span>
            </div>
            <h3 className="feature-title">Federated Multi-Cloud</h3>
            <p className="feature-description">
              Deploy AI workloads across multiple cloud providers, delivering enhanced performance and reliability.
            </p>
          </div>
        </div>

      
      </section>

      {/* Investors Section */}
      <section className="investors-section">
        <h2 className="investors-title">Meet Our Friends</h2>
        <p className="investors-subtitle">
          NuAIMS is backed by 45+ world-class Silicon Valley investors, seasoned executives, and unicorn founders.
        </p>

        <div className="investors-grid">
          {/* Row 1 */}
          <div className="investor-card">
            <div className="investor-logo">fika<br/><span className="logo-subtitle">VENTURES</span></div>
          </div>
          <div className="investor-card">
            <div className="investor-logo">
              <span className="crown-icon">♔</span> SOMA CAPITAL
            </div>
          </div>
          <div className="investor-card">
            <div className="investor-logo">
              <span className="crown-icon">♔</span> SOMA CAPITAL
            </div>
          </div>

          {/* Row 2 */}
          <div className="investor-card">
            <div className="investor-logo">
              <span className="triangle-icon">▲</span> Alumni Ventures
            </div>
          </div>
          <div className="investor-card">
            <div className="investor-logo">
              UC Upfrontest Capital
            </div>
          </div>
          <div className="investor-card">
            <div className="investor-logo oyster-logo">
              oyster<br/>ventures
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ComingSoon;