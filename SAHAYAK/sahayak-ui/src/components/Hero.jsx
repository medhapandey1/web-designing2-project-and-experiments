import "./Hero.css";

export default function Hero({ onAskQuestion }) {
  return (
    <section className="hero" id="home">
      {/* decorative brass diya (oil lamp) illustrations */}
      <svg className="diya diya-left" viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <linearGradient id="brass1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f4cf85" />
            <stop offset="100%" stopColor="#a5701c" />
          </linearGradient>
          <radialGradient id="flame1" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#fff6d8" />
            <stop offset="60%" stopColor="#f4b942" />
            <stop offset="100%" stopColor="#c9761e" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="100" cy="150" rx="70" ry="14" fill="url(#brass1)" />
        <path d="M50 150 Q60 110 100 108 Q140 110 150 150 Z" fill="url(#brass1)" />
        <ellipse cx="100" cy="108" rx="26" ry="8" fill="#e2a13d" />
        <path d="M96 108 Q98 88 100 76" stroke="#8a5a16" strokeWidth="3" fill="none" />
        <ellipse cx="100" cy="66" rx="20" ry="26" fill="url(#flame1)" />
        <path d="M100 92 C90 76 94 58 100 46 C106 58 110 76 100 92 Z" fill="#f6b93b" />
      </svg>

      <svg className="diya diya-right" viewBox="0 0 260 220" aria-hidden="true">
        <defs>
          <linearGradient id="brass2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f4cf85" />
            <stop offset="100%" stopColor="#a5701c" />
          </linearGradient>
          <radialGradient id="flame2" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#fff6d8" />
            <stop offset="60%" stopColor="#f4b942" />
            <stop offset="100%" stopColor="#c9761e" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="130" cy="190" rx="60" ry="12" fill="url(#brass2)" />
        <path d="M85 190 Q75 140 100 120 Q130 100 160 120 Q185 140 175 190 Z" fill="url(#brass2)" />
        <ellipse cx="130" cy="118" rx="34" ry="10" fill="#e2a13d" />
        <path d="M110 118 Q130 90 130 60" stroke="#8a5a16" strokeWidth="3" fill="none" />
        <ellipse cx="130" cy="50" rx="22" ry="30" fill="url(#flame2)" />
        <path d="M130 78 C118 60 124 40 130 26 C136 40 142 60 130 78 Z" fill="#f6b93b" />
        <ellipse cx="55" cy="185" rx="30" ry="8" fill="url(#brass2)" />
        <path d="M35 185 Q38 165 55 162 Q72 165 75 185 Z" fill="url(#brass2)" />
        <path d="M55 162 Q56 148 55 138" stroke="#8a5a16" strokeWidth="2" fill="none" />
        <ellipse cx="55" cy="132" rx="12" ry="16" fill="url(#flame2)" />
      </svg>

      <div className="hero-inner">
        <h1>
          Your AI Expert in <span className="accent">Ayurveda</span> IP &amp; Regulations
        </h1>
        <p>
          Get trusted, source-cited answers on intellectual property and regulatory
          matters for Ayurveda worldwide.
        </p>
        <button className="btn-cta" onClick={onAskQuestion}>
          Ask Your Question
        </button>
      </div>
    </section>
  );
}
