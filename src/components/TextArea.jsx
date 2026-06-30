import { C } from "../constants/colors";

export default function TextArea({ label, value, onChange, placeholder, rows = 4 }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      {label && (
        <label style={{ fontSize: 13, fontWeight: 600, color: C.text }}>
          {label}
        </label>
      )}
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        style={{
          border: `1.5px solid ${C.border}`,
          borderRadius: 12,
          padding: "12px 14px",
          fontSize: 15,
          color: C.text,
          background: "#fff",
          resize: "vertical",
          fontFamily: "inherit",
          width: "100%",
          maxWidth: "100%",
          minHeight: (44 * rows) / 2,
          boxSizing: "border-box",
        }}
        onFocus={(e) => (e.target.style.borderColor = C.primary)}
        onBlur={(e) => (e.target.style.borderColor = C.border)}
      />
    </div>
  );
}
