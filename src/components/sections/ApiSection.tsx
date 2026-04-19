import { GradientButton } from "../GradientButton";

export function ApiSection() {
  return (
    <section className="section api-section">
      <div className="main-shell">
        <div className="api-banner" data-reveal>


          <h2>
            Build Faster with Our <span>Powerful API&apos;s</span>
          </h2>
          <p>Plug into secure, developer-friendly financial APIs and launch in days, not months.</p>
          <GradientButton href="#footer" label="Start Building" small />
        </div>
      </div>
    </section>
  );
}
