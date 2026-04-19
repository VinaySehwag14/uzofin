import { industryCards } from "../../data/content";

export function IndustrySection() {
  const cards = [...industryCards, ...industryCards];

  return (
    <section className="section industry-section" id="industry">
      <div className="industry-section__backdrop" />

      <div className="main-shell">
        <div className="section-heading section-heading--center" data-reveal>
          <span className="section-heading__eyebrow">24/7 support</span>
          <h2>
            Industry <span>Standard</span>
          </h2>
        </div>
      </div>

      <div className="industry-rail" data-reveal>
        <div className="industry-rail__track">
          {cards.map((card, index) => (
            <article className="industry-card" key={`${card.title}-${index}`}>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <a href="#footer">Know more</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
