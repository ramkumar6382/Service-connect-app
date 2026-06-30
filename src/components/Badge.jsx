import { C } from "../constants/colors";

export default function Badge({ children, color, bg }) {
  return (
    <span
      style={{
        background: bg || color + "18",
        color: color || C.primary,
        fontSize: 11,
        fontWeight: 700,
        padding: "3px 9px",
        borderRadius: 20,
        letterSpacing: "0.02em",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}
