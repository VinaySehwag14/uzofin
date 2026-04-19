type LogoProps = {
  compact?: boolean;
  className?: string;
};

export function Logo({ compact = false, className = "" }: LogoProps) {
  return (
    <a className={`brand ${compact ? "brand--compact" : ""} ${className}`.trim()} href="#top">
      <img 
        src="/assets/images/logo-icon.png" 
        alt="UzOFin" 
        className="brand__logo" 
      />
      {!compact && <span className="brand__tagline">Connect. Control. Comply</span>}
    </a>
  );
}
