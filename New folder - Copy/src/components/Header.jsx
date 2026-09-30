import { useState } from "react";
import Logo from "./Logo";
import "./Header.css";

const NAV_LINKS = [
  { label: "Home", href: "#home", active: true },
  { label: "Guidance", href: "#guidance" },
  { label: "Regulations", href: "#regulations" },
  { label: "About Us", href: "#about" },
];

export default function Header({ onUserId }: { onUserId: () => void }) {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="brand">
        <Logo size={40} />
        <span className="brand-name">
          IP-SAKTI <em>Sahayak</em>
        </span>
      </div>

      <button
        className="nav-toggle"
        aria-label="Toggle navigation"
        onClick={() => setNavOpen((v) => !v)}
      >
        &#9776;
      </button>

      <nav className={`nav ${navOpen ? "open" : ""}`}>
        {NAV_LINKS.map((link) => (
          <a key={link.label} href={link.href} className={link.active ? "active" : ""}>
            {link.label}
          </a>
        ))}
        <span className="lang-drop">
          Languages <span className="caret">&#9662;</span>
        </span>
      </nav>

      <div className="header-right">
        <div className="lang-pill">
          <span className="en">EN</span>
          <span className="inhi">IN | HI</span>
        </div>
        <button className="btn-user" onClick={onUserId}>
          Get Started
        </button>
      </div>
    </header>
  );
}
