import "./Button.scss";

export default function Button({
  children,
  onClick,
  variant = "primary", // primary | secondary | success | danger | ghost
  size = "md", // sm | md | lg
  disabled = false,
  fullWidth = false,
  type = "button",
}) {
  const className = `
    btn 
    btn--${variant} 
    btn--${size} 
    ${fullWidth ? "btn--full" : ""}
  `;

  return (
    <button
      type={type}
      className={className}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
