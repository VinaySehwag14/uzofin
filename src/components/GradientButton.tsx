type GradientButtonProps = {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
  small?: boolean;
  onClick?: () => void;
};

export function GradientButton({
  label,
  href,
  variant = "primary",
  small = false,
  onClick
}: GradientButtonProps) {
  return (
    <a
      className={`button button--${variant} ${small ? "button--small" : ""}`.trim()}
      href={href}
      onClick={onClick}
    >
      <span>{label}</span>
      <span aria-hidden="true" className="button__arrows">
        <span>→</span>
      </span>
    </a>
  );
}
