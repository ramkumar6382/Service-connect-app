import { useState } from "react";
import { useIsMobile } from "../hooks/useIsMobile";
import { C } from "../constants/colors";
import { TESTIMONIALS } from "../data/testimonials";
import StarRating from "../components/StarRating";
import Avatar from "../components/Avatar";
import Field from "../components/Field";
import TextArea from "../components/TextArea";
import Btn from "../components/Btn";
import Logo from "../components/Logo";

export default function AboutPage() {
  const [fb, setFb] = useState({ name: "", email: "", rating: 5, comments: "" });
  const [done, setDone] = useState(false);
  const [hover, setHover] = useState(0);
  const isMobile = useIsMobile();

  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: isMobile ? "12px 14px" : "36px 20px", width: "100%", boxSizing: "border-box", overflowX: "hidden" }}>
      {/* About hero */}
      <div
        style={{
          background: `linear-gradient(135deg,${C.primary}08,${C.primaryLight}04)`,
          borderRadius: 18,
          padding: isMobile ? "28px 20px" : "44px 40px",
          marginBottom: 24,
          border: `1px solid ${C.primary}18`,
          textAlign: "center",
        }}
      >
        <Logo size={56} style={{ margin: "0 auto 10px" }} />
        <h1 style={{ fontSize: isMobile ? 22 : 30, fontWeight: 900, color: C.text, margin: "14px 0 10px" }}>
          About ServiceConnect
        </h1>
        <p style={{ color: C.muted, fontSize: isMobile ? 14 : 16, maxWidth: 560, margin: "0 auto", lineHeight: 1.8 }}>
          ServiceConnect helps users find trusted local professionals quickly and easily for household and repair
          services.
        </p>
      </div>

      {/* Mission / Vision / Contact */}
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3,1fr)", gap: 14, marginBottom: 28 }}>
        {[
          {
            icon: "🎯",
            title: "Our Mission",
            color: C.primary,
            text: "Simplify finding skilled local professionals with quality, transparency, and trust.",
          },
          {
            icon: "🚀",
            title: "Our Vision",
            color: C.accent,
            text: "Become India's most trusted home services platform, empowering workers everywhere.",
          },
          {
            icon: "📞",
            title: "Contact Us",
            color: C.success,
            text: "Email: support@serviceconnect.in\nPhone: +91 99999 88888\nKarur, Tamil Nadu - 639001",
          },
        ].map((card) => (
          <div key={card.title} style={{ background: "#fff", borderRadius: 14, padding: isMobile ? "18px" : "24px", border: `1px solid ${C.border}` }}>
            <div style={{ fontSize: 32, marginBottom: 10 }}>{card.icon}</div>
            <h3 style={{ fontWeight: 800, color: card.color, marginBottom: 8, fontSize: 16 }}>{card.title}</h3>
            <p style={{ color: C.muted, fontSize: 13, lineHeight: 1.7, whiteSpace: "pre-line", margin: 0 }}>
              {card.text}
            </p>
          </div>
        ))}
      </div>

      {/* Team */}
      <h2 style={{ fontSize: isMobile ? 18 : 22, fontWeight: 800, color: C.text, marginBottom: 14 }}>Our Team</h2>
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(2,1fr)" : "repeat(4,1fr)", gap: 12, marginBottom: 28 }}>
        {[
          { name: "Arjun Sharma", role: "CEO & Founder", color: "#1A6DB5" },
          { name: "Priya Nair", role: "CTO", color: "#FF6B35" },
          { name: "Karthik R", role: "Operations", color: "#16a34a" },
          { name: "Meena S", role: "Customer Success", color: "#9333ea" },
        ].map((m) => (
          <div
            key={m.name}
            style={{
              background: "#fff",
              borderRadius: 12,
              padding: isMobile ? "16px 12px" : "20px",
              textAlign: "center",
              border: `1px solid ${C.border}`,
            }}
          >
            <Avatar initials={m.name.split(" ").map((n) => n[0]).join("")} color={m.color} size={isMobile ? 44 : 52} />
            <div style={{ fontWeight: 700, color: C.text, marginTop: 10, fontSize: 13 }}>{m.name}</div>
            <div style={{ fontSize: 11, color: C.muted }}>{m.role}</div>
          </div>
        ))}
      </div>

      {/* Feedback */}
      <div style={{ background: "#fff", borderRadius: 16, padding: isMobile ? "18px" : "28px", border: `1px solid ${C.border}`, marginBottom: 24 }}>
        <h2 style={{ fontSize: isMobile ? 18 : 22, fontWeight: 800, color: C.text, marginBottom: 4 }}>
          Share Feedback
        </h2>
        <p style={{ color: C.muted, fontSize: 13, marginBottom: 20 }}>Help us improve your experience</p>
        {done ? (
          <div style={{ textAlign: "center", padding: "28px 0" }}>
            <div style={{ fontSize: 44 }}>🎉</div>
            <h3 style={{ color: C.success, marginTop: 12 }}>Thank you!</h3>
            <Btn
              style={{ marginTop: 14 }}
              onClick={() => {
                setDone(false);
                setFb({ name: "", email: "", rating: 5, comments: "" });
              }}
            >
              Submit Another
            </Btn>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div className="sc-grid-2">
              <Field
                label="Your Name"
                value={fb.name}
                onChange={(v) => setFb({ ...fb, name: v })}
                placeholder="Your name"
                required
                autoComplete="name"
              />
              <Field
                label="Email"
                type="email"
                value={fb.email}
                onChange={(v) => setFb({ ...fb, email: v })}
                placeholder="you@email.com"
                required
                autoComplete="email"
              />
            </div>
            <div>
              <label style={{ fontWeight: 700, fontSize: 13, color: C.text, display: "block", marginBottom: 8 }}>
                Your Rating
              </label>
              <div style={{ display: "flex", gap: 6 }}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <span
                    key={s}
                    onMouseEnter={() => setHover(s)}
                    onMouseLeave={() => setHover(0)}
                    onClick={() => setFb({ ...fb, rating: s })}
                    style={{ fontSize: isMobile ? 32 : 36, cursor: "pointer", color: (hover || fb.rating) >= s ? "#f59e0b" : "#D1D5DB" }}
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>
            <TextArea
              label="Comments"
              value={fb.comments}
              onChange={(v) => setFb({ ...fb, comments: v })}
              placeholder="Tell us about your experience..."
              rows={4}
            />
            <Btn
              variant="primary"
              onClick={() => fb.name && fb.email && fb.comments && setDone(true)}
              disabled={!fb.name || !fb.email || !fb.comments}
              style={{ alignSelf: "flex-start" }}
            >
              📤 Submit
            </Btn>
          </div>
        )}
      </div>

      {/* Reviews */}
      <h2 style={{ fontSize: isMobile ? 18 : 22, fontWeight: 800, color: C.text, marginBottom: 14 }}>
        Customer Reviews
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit,minmax(240px,1fr))", gap: 12 }}>
        {TESTIMONIALS.map((t) => (
          <div key={t.name} style={{ background: "#fff", borderRadius: 12, padding: 18, border: `1px solid ${C.border}` }}>
            <StarRating rating={t.rating} size={15} />
            <p style={{ color: C.text, fontSize: 14, lineHeight: 1.7, margin: "10px 0 12px" }}>"{t.text}"</p>
            <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
              <Avatar initials={t.avatar} color={t.color} size={32} />
              <div>
                <div style={{ fontWeight: 700, fontSize: 13 }}>{t.name}</div>
                <div style={{ fontSize: 11, color: C.muted }}>{t.city}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
