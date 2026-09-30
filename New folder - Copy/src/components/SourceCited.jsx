import "./SourceCited.css";

const SOURCES = [
  {
    flag: "🇮🇳",
    title: 'India: "Ashwagandha Extract Patentability"',
    body: "Ashwagandha extracts can be patented under certain conditions.",
    linkLabel: "Indian Patent Office",
    source: "www.ipindia.gov.in",
  },
  {
    flag: "🇺🇸",
    title: 'USA: "Ayurvedic Product Compliance"',
    body: "In the USA, Ayurvedic products must meet FDA regulations.",
    linkLabel: "FDA Guidelines",
    source: "www.fda.gov",
  },
];

export default function SourceCited() {
  return (
    <section className="section" id="regulations">
      <h2 className="section-title">Source-Cited Answers</h2>
      <div className="source-grid">
        {SOURCES.map((s) => (
          <div className="source-card" key={s.title}>
            <div className="flagline">
              <span className="flag">{s.flag}</span>
              <span>{s.title}</span>
            </div>
            <p>
              {s.body}{" "}
              <span className="link">For details, see: [{s.linkLabel}]</span>
            </p>
            <p className="src">Source: {s.source}</p>
          </div>
        ))}
      </div>
      <div className="view-more">
        <button className="btn-outline-gold">View More &rsaquo;</button>
      </div>
    </section>
  );
}
