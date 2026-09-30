import React, { useState } from "react";
import {
  Home,
  Book,
  Globe,
  Leaf,
  Settings,
  Search,
  ChevronRight,
  Scale,
  BarChart3,
} from "lucide-react";
import "./App.css";

export default function IPSaktiApp() {
  const [activeNav, setActiveNav] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="sakti-container">
      {/* Sidebar */}
      <div className="sakti-sidebar">
        {/* Logo */}
        <div className="sakti-logo">
          <div className="sakti-logo-icon">⚖️</div>

          <div className="sakti-logo-text">
            <h1>IP-SAKTI</h1>
            <p>Ayurveda IP & Regulatory AI</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="sakti-nav">
          <NavItem
            icon={<Home size={20} />}
            label="Home"
            active={activeNav === "home"}
            onClick={() => setActiveNav("home")}
          />

          <NavItem
            icon={<Book size={20} />}
            label="IP Research"
            count={3}
            active={activeNav === "ip"}
            onClick={() => setActiveNav("ip")}
          />

          <NavItem
            icon={<Globe size={20} />}
            label="Regulatory"
            active={activeNav === "regulatory"}
            onClick={() => setActiveNav("regulatory")}
          />

          <NavItem
            icon={<Leaf size={20} />}
            label="Traditional Knowledge"
            active={activeNav === "tk"}
            onClick={() => setActiveNav("tk")}
          />

          <NavItem
            icon={<BarChart3 size={20} />}
            label="Resources"
            active={activeNav === "resources"}
            onClick={() => setActiveNav("resources")}
          />
        </nav>

        {/* Settings */}
        <div className="sakti-nav-settings">
          <NavItem
            icon={<Settings size={20} />}
            label="Settings"
            active={activeNav === "settings"}
            onClick={() => setActiveNav("settings")}
          />
        </div>

        {/* Storage */}
        <div className="sakti-storage">
          <div className="storage-label">Knowledge Base</div>

          <div className="storage-bar">
            <div className="storage-used"></div>
          </div>

          <div className="storage-text">2.4 GB of 10 GB used</div>
        </div>

        {/* User Profile */}
        <div className="sakti-user">
          <div className="user-avatar">SIH</div>

          <div className="user-info">
            <div className="user-name">SIH Team</div>
            <div className="user-role">Hackathon 26045</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="sakti-main">
        {/* Header */}
        <div className="sakti-header">
          <h2>Home</h2>

          <div className="header-actions">
            <div className="search-bar">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search your workspace..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <button className="btn-new">
              <span>+</span> New Research
            </button>
          </div>
        </div>

        {/* Hero Section */}
        <div className="sakti-hero">
          {/* Central Visualization */}
          <div className="hero-visual">
            <div className="visual-circle">
              <svg viewBox="0 0 200 200" className="mandala">
                <circle
                  cx="100"
                  cy="100"
                  r="95"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.3"
                />

                <circle
                  cx="100"
                  cy="100"
                  r="80"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.3"
                />

                <circle
                  cx="100"
                  cy="100"
                  r="65"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.3"
                />

                <circle
                  cx="100"
                  cy="100"
                  r="50"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.3"
                />

                <circle
                  cx="100"
                  cy="100"
                  r="35"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.3"
                />

                <circle
                  cx="100"
                  cy="100"
                  r="8"
                  fill="currentColor"
                />

                <text
                  x="100"
                  y="105"
                  textAnchor="middle"
                  fontSize="24"
                  fill="currentColor"
                  opacity="0.8"
                >
                  ⚖️
                </text>
              </svg>

              {/* Floating Elements */}
              <div className="float-element element-1">📚</div>
              <div className="float-element element-2">🏛️</div>
              <div className="float-element element-3">🌿</div>
              <div className="float-element element-4">🔍</div>
            </div>
          </div>

          {/* Hero Content */}
          <div className="hero-content">
            <h1>IP intelligence for Ayurveda innovators</h1>

            <p>
              Patent research. Regulatory pathways. Traditional knowledge
              protection. Cross-border guidance. All in one AI copilot.
            </p>

            <div className="hero-buttons">
              <button className="btn-primary">
                <Scale size={18} />
                Start IP Research
              </button>

              <button className="btn-secondary">
                Learn More <ChevronRight size={18} />
              </button>
            </div>

            <div className="hero-stats">
              <StatCard label="Databases Connected" value="5+" />
              <StatCard label="Markets Covered" value="10+" />
              <StatCard label="Sources Indexed" value="1000+" />
            </div>
          </div>
        </div>

        {/* Problem Statement Section */}
        <div className="sakti-section">
          <h3>The Challenge</h3>

          <p className="section-subtitle">
            Ayurveda entrepreneurs face fragmented information systems
          </p>

          <div className="challenge-grid">
            <ChallengeCard
              icon="📚"
              title="Patent Databases"
              description="IP India, WIPO, PATENTSCOPE - separate systems"
            />

            <ChallengeCard
              icon="📋"
              title="Regulatory Rules"
              description="AYUSH, CDSCO, country-specific requirements"
            />

            <ChallengeCard
              icon="🌿"
              title="Traditional Knowledge"
              description="TKDL, authorized sources, formulations"
            />

            <ChallengeCard
              icon="🌍"
              title="Global Markets"
              description="Different rules for India, EU, US, Japan"
            />
          </div>
        </div>

        {/* Solution Section */}
        <div className="sakti-section">
          <h3>The Solution</h3>

          <p className="section-subtitle">
            Unified intelligence layer connecting all IP and regulatory
            sources
          </p>

          <div className="solution-flow">
            <FlowStep
              step={1}
              title="Query"
              description="Ask your question"
            />

            <FlowStep
              step={2}
              title="Classify"
              description="Detect research type"
            />

            <FlowStep
              step={3}
              title="Retrieve"
              description="Hybrid search"
            />

            <FlowStep
              step={4}
              title="Generate"
              description="Grounded answer"
            />

            <FlowStep
              step={5}
              title="Roadmap"
              description="Action checklist"
            />
          </div>
        </div>

        {/* Features Section */}
        <div className="sakti-section">
          <h3>Six Core Features</h3>

          <div className="features-grid">
            <FeatureCard
              icon="🔍"
              title="Intent Detection"
              desc="Patent, trademark, regulatory, or TK"
            />

            <FeatureCard
              icon="📌"
              title="Source Citations"
              desc="Every answer shows official sources"
            />

            <FeatureCard
              icon="🌍"
              title="Country Comparison"
              desc="India + Germany or any market"
            />

            <FeatureCard
              icon="🗺️"
              title="Action Roadmap"
              desc="Research becomes a checklist"
            />

            <FeatureCard
              icon="🌐"
              title="Multilingual"
              desc="English + Hindi support"
            />

            <FeatureCard
              icon="🛡️"
              title="Responsible AI"
              desc="Research support, not legal advice"
            />
          </div>
        </div>

        {/* CTA Section */}
        <div className="sakti-cta">
          <h2>Ready to navigate Ayurveda IP?</h2>

          <p>One query. Multiple databases. Unified intelligence.</p>

          <button className="btn-primary btn-large">
            <span>✨</span> Explore IP-SAKTI Sahayak
          </button>
        </div>
      </div>
    </div>
  );
}

// Navigation Item
function NavItem({ icon, label, count, active, onClick }) {
  return (
    <div
      className={`nav-item ${active ? "active" : ""}`}
      onClick={onClick}
    >
      <div className="nav-icon">{icon}</div>

      <span className="nav-label">{label}</span>

      {count && <span className="nav-count">{count}</span>}
    </div>
  );
}

// Statistics Card
function StatCard({ label, value }) {
  return (
    <div className="stat-card">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

// Challenge Card
function ChallengeCard({ icon, title, description }) {
  return (
    <div className="challenge-card">
      <div className="card-icon">{icon}</div>

      <h4>{title}</h4>

      <p>{description}</p>
    </div>
  );
}

// Flow Step
function FlowStep({ step, title, description }) {
  return (
    <div className="flow-step">
      <div className="step-number">{step}</div>

      <h4>{title}</h4>

      <p>{description}</p>
    </div>
  );
}

// Feature Card
function FeatureCard({ icon, title, desc }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">{icon}</div>

      <h4>{title}</h4>

      <p>{desc}</p>
    </div>
  );
}
