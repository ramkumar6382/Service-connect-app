import { C } from "../constants/colors";

export default function Field({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  required,
  inputMode,
  autoComplete,
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      {label && (
        <label style={{ fontSize: 13, fontWeight: 600, color: C.text }}>
          {label}
          {required && <span style={{ color: C.danger }}> *</span>}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        inputMode={inputMode}
        autoComplete={autoComplete}
        style={{
          border: `1.5px solid ${C.border}`,
          borderRadius: 12,
          padding: "12px 14px",
          fontSize: 16,
          color: C.text,
          background: "#fff",
          outline: "none",
          transition: "border-color 0.2s",
          width: "100%",
          minHeight: 44,
          WebkitAppearance: "none",
        }}
        onFocus={(e) => (e.target.style.borderColor = C.primary)}
        onBlur={(e) => (e.target.style.borderColor = C.border)}
      />
    </div>
  );
}
