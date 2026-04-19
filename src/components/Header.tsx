import { useEffect, useState } from "react";
import { navigation } from "../data/content";
import { GradientButton } from "./GradientButton";
import { Logo } from "./Logo";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const hasCaret = (label: string) => label === "Payments" || label === "Payouts";

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 960) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <header className="site-header">
        <div className="main-shell site-header__inner">
          <Logo compact />

          <nav aria-label="Primary" className="site-nav">
            {navigation.map((item, index) => (
              <a
                className={`site-nav__link ${index === 0 ? "is-active" : ""}`.trim()}
                href={item.href}
                key={item.label}
              >
                <span>{item.label}</span>
                {hasCaret(item.label) && <span className="site-nav__caret">⌄</span>}
              </a>
            ))}
          </nav>

          <div className="site-header__cta">
            <GradientButton href="#footer" label="Start Building" small />
          </div>

          <button
            aria-controls="mobile-menu"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            className={`menu-toggle ${menuOpen ? "is-open" : ""}`.trim()}
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <div
        className={`mobile-drawer ${menuOpen ? "is-open" : ""}`.trim()}
        id="mobile-menu"
      >
        <div className="mobile-drawer__panel">
          <Logo compact />
          <nav aria-label="Mobile" className="mobile-drawer__nav">
            {navigation.map((item) => (
              <a
                className="mobile-drawer__link"
                href={item.href}
                key={item.label}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <GradientButton href="#footer" label="Start Building" onClick={() => setMenuOpen(false)} />
        </div>
      </div>
    </>
  );
}
