import { trustLogos } from "../../data/content";

export function PartnerStrip() {
  return (
    <section className="partner-strip" aria-label="Trusted partner logos">
      <div className="main-shell">
        <p className="partner-strip__eyebrow">
          POWERING TOOLS AND INTEGRATION FOR COMPANIES AROUND THE WORLD
        </p>
        <div className="partner-strip__row">
          {[1, 2, 3, 4, 5, 6, 7].map((num) => (
            <div className="partner-strip__logo" key={num}>
              <img 
                src={`/assets/images/partner_logos/Frame ${num}.png`} 
                alt={`Partner ${num}`} 
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
