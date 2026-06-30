import { C } from "../constants/colors";

export default function Btn({
  children,
  onClick,
  variant = "primary",
  style = {},
  disabled,
  fullWidth,
}) {
  const base = {
    border: "none",
    cursor: disabled ? "not-allowed" : "pointer",
    fontWeight: 700,
    fontSize: 14,
    borderRadius: 12,
    padding: "12px 20px",
    transition: "all 0.18s",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    opacity: disabled ? 0.55 : 1,
    width: fullWidth ? "100%" : "auto",
    minHeight: 44,
    WebkitTapHighlightColor: "transparent",
    userSelect: "none",
    lineHeight: 1,
    boxSizing: "border-box",
    maxWidth: "100%",
    flexShrink: 1,
    ...style,
  };
  const V = {
    primary: { background: C.primary, color: "#fff" },
    accent: { background: C.accent, color: "#fff" },
    outline: {
      background: "transparent",
      color: C.primary,
      border: `1.5px solid ${C.primary}`,
    },
    ghost: { background: C.bg, color: C.text, border: `1px solid ${C.border}` },
    success: { background: C.success, color: "#fff" },
    danger: { background: C.danger, color: "#fff" },
  };
  return (
    <button style={{ ...base, ...V[variant] }} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
