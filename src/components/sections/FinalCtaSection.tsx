import { figmaAssets } from "../../data/content";
import { GradientButton } from "../GradientButton";

export function FinalCtaSection() {
  return (
    <section className="section final-cta">
      <div className="main-shell">
        <div className="final-cta__panel" data-reveal>
          <img alt="" className="final-cta__pill final-cta__pill--left" src={figmaAssets.pillTeal} />
          <img
            alt=""
            className="final-cta__pill final-cta__pill--right"
            src={figmaAssets.pillPurple}
          />

          <h2>
            The future of your <br /> industry <span className="final-cta__highlight">starts here</span>
          </h2>

          <div className="final-cta__actions">
            <GradientButton href="#footer" label="Book a Demo" />
            <GradientButton href="#footer" label="Build AI" variant="secondary" />
          </div>
        </div>
      </div>
    </section>
  );
}
