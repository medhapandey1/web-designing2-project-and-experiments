import "./AssistCards.css";

const CARDS = [
  {
    title: "Patent Guidance",
    desc: "Understand IP protection for Ayurvedic inventions",
    cta: "Learn More",
    variant: "green",
  },
  {
    title: "Regulatory Compliance",
    desc: "Navigate national and international rules",
    cta: "Get Insights",
    variant: "gold",
  },
  {
    title: "Traditional Knowledge",
    desc: "Safeguard and manage Ayurvedic heritage",
    cta: "Find Out More",
    variant: "green",
  },
  {
    title: "Global Comparisons",
    desc: "Compare IP laws across countries",
    cta: "See Details",
    variant: "green",
  },
];

export default function AssistCards() {
  return (
    <section className="section" id="guidance">
      <h2 className="section-title">How Can We Assist You?</h2>
      <div className="assist-grid">
        {CARDS.map((card) => (
          <div className="assist-card" key={card.title}>
            <div className={`assist-head ${card.variant}`}>{card.title}</div>
            <div className="assist-body">
              <p>{card.desc}</p>
              <button className={`assist-btn ${card.variant === "gold" ? "gold" : ""}`}>
                {card.cta} &rsaquo;
              </button>
            </div>
            <svg className="card-plant" viewBox="0 0 60 60" aria-hidden="true">
              <ellipse cx="30" cy="52" rx="16" ry="5" fill="#c9761e" opacity="0.25" />
              <path d="M18 52 L22 32 L38 32 L42 52 Z" fill="#a5651e" opacity="0.85" />
              <path d="M30 32 C30 20 22 14 14 12 C16 22 22 30 30 32 Z" fill="#4c7a3e" />
              <path d="M30 32 C30 18 40 10 50 10 C48 22 40 30 30 32 Z" fill="#6fae57" />
            </svg>
          </div>
        ))}
      </div>
    </section>
  );
}

