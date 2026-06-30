import { useState } from "react";
import { useIsMobile } from "../hooks/useIsMobile";
import { C } from "../constants/colors";
import Logo from "./Logo";


export default function Navbar({ page, setPage, darkMode, setDarkMode }) {
  const [open, setOpen] = useState(false);
  const isMobile = useIsMobile();
  const navLinks = [
    { key: "home", label: "🏠 Home" },
    { key: "workers", label: "👷 Find Workers" },
    { key: "map", label: "📍 Nearby Map" },
    { key: "about", label: "💬 About" },
    { key: "requirements", label: "📋 Support" },
  ];
  const go = (k) => {
    setPage(k);
    setOpen(false);
  };
  return (
    <>
      <nav
        style={{
          background: C.primaryDark,
          position: "sticky",
          top: 0,
          zIndex: 200,
          boxShadow: "0 2px 16px rgba(0,0,0,0.18)",
          width: "100%",
          maxWidth: "100%",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 60,
            width: "100%",
            boxSizing: "border-box",
            overflow: "hidden",
          }}
        >
          {/* Logo */}
          <div
            onClick={() => go("home")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              cursor: "pointer",
              flexShrink: 1,
              minWidth: 0,
              overflow: "hidden",
            }}
          >
            <Logo size={28} />
            <div style={{ minWidth: 0, overflow: "hidden" }}>
              <div
                style={{
                  color: "#fff",
                  fontWeight: 800,
                  fontSize: 16,
                  lineHeight: 1,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                ServiceConnect
              </div>
              {!isMobile && (
                <div style={{ color: "#93C5FD", fontSize: 10, fontWeight: 500, whiteSpace: "nowrap" }}>
                  Local Skilled Workers
                </div>
              )}
            </div>
          </div>

          {/* Desktop links */}
          {!isMobile && (
            <div
              style={{
                display: "flex",
                gap: 1,
                alignItems: "center",
                flexShrink: 1,
                minWidth: 0,
                overflow: "hidden",
                flexWrap: "nowrap",
              }}
            >
              {navLinks.map((l) => (
                <button
                  key={l.key}
                  onClick={() => go(l.key)}
                  style={{
                    background: page === l.key ? "rgba(255,255,255,0.15)" : "transparent",
                    border: "none",
                    color: page === l.key ? "#fff" : "#93C5FD",
                    padding: "8px 10px",
                    borderRadius: 8,
                    cursor: "pointer",
                    fontSize: 13,
                    fontWeight: 600,
                    transition: "all 0.2s",
                    whiteSpace: "nowrap",
                    flexShrink: 1,
                  }}
                >
                  {l.label}
                </button>
              ))}
              <button
                onClick={() => setDarkMode(!darkMode)}
                style={{
                  background: "rgba(255,255,255,0.1)",
                  border: "none",
                  color: "#fff",
                  padding: "8px 10px",
                  borderRadius: 8,
                  cursor: "pointer",
                  fontSize: 18,
                  marginLeft: 4,
                  minHeight: 36,
                  minWidth: 36,
                  width: "auto",
                  flexShrink: 0,
                }}
                aria-label="Toggle dark mode"
              >
                {darkMode ? "☀️" : "🌙"}
              </button>
            </div>
          )}

          {/* Mobile controls */}
          {isMobile && (
            <div style={{ display: "flex", gap: 6, alignItems: "center", flexShrink: 0 }}>
              <button
                onClick={() => setDarkMode(!darkMode)}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#fff",
                  fontSize: 20,
                  cursor: "pointer",
                  padding: 4,
                  minHeight: 44,
                  minWidth: 44,
                  width: 44,
                }}
              >
                {darkMode ? "☀️" : "🌙"}
              </button>
              <button
                onClick={() => setOpen((o) => !o)}
                aria-label="Menu"
                style={{
                  background: "rgba(255,255,255,0.12)",
                  border: "none",
                  color: "#fff",
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 5,
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    display: "block",
                    width: 20,
                    height: 2,
                    background: "#fff",
                    borderRadius: 2,
                    transition: "all 0.2s",
                    transform: open ? "rotate(45deg) translate(5px,5px)" : "none",
                  }}
                />
                <span
                  style={{
                    display: "block",
                    width: 20,
                    height: 2,
                    background: "#fff",
                    borderRadius: 2,
                    transition: "all 0.2s",
                    opacity: open ? 0 : 1,
                  }}
                />
                <span
                  style={{
                    display: "block",
                    width: 20,
                    height: 2,
                    background: "#fff",
                    borderRadius: 2,
                    transition: "all 0.2s",
                    transform: open ? "rotate(-45deg) translate(5px,-5px)" : "none",
                  }}
                />
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Mobile drawer */}
      {isMobile && open && (
        <div style={{ position: "fixed", inset: 0, zIndex: 190 }}>
          <div
            style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.45)" }}
            onClick={() => setOpen(false)}
          />
          <div
            style={{
              position: "absolute",
              top: 60,
              left: 0,
              right: 0,
              width: "100%",
              maxWidth: "100vw",
              background: C.primaryDark,
              padding: "8px 0 24px",
              animation: "slideUp 0.2s ease",
              boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
              overflow: "hidden",
            }}
          >
            {navLinks.map((l) => (
              <button
                key={l.key}
                onClick={() => go(l.key)}
                style={{
                  display: "block",
                  width: "100%",
                  background: page === l.key ? "rgba(255,255,255,0.12)" : "transparent",
                  border: "none",
                  color: page === l.key ? "#fff" : "#93C5FD",
                  padding: "16px 24px",
                  cursor: "pointer",
                  fontSize: 16,
                  fontWeight: 600,
                  textAlign: "left",
                  borderBottom: `1px solid rgba(255,255,255,0.06)`,
                  boxSizing: "border-box",
                }}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
