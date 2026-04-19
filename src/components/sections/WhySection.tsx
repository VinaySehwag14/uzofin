import { whyFeatures } from "../../data/content";

function FeatureRow({
  items,
  reverse = false
}: {
  items: typeof whyFeatures;
  reverse?: boolean;
}) {
  const trackItems = [...items, ...items];

  return (
    <div className="feature-marquee">
      <div className={`feature-marquee__track ${reverse ? "is-reverse" : ""}`.trim()}>
        {trackItems.map((item, index) => (
          <article className="feature-card" key={`${item.title}-${index}`}>
            <div className="feature-card__top">
              <h3>{item.title}</h3>
              <span aria-hidden="true">↗</span>
            </div>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function WhySection() {
  return (
    <section className="section why-section">
      <div className="main-shell">
        <div className="section-heading section-heading--center" data-reveal>
          <h2>
            Why <span>UzoFin?</span>
          </h2>
          <p>
            Discover endless creativity with promptverse. Generate diverse content effortlessly
            using prompts, stay updated with real-time trends, automate tasks, and extract insights
            from any document or URL. All within a sleek, futuristic design.
          </p>
        </div>
      </div>

      <FeatureRow items={whyFeatures.slice(0, 4)} />
      <FeatureRow items={whyFeatures.slice(4)} reverse />
    </section>
  );
}
