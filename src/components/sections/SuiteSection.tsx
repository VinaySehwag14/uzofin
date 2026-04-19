import { figmaAssets, metrics, suiteCards } from "../../data/content";
import { MetricValue } from "../MetricValue";

export function SuiteSection() {
  return (
    <section className="section suite-section" id="suite">
      <img
        src="/assets/images/coins.png"
        alt=""
        className="suite-section__bg"
        aria-hidden="true"
      />
      <div className="suite-section__glow suite-section__glow--left" />

      <div className="suite-shell suite-layout">
        <div className="suite-layout__visual" data-reveal>
          <p className="suite-layout__kicker">Your business pays are now faster and secure</p>

          <div className="suite-orb">
            <img alt="" className="suite-orb__image" src="/assets/suite-orb.png" />
          </div>


        </div>

        <div className="suite-layout__content">
          <div className="metric-stack">
            {metrics.map((metric) => (
              <article className={`metric metric--${metric.tone}`} key={metric.label}>
                <div className="metric__value">
                  <MetricValue
                    decimals={metric.decimals}
                    suffix={metric.suffix}
                    value={metric.value}
                  />
                </div>
                <p className="metric__label">{metric.label}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="suite-card-grid">
          <div className="suite-layout__intro">
            <h2>Our Intelligent Financial Suite</h2>
            <p>Tools That Accelerate Every Step Of Your Financial Workflow.</p>
          </div>
          
          <div className="suite-card-grid__cards">
            {suiteCards.map((card) => (
              <article className="suite-card" data-reveal key={card.title}>
                <span
                  aria-hidden="true"
                  className="suite-card__accent"
                  style={{ backgroundColor: card.accent }}
                />
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <div className="suite-card__metric">
                  <strong>{card.stat}</strong>
                  <span>{card.statLabel}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
