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
          </div>
        ))}
      </div>
    </section>
  );
}
