// Pricing.jsx
import React from 'react';
import './Pricing.css';

const Pricing = () => {
  return (
    <section className="pricing-section">
      <div className="pricing-container">
        <h2 className="pricing-title">Pricing</h2>
        <p className="pricing-subtitle">
          Neurox is free for monitoring up to 64 GPUs, which we believe should fit many use<br />
          cases, including personal, academic and light commercial use.
        </p>

        <div className="pricing-cards">
          {/* Free Plan */}
          <div className="pricing-card">
            <div className="card-header">
              <h3 className="plan-name">Free</h3>
              <div className="plan-price">
                <span className="price-amount">$0</span>
              </div>
              <p className="plan-requirement">No credit card required</p>
              <button className="plan-button plan-button-secondary">Get Started</button>
              <p className="plan-limit">Up to <strong>12</strong> users</p>
            </div>

            <div className="card-features">
              {/* Core Features */}
              <div className="feature-category">
                <h4 className="category-title">Core</h4>
                <ul className="feature-list">
                  <li className="feature-item">
                    <span>Users</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>GPUs</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>Real-time GPU updates</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>GPU (workload) tracking</span>
                    <span className="check-icon">✓</span>
                  </li>
                  <li className="feature-item">
                    <span>GPU (workload) usage</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>Multi-cluster visibility</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>GPU (workload) monitoring</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>Multi-cloud monitoring</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>Multi-cluster visibility</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                </ul>
              </div>

              {/* Deployment */}
              <div className="feature-category">
                <h4 className="category-title">Deployment</h4>
                <ul className="feature-list">
                  <li className="feature-item">
                    <span>Self-hosted Deployment</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>SSO</span>
                  </li>
                  <li className="feature-item">
                    <span>Guarantee Uptime</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>Custom Domain</span>
                  </li>
                </ul>
              </div>

              {/* Reporting & FinOps */}
              <div className="feature-category">
                <h4 className="category-title">Reporting & FinOps</h4>
                <ul className="feature-list">
                  <li className="feature-item">
                    <span>Per-User Repository</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>Track Cost by Org</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>Flexible Alerts</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>Show by project & report</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>Raw data exports</span>
                  </li>
                  <li className="feature-item">
                    <span>Fungo Integration-exports</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                </ul>
              </div>

              {/* Scheduling */}
              <div className="feature-category">
                <h4 className="category-title">Scheduling</h4>
                <ul className="feature-list">
                  <li className="feature-item">
                    <span>Start workloads</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>View start-local</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>Request Management</span>
                  </li>
                  <li className="feature-item">
                    <span>Region Management</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>Work's Schedule</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Pro Plan */}
          <div className="pricing-card">
            <div className="card-header">
              <h3 className="plan-name">Pro</h3>
              <div className="plan-price">
                <span className="price-amount">$3</span>
              </div>
              <p className="plan-requirement">No credit card required</p>
              <button className="plan-button plan-button-primary">Get Started</button>
              <p className="plan-limit">Up to <strong>12</strong> users</p>
            </div>

            <div className="card-features">
              {/* Core Features */}
              <div className="feature-category">
                <h4 className="category-title">Core</h4>
                <ul className="feature-list">
                  <li className="feature-item">
                    <span>Users</span>
                  </li>
                  <li className="feature-item">
                    <span>GPUs</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>Real-time GPU updates</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>GPU (workload) tracking</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>GPU (workload) usage</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>Multi-cluster visibility</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>GPU (workload) monitoring</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>Multi-cloud monitoring</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>Multi-cluster visibility</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                </ul>
              </div>

              {/* Deployment */}
              <div className="feature-category">
                <h4 className="category-title">Deployment</h4>
                <ul className="feature-list">
                  <li className="feature-item">
                    <span>Self-hosted Deployment</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>SSO</span>
                  </li>
                  <li className="feature-item">
                    <span>Guarantee Uptime</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>Custom Domain</span>
                  </li>
                </ul>
              </div>

              {/* Reporting & FinOps */}
              <div className="feature-category">
                <h4 className="category-title">Reporting & FinOps</h4>
                <ul className="feature-list">
                  <li className="feature-item">
                    <span>Per-User Repository</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>Track Cost by Org</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>Flexible Alerts</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>Show by project & report</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>Raw data exports</span>
                  </li>
                  <li className="feature-item">
                    <span>Fungo Integration-exports</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                </ul>
              </div>

              {/* Scheduling */}
              <div className="feature-category">
                <h4 className="category-title">Scheduling</h4>
                <ul className="feature-list">
                  <li className="feature-item">
                    <span>Start workloads</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>View start-local</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>Request Management</span>
                  </li>
                  <li className="feature-item">
                    <span>Region Management</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                  <li className="feature-item">
                    <span>Work's Schedule</span>
                    <span className="info-icon">ℹ️</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;