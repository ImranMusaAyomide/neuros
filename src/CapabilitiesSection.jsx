// CapabilitiesSection.jsx
import React from 'react';
import DesignCard1 from './assets/card-design-one.svg'
import DesignCard2 from './assets/card-design-two.svg'
import DesignCard3 from './assets/card-design-three.svg'
import './CapabilitiesSection.css';

const CapabilitiesSection = () => {
  return (
    <section className="capabilities-section">
      <div className="capabilities-container">
        
        {/* Capability 1 - Multi-Cluster Views */}
        <div className="capability-row">
          <div className="capability-content">
            <div className="capability-badge">
              <span className="badge-icon">📊</span>
              <span className="badge-text">Cluster Management</span>
            </div>
            <h2 className="capability-title">Multi-Cluster Views</h2>
            <p className="capability-description">
              Unify GPU monitoring across all your clusters—AWS, 
              GCP, Azure, and on-prem—in one centralized dashboard 
              for complete visibility.
            </p>
          </div>
          <div className="capability-image">
            <img src={DesignCard1} alt="" />
          </div>
        </div>

        {/* Capability 2 - Audit Effortlessly */}
        <div className="capability-row capability-row-reverse">
          <div className="capability-content">
            <div className="capability-badge">
              <span className="badge-icon">🔍</span>
              <span className="badge-text">Cost Management</span>
            </div>
            <h2 className="capability-title">Audit Effortlessly</h2>
            <p className="capability-description">
              Quickly track team usage and allocate costs 
              accurately. See who's using what resources and 
              optimize team budgets.
            </p>
          </div>
          <div className="capability-image">
            <img src={DesignCard2} alt="" />
          </div>
        </div>

        {/* Capability 3 - GPU Hardware Visibility */}
        <div className="capability-row">
          <div className="capability-content">
            <div className="capability-badge">
              <span className="badge-icon">⚙️</span>
              <span className="badge-text">Hardware Visibility</span>
            </div>
            <h2 className="capability-title">GPU Hardware Visibility</h2>
            <p className="capability-description">
              Get deep into individual GPU stats. Monitor health, 
              utilization, diagnostics, and gauge optimization 
              opportunities.
            </p>
          </div>
          <div className="capability-image">
            <img src={DesignCard3} alt="" />
          </div>
        </div>

      </div>
    </section>
  );
};

export default CapabilitiesSection;