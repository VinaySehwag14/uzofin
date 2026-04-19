import { figmaAssets } from "../../data/content";
import { GradientButton } from "../GradientButton";

export function HeroSection() {
  return (
    <section className="hero" id="top">
      <div className="hero__frame" aria-hidden="true">
        <div className="hero__edge hero__edge--left" />
        <div className="hero__edge hero__edge--right" />
        <div className="hero__panel hero__panel--left" />
        <div className="hero__panel hero__panel--center" />
        <div className="hero__panel hero__panel--right" />
        <div className="hero__art hero__art--left">
          <div className="hero__art-box hero__art-box--left">
            <img alt="" className="hero__art-image" src={figmaAssets.heroArc} />
          </div>
        </div>
        <div className="hero__art hero__art--right">
          <div className="hero__art-box hero__art-box--right">
            <img alt="" className="hero__art-image" src={figmaAssets.heroArc} />
          </div>
        </div>
        <div className="hero__center-column" />
        <div className="hero__ambient hero__ambient--left" />
        <div className="hero__ambient hero__ambient--right" />
        <div className="hero__shadow" />
      </div>

      <div className="main-shell hero__content">
        <div className="hero__copy-wrap">
          <h1 className="hero__title">
            <span className="hero__line">
              AI-powered{" "}
              <span className="hero__title-gradient">Banking &amp; Payment Solutions</span>
            </span>
            <span className="hero__line">built for Modern Businesses</span>
          </h1>

          <p className="hero__copy">
            UzOfin brings intelligent automation, real-time payments, and seamless financial
            operations together so you can scale without friction.
          </p>

          <div className="hero__actions">
            <GradientButton href="#suite" label="Start Building" />
            <GradientButton href="#industry" label="Read Docs" variant="secondary" />
          </div>
        </div>
      </div>
    </section>
  );
}
