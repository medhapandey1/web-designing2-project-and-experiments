import { LeafBorder } from "./HeroArt";
import heroImage from "@/assets/hero-ayurveda.jpg";
import "./Hero.css";

export default function Hero({ onAskQuestion }: { onAskQuestion: () => void }) {
  return (
    <section className="hero" id="home">
      <img className="hero-photo" src={heroImage} alt="" width={1920} height={912} aria-hidden="true" />
      <div className="hero-scrim" aria-hidden="true" />

      <div className="hero-inner">
        <h1>
          Your AI Expert in Ayurveda
          <br />
          IP &amp; Regulations
        </h1>
        <p>
          Get trusted, source-cited answers on intellectual property and regulatory
          matters for Ayurveda worldwide.
        </p>
        <button className="btn-cta" onClick={onAskQuestion}>
          Ask Your Question
        </button>
      </div>

      {/* wavy leaf-vine transition into the cream section below */}
      <LeafBorder className="hero-border" />
    </section>
  );
}
