import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

const DEMO_EMAIL = "manager@company.com";
const DEMO_PASSWORD = "inventory123";

const LoginPage: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    // Frontend-only demo check (credentials NOT shown in UI)
    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      setTimeout(() => {
        navigate("/dashboard");
      }, 500);
    } else {
      setError("Invalid email or password");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="login-root">
      <div className="login-shell">
        {/* LEFT PANEL */}
        <section className="login-panel login-panel-left">
          <header className="login-brand">
            <div className="login-logo-circle">BI</div>
            <div className="login-brand-text">
              <span className="login-brand-title">Business Inventory OS</span>
              <span className="login-brand-subtitle">
                Inventory and sales dashboard demo.
              </span>
            </div>
          </header>

          <div className="login-main-copy">
            <h1 className="login-hero-heading">
              Review inventory and sales from one dashboard.
            </h1>
            <p className="login-hero-subtext">
              Review product stock, dashboard summaries and sales metrics. Connect an API service to display live data.
            </p>
          </div>

          <div className="login-stats-row">
            <div className="login-stat-card">
              <div className="login-stat-label">Pages</div>
              <div className="login-stat-value">04</div>
              <div className="login-stat-foot">Dashboard, products, sales, customers</div>
            </div>
            <div className="login-stat-card">
              <div className="login-stat-label">API</div>
              <div className="login-stat-value">REST</div>
              <div className="login-stat-foot">Axios integration</div>
            </div>
            <div className="login-stat-card">
              <div className="login-stat-label">Fallback</div>
              <div className="login-stat-value">Sample</div>
              <div className="login-stat-foot">Used when API is offline</div>
            </div>
          </div>

          <div className="login-bullets">
            <div className="login-bullet">
              <span className="login-bullet-dot" />
              <span>Demo login checked in the browser</span>
            </div>
            <div className="login-bullet">
              <span className="login-bullet-dot" />
              <span>Sample data is used when the API is unavailable</span>
            </div>
          </div>
        </section>

        {/* RIGHT PANEL */}
        <section className="login-panel login-panel-right">
          <div className="login-card">
            <p className="login-pill">WELCOME BACK</p>
            <h2 className="login-card-heading">
              Sign in to Business Inventory
            </h2>
            <p className="login-card-subtext">
              Use the demo sign-in to open the dashboard. This does not authenticate against a server.
            </p>

            <form className="login-form" onSubmit={handleSubmit}>
              <label className="login-field-label" htmlFor="email">
                Work email
              </label>
              <div className="login-input-wrapper">
                <span className="login-input-icon" aria-hidden="true">
                  📧
                </span>
                <input
                  id="email"
                  type="email"
                  className="login-input"
                  placeholder="you@company.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <label className="login-field-label" htmlFor="password">
                Password
              </label>
              <div className="login-input-wrapper">
                <span className="login-input-icon" aria-hidden="true">
                  🔒
                </span>
                <input
                  id="password"
                  type="password"
                  className="login-input"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {error && <p className="login-error">{error}</p>}

              <button
                type="submit"
                className="login-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Signing in…" : "Sign in"}
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
};

export default LoginPage;
