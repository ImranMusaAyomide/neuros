// HeroSection.jsx
import React from 'react';
import './HeroSection.css';
import HeroAsset from './assets/hero-asseet.svg'

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              GPU Monitoring for<br />
              Multi-Cloud <span className="highlight">AI Infra</span>
            </h1>
            <p className="hero-description">
              The first purpose - built GPU monitoring platform—<br />
              track cost, team usage, and AI workloads in real-<br />
              time.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary">
                Try For Free
              </button>
              <button className="btn btn-secondary">
                Try For Free
              </button>
            </div>
          </div>
        </div>

        <div className="hero-image">
            <img src={HeroAsset} alt="" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;