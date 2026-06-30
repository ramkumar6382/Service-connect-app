import { useState } from "react";
import { useIsMobile } from "../hooks/useIsMobile";
import { C } from "../constants/colors";
import { CATEGORIES } from "../data/categories";
import { TESTIMONIALS } from "../data/testimonials";
import Badge from "../components/Badge";
import Btn from "../components/Btn";
import StarRating from "../components/StarRating";
import Avatar from "../components/Avatar";
import Logo from "../components/Logo";

export default function HomePage({ setPage, setSelectedCategory }) {
  const [search, setSearch] = useState("");
  const [hoveredCat, setHoveredCat] = useState(null);
  const isMobile = useIsMobile();

  const handleSearch = () => setPage("workers");
  const handleCat = (cat) => {
    setSelectedCategory(cat.name);
    setPage("workers");
  };

  return (
    <div style={{ width: "100%", maxWidth: "100%", overflowX: "hidden" }}>
      {/* Hero */}
      <div
        style={{
          background: `linear-gradient(135deg, ${C.primaryDark} 0%, ${C.primary} 55%, ${C.primaryLight} 100%)`,
          padding: isMobile ? "48px 16px 56px" : "80px 20px 100px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        {/* Decorative circle */}
        <div
          style={{
            position: "absolute",
            top: -40,
            right: -40,
            width: 200,
            height: 200,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.04)",
            pointerEvents: "none",
          }}
        />
        <div style={{ position: "relative", maxWidth: 680, width: "100%", margin: "0 auto", boxSizing: "border-box" }}>
          <Badge color={C.accent} bg={C.accent + "22"}>
            ⚡ 500+ Verified Professionals
          </Badge>
          <h1
            style={{
              color: "#fff",
              fontSize: isMobile ? "clamp(22px,6vw,32px)" : "clamp(32px,4vw,52px)",
              fontWeight: 900,
              margin: "16px 0 10px",
              lineHeight: 1.2,
              wordBreak: "break-word",
            }}
          >
            Find Skilled Workers
            <br />
            <span style={{ color: "#93C5FD" }}>Near You, Instantly</span>
          </h1>
          <p
            style={{
              color: "#CBD5E1",
              fontSize: isMobile ? 14 : 17,
              marginBottom: 28,
              lineHeight: 1.6,
              padding: "0 4px",
            }}
          >
            Book trusted local professionals for any home service.
          </p>
          {/* Search bar */}
          <div
            style={{
              display: "flex",
              gap: 8,
              maxWidth: "min(540px,100%)",
              width: "100%",
              margin: "0 auto",
              background: "#fff",
              borderRadius: 14,
              padding: 6,
              boxShadow: "0 8px 40px rgba(0,0,0,0.22)",
              boxSizing: "border-box",
            }}
          >
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder={isMobile ? "Search services..." : "Search for any service (plumber, AC repair...)"}
              style={{
                flex: 1,
                border: "none",
                outline: "none",
                fontSize: 15,
                padding: "8px 10px",
                borderRadius: 9,
                minWidth: 0,
                minHeight: 40,
                width: "100%",
                boxSizing: "border-box",
              }}
            />
            <Btn
              onClick={handleSearch}
              variant="accent"
              style={{ borderRadius: 10, padding: "10px 14px", fontSize: 14, flexShrink: 0, width: "auto" }}
            >
              🔍
            </Btn>
          </div>
          {/* Stats */}
          <div
            style={{
              display: "flex",
              gap: isMobile ? 14 : 28,
              justifyContent: "center",
              marginTop: 28,
              flexWrap: "wrap",
            }}
          >
            {[
              ["500+", "Workers"],
              ["4.8★", "Rating"],
              ["10K+", "Bookings"],
            ].map(([n, l]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div style={{ color: "#fff", fontWeight: 800, fontSize: isMobile ? 17 : 22 }}>{n}</div>
                <div style={{ color: "#93C5FD", fontSize: 12 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: isMobile ? "0 12px" : "0 20px", width: "100%", boxSizing: "border-box" }}>
        {/* Categories */}
        <section style={{ padding: isMobile ? "36px 0 24px" : "56px 0 36px" }}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <h2 style={{ fontSize: isMobile ? 22 : 30, fontWeight: 800, color: C.text, margin: 0 }}>
              Browse by Service
            </h2>
            <p style={{ color: C.muted, fontSize: 14, marginTop: 6 }}>
              Choose from our range of professional services
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "repeat(2,1fr)" : "repeat(auto-fill,minmax(160px,1fr))",
              gap: isMobile ? 10 : 14,
            }}
          >
            {CATEGORIES.map((cat) => (
              <div
                key={cat.name}
                onClick={() => handleCat(cat)}
                onMouseEnter={() => setHoveredCat(cat.name)}
                onMouseLeave={() => setHoveredCat(null)}
                role="button"
                aria-label={cat.name}
                style={{
                  background: hoveredCat === cat.name ? cat.bg : "#fff",
                  border: `2px solid ${hoveredCat === cat.name ? cat.color : C.border}`,
                  borderRadius: 14,
                  padding: isMobile ? "16px 10px" : "20px 14px",
                  cursor: "pointer",
                  textAlign: "center",
                  transition: "all 0.22s",
                  transform: hoveredCat === cat.name ? "translateY(-3px)" : "none",
                  boxShadow: hoveredCat === cat.name ? `0 6px 20px ${cat.color}22` : "0 1px 6px rgba(0,0,0,0.04)",
                  WebkitTapHighlightColor: "transparent",
                }}
              >
                <div style={{ fontSize: isMobile ? 28 : 34, marginBottom: 6 }}>{cat.icon}</div>
                <div style={{ fontWeight: 700, color: C.text, fontSize: isMobile ? 13 : 14 }}>{cat.name}</div>
                {!isMobile && <div style={{ fontSize: 11, color: C.muted, marginTop: 3 }}>{cat.desc}</div>}
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section style={{ padding: isMobile ? "24px 0 40px" : "40px 0 60px" }}>
          <h2
            style={{
              fontSize: isMobile ? 22 : 28,
              fontWeight: 800,
              color: C.text,
              textAlign: "center",
              marginBottom: 20,
            }}
          >
            What Customers Say
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit,minmax(260px,1fr))", gap: 14 }}>
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                style={{
                  background: "#fff",
                  borderRadius: 14,
                  padding: 20,
                  border: `1px solid ${C.border}`,
                  position: "relative",
                }}
              >
                <div style={{ fontSize: 40, color: t.color + "28", position: "absolute", top: 10, right: 16, lineHeight: 1 }}>
                  "
                </div>
                <StarRating rating={t.rating} size={15} />
                <p style={{ color: C.text, lineHeight: 1.7, marginTop: 10, fontSize: 14 }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 14 }}>
                  <Avatar initials={t.avatar} color={t.color} size={34} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13 }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: C.muted }}>{t.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer
        style={{
          background: C.primaryDark,
          color: "#93C5FD",
          padding: isMobile ? "28px 16px" : "40px 20px",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "repeat(4,1fr)",
              gap: isMobile ? 16 : 28,
              marginBottom: 20,
            }}
          >
            <div>
              <div style={{ color: "#fff", fontWeight: 800, fontSize: 16, marginBottom: 8, display: "flex", alignItems: "center", gap: 6 }}>
                <Logo size={20} /> ServiceConnect
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.7, margin: 0, color: "#93C5FD" }}>
                Connecting you with trusted local professionals.
              </p>
            </div>
            {[
              { title: "Services", items: ["Plumbing", "Electrical", "Carpentry", "Painting", "AC Repair"] },
              { title: "Company", items: ["About Us", "Blog", "Careers", "Press"] },
              { title: "Support", items: ["Help Center", "Contact", "Privacy", "Terms"] },
            ].map((col) => (
              <div key={col.title}>
                <div style={{ color: "#fff", fontWeight: 700, marginBottom: 10, fontSize: 13 }}>{col.title}</div>
                {col.items.map((i) => (
                  <div key={i} style={{ fontSize: 12, marginBottom: 6, opacity: 0.75 }}>
                    {i}
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div
            style={{
              textAlign: "center",
              paddingTop: 16,
              borderTop: "1px solid rgba(255,255,255,0.1)",
              fontSize: 12,
            }}
          >
            © 2025 ServiceConnect · Made with ❤️ for local communities
          </div>
        </div>
      </footer>
    </div>
  );
}
