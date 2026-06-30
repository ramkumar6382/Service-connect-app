import { C } from "../constants/colors";

export default function Dropdown({ label, value, onChange, options }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      {label && (
        <label style={{ fontSize: 13, fontWeight: 600, color: C.text }}>
          {label}
        </label>
      )}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          border: `1.5px solid ${C.border}`,
          borderRadius: 12,
          padding: "12px 36px 12px 14px",
          fontSize: 15,
          color: C.text,
          background: "#fff",
          cursor: "pointer",
          width: "100%",
          maxWidth: "100%",
          minHeight: 44,
          WebkitAppearance: "none",
          appearance: "none",
          boxSizing: "border-box",
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath fill='%2364748B' d='M1 1l5 5 5-5'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 14px center",
        }}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
