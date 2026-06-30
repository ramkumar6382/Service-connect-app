import { useState, useEffect } from "react";
import { useIsMobile } from "../hooks/useIsMobile";
import { C } from "../constants/colors";
import { WORKERS } from "../data/workers";
import { CATEGORIES } from "../data/categories";
import StarRating from "../components/StarRating";
import Avatar from "../components/Avatar";
import Badge from "../components/Badge";
import Btn from "../components/Btn";
import Dropdown from "../components/Dropdown";

export default function WorkersPage({ selectedCategory, setPage, setBookingWorker }) {
  const [cat, setCat] = useState(selectedCategory || "All");
  const [rating, setRating] = useState("All");
  const [charge, setCharge] = useState("All");
  const [avail, setAvail] = useState("All");
  const [profile, setProfile] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (selectedCategory) setCat(selectedCategory);
  }, [selectedCategory]);

  const filtered = WORKERS.filter((w) => {
    if (cat !== "All" && w.profession !== cat) return false;
    if (rating !== "All" && w.rating < parseFloat(rating)) return false;
    if (charge !== "All") {
      const [mn, mx] = charge.split("-").map(Number);
      if (mx ? w.charge > mx : w.charge < mn) return false;
    }
    if (avail !== "All" && w.availability !== avail) return false;
    return true;
  });

  const clearFilters = () => {
    setCat("All");
    setRating("All");
    setCharge("All");
    setAvail("All");
  };

  /* Full profile view */
  if (profile) {
    const w = profile;
    return (
      <div style={{ maxWidth: 680, margin: "0 auto", padding: isMobile ? "12px 14px" : "32px 20px", width: "100%", boxSizing: "border-box" }}>
        <Btn variant="ghost" onClick={() => setProfile(null)} style={{ marginBottom: 16 }}>
          ← Back
        </Btn>
        <div style={{ background: "#fff", borderRadius: 20, overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}>
          <div
            style={{
              background: `linear-gradient(135deg,${w.color},${w.color}BB)`,
              padding: isMobile ? "20px 16px" : "36px 28px",
              display: "flex",
              gap: 16,
              alignItems: "flex-start",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                fontWeight: 800,
                color: "#fff",
                border: "3px solid rgba(255,255,255,0.4)",
                flexShrink: 0,
              }}
            >
              {w.photo}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ color: "#fff", fontSize: 22, fontWeight: 800 }}>{w.name}</div>
              <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 15 }}>{w.profession}</div>
              <div style={{ marginTop: 8, display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
                <StarRating rating={w.rating} size={16} />
                <span style={{ color: "#fff", fontSize: 13 }}>
                  {w.rating} ({w.reviews} reviews)
                </span>
                <Badge color="#fff" bg="rgba(255,255,255,0.2)">
                  {w.availability === "Available" ? "🟢 Available" : "🟡 Busy"}
                </Badge>
              </div>
            </div>
          </div>
          <div style={{ padding: isMobile ? "16px" : "28px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
              {[
                ["📍 Location", w.city],
                ["📏 Distance", `${w.distKm} km`],
                ["💼 Experience", `${w.experience} years`],
                ["💰 Charge", `₹${w.charge}/hr`],
                ["📞 Phone", w.phone],
                ["✉️ Email", w.email],
              ].map(([l, v]) => (
                <div key={l} style={{ background: C.bg, borderRadius: 10, padding: "10px 12px" }}>
                  <div style={{ fontSize: 11, color: C.muted }}>{l}</div>
                  <div style={{ fontWeight: 600, fontSize: 13, color: C.text, marginTop: 2, wordBreak: "break-all" }}>
                    {v}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <Btn fullWidth variant="primary" onClick={() => window.open(`tel:${w.phone}`)}>
                📞 Call Now
              </Btn>
              <Btn
                fullWidth
                variant="success"
                onClick={() => window.open(`https://wa.me/${w.phone.replace(/\D/g, "")}`)}
              >
                💬 WhatsApp
              </Btn>
              <Btn
                fullWidth
                variant="accent"
                style={{ gridColumn: "1/-1" }}
                onClick={() => {
                  setBookingWorker(w);
                  setPage("booking");
                }}
              >
                📅 Book Service
              </Btn>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: isMobile ? "12px 14px" : "28px 20px", width: "100%", boxSizing: "border-box" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
        <div>
          <h1 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: C.text, margin: 0 }}>
            {cat === "All" ? "All Providers" : cat + " Pros"}
          </h1>
          <p style={{ color: C.muted, fontSize: 13, marginTop: 3 }}>{filtered.length} workers near Karur</p>
        </div>
        {isMobile && (
          <Btn variant="ghost" onClick={() => setShowFilters((f) => !f)} style={{ padding: "10px 14px" }}>
            ⚙️ Filters {showFilters ? "▲" : "▼"}
          </Btn>
        )}
      </div>

      {/* Filters */}
      {(!isMobile || showFilters) && (
        <div
          style={{
            background: "#fff",
            borderRadius: 14,
            padding: "14px 16px",
            marginBottom: 16,
            border: `1px solid ${C.border}`,
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            animation: isMobile ? "slideUp 0.2s ease" : "none",
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          <div style={{ flex: "1 1 140px", minWidth: 0 }}>
            <Dropdown
              label="Category"
              value={cat}
              onChange={setCat}
              options={[{ value: "All", label: "All Categories" }, ...CATEGORIES.map((c) => ({ value: c.name, label: c.name }))]}
            />
          </div>
          <div style={{ flex: "1 1 120px", minWidth: 0 }}>
            <Dropdown
              label="Min Rating"
              value={rating}
              onChange={setRating}
              options={[
                { value: "All", label: "Any Rating" },
                { value: "4", label: "4★ & above" },
                { value: "4.5", label: "4.5★ & above" },
                { value: "4.8", label: "4.8★ & above" },
              ]}
            />
          </div>
          <div style={{ flex: "1 1 120px", minWidth: 0 }}>
            <Dropdown
              label="Charge"
              value={charge}
              onChange={setCharge}
              options={[
                { value: "All", label: "Any Charge" },
                { value: "0-300", label: "Under ₹300" },
                { value: "300-500", label: "₹300–500" },
                { value: "500-9999", label: "₹500+" },
              ]}
            />
          </div>
          <div style={{ flex: "1 1 120px", minWidth: 0 }}>
            <Dropdown
              label="Availability"
              value={avail}
              onChange={setAvail}
              options={[
                { value: "All", label: "All" },
                { value: "Available", label: "Available Now" },
                { value: "Busy", label: "Busy" },
              ]}
            />
          </div>
          <div style={{ display: "flex", alignItems: "flex-end" }}>
            <Btn variant="ghost" onClick={clearFilters} style={{ padding: "10px 14px" }}>
              ✕ Clear
            </Btn>
          </div>
        </div>
      )}

      {/* Worker cards */}
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill,minmax(310px,1fr))", gap: 14 }}>
        {filtered.map((w) => (
          <div
            key={w.id}
            style={{
              background: "#fff",
              borderRadius: 14,
              overflow: "hidden",
              border: `1px solid ${C.border}`,
              boxShadow: "0 1px 8px rgba(0,0,0,0.04)",
            }}
          >
            <div style={{ background: `linear-gradient(135deg,${w.color}16,${w.color}04)`, padding: "16px 16px 12px", display: "flex", gap: 12 }}>
              <Avatar initials={w.photo} color={w.color} size={52} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: C.text }}>{w.name}</div>
                    <div style={{ fontSize: 13, color: C.muted }}>{w.profession}</div>
                  </div>
                  <Badge
                    color={w.availability === "Available" ? C.success : C.warning}
                    bg={w.availability === "Available" ? "#dcfce7" : "#fef9c3"}
                  >
                    {w.availability === "Available" ? "🟢" : "🟡"}
                  </Badge>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 5 }}>
                  <StarRating rating={w.rating} size={12} />
                  <span style={{ fontSize: 11, color: C.muted }}>
                    {w.rating} ({w.reviews})
                  </span>
                </div>
              </div>
            </div>
            <div style={{ padding: "10px 16px 14px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6, marginBottom: 12 }}>
                {[
                  ["💼", `${w.experience}y`],
                  ["📍", `${w.distKm}km`],
                  ["💰", `₹${w.charge}`],
                ].map(([ic, v]) => (
                  <div key={v} style={{ background: C.bg, borderRadius: 8, padding: "6px 4px", textAlign: "center" }}>
                    <div style={{ fontSize: 13 }}>{ic}</div>
                    <div style={{ fontSize: 11, color: C.muted, fontWeight: 600 }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7 }}>
                <Btn fullWidth variant="primary" style={{ fontSize: 13, padding: "10px 8px" }} onClick={() => window.open(`tel:${w.phone}`)}>
                  📞 Call
                </Btn>
                <Btn
                  fullWidth
                  variant="success"
                  style={{ fontSize: 13, padding: "10px 8px" }}
                  onClick={() => window.open(`https://wa.me/${w.phone.replace(/\D/g, "")}`)}
                >
                  💬 Chat
                </Btn>
                <Btn
                  fullWidth
                  variant="accent"
                  style={{ fontSize: 13, padding: "10px 8px" }}
                  onClick={() => {
                    setBookingWorker(w);
                    setPage("booking");
                  }}
                >
                  📅 Book
                </Btn>
                <Btn fullWidth variant="ghost" style={{ fontSize: 13, padding: "10px 8px" }} onClick={() => setProfile(w)}>
                  👁 Profile
                </Btn>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div style={{ gridColumn: "1/-1", textAlign: "center", padding: 60, color: C.muted }}>
            <div style={{ fontSize: 48 }}>🔍</div>
            <div style={{ fontSize: 18, fontWeight: 700, marginTop: 12 }}>No workers found</div>
            <Btn variant="ghost" style={{ marginTop: 14 }} onClick={clearFilters}>
              Clear Filters
            </Btn>
          </div>
        )}
      </div>
    </div>
  );
}
