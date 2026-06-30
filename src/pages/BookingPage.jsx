import { useState } from "react";
import { useIsMobile } from "../hooks/useIsMobile";
import { C } from "../constants/colors";
import Avatar from "../components/Avatar";
import Badge from "../components/Badge";
import StarRating from "../components/StarRating";
import Field from "../components/Field";
import TextArea from "../components/TextArea";
import Btn from "../components/Btn";

export default function BookingPage({ worker, setPage }) {
  const [step, setStep] = useState(1);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("10:00");
  const [address, setAddress] = useState("");
  const [pay, setPay] = useState("upi");
  const [confirmed, setConfirmed] = useState(false);
  const [bookingId] = useState("SC" + Math.floor(100000 + Math.random() * 900000));
  const isMobile = useIsMobile();
  const fee = 50;
  const total = (worker?.charge || 0) + fee;

  if (!worker)
    return (
      <div style={{ textAlign: "center", padding: isMobile ? "40px 20px" : 80 }}>
        <div style={{ fontSize: 48 }}>📋</div>
        <div style={{ fontSize: 20, fontWeight: 700, color: C.text, marginTop: 12 }}>No booking selected</div>
        <Btn style={{ marginTop: 20 }} onClick={() => setPage("workers")}>
          Browse Workers
        </Btn>
      </div>
    );

  if (confirmed)
    return (
      <div style={{ maxWidth: 520, margin: isMobile ? "12px auto" : "52px auto", padding: "0 16px", width: "100%", boxSizing: "border-box" }}>
        <div
          style={{
            background: "#fff",
            borderRadius: 20,
            padding: isMobile ? "24px" : "36px",
            textAlign: "center",
            border: `1px solid ${C.border}`,
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              background: "#dcfce7",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
              margin: "0 auto 16px",
            }}
          >
            ✅
          </div>
          <h2 style={{ color: C.success, fontWeight: 800, fontSize: 22 }}>Booking Confirmed!</h2>
          <p style={{ color: C.muted, fontSize: 14 }}>Your booking has been placed</p>
          <div style={{ background: C.bg, borderRadius: 12, padding: 16, margin: "20px 0", textAlign: "left" }}>
            {[
              ["Booking ID", bookingId],
              ["Worker", worker.name],
              ["Service", worker.profession],
              ["Date & Time", `${date} at ${time}`],
              ["Total", `₹${total}`],
              ["Payment", pay.toUpperCase()],
            ].map(([l, v]) => (
              <div
                key={l}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "8px 0",
                  borderBottom: `1px solid ${C.border}`,
                  gap: 12,
                }}
              >
                <span style={{ color: C.muted, fontSize: 13, flexShrink: 0 }}>{l}</span>
                <span
                  style={{
                    fontWeight: 600,
                    fontSize: 13,
                    color: l === "Booking ID" ? C.primary : C.text,
                    textAlign: "right",
                    wordBreak: "break-all",
                  }}
                >
                  {v}
                </span>
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <Btn fullWidth variant="outline" onClick={() => alert(`Receipt for ${bookingId} downloaded!`)}>
              ⬇️ Receipt
            </Btn>
            <Btn fullWidth variant="primary" onClick={() => setPage("home")}>
              🏠 Home
            </Btn>
          </div>
        </div>
      </div>
    );

  const steps = ["Details", "Payment", "Confirm"];
  return (
    <div style={{ maxWidth: 580, margin: "0 auto", padding: isMobile ? "12px 16px" : "32px 20px", width: "100%", boxSizing: "border-box", overflowX: "hidden" }}>
      <Btn variant="ghost" onClick={() => setPage("workers")} style={{ marginBottom: 14 }}>
        ← Back
      </Btn>
      <h2 style={{ fontSize: isMobile ? 20 : 24, fontWeight: 800, color: C.text, marginBottom: 20 }}>Book Service</h2>

      {/* Stepper */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: 24 }}>
        {steps.map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center", flex: i < steps.length - 1 ? 1 : "none" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: 13,
                  background: step > i + 1 ? C.success : step === i + 1 ? C.primary : C.bg,
                  color: step >= i + 1 ? "#fff" : C.muted,
                  border: step === i + 1 ? `3px solid ${C.primaryLight}` : "none",
                }}
              >
                {step > i + 1 ? "✓" : i + 1}
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: step === i + 1 ? C.primary : C.muted,
                  marginTop: 4,
                  fontWeight: step === i + 1 ? 700 : 400,
                  whiteSpace: "nowrap",
                }}
              >
                {s}
              </div>
            </div>
            {i < steps.length - 1 && (
              <div
                style={{
                  flex: 1,
                  height: 2,
                  background: step > i + 1 ? C.success : C.border,
                  margin: "0 6px",
                  marginBottom: 14,
                }}
              />
            )}
          </div>
        ))}
      </div>

      <div style={{ background: "#fff", borderRadius: 16, padding: isMobile ? "16px" : "24px", border: `1px solid ${C.border}` }}>
        {/* Worker summary */}
        <div
          style={{
            display: "flex",
            gap: 12,
            alignItems: "center",
            paddingBottom: 16,
            borderBottom: `1px solid ${C.border}`,
            marginBottom: 20,
          }}
        >
          <Avatar initials={worker.photo} color={worker.color} size={48} />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 15, color: C.text }}>{worker.name}</div>
            <div style={{ color: C.muted, fontSize: 12 }}>
              {worker.profession} · {worker.experience}y exp
            </div>
            <StarRating rating={worker.rating} size={12} />
          </div>
          <Badge color={C.primary}>₹{worker.charge}/hr</Badge>
        </div>

        {step === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Field label="Service Date" type="date" value={date} onChange={setDate} required />
            <Field label="Preferred Time" type="time" value={time} onChange={setTime} />
            <TextArea
              label="Service Address"
              value={address}
              onChange={setAddress}
              placeholder="Enter full address with landmark..."
              rows={3}
            />
            <Btn fullWidth variant="primary" onClick={() => date && address && setStep(2)} disabled={!date || !address}>
              Continue to Payment →
            </Btn>
          </div>
        )}

        {step === 2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ background: C.bg, borderRadius: 12, padding: 14 }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: C.text, marginBottom: 10 }}>Order Summary</div>
              {[
                ["Service Charge", `₹${worker.charge}`],
                ["Platform Fee", `₹${fee}`],
                ["Total", `₹${total}`],
              ].map(([l, v]) => (
                <div
                  key={l}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "6px 0",
                    borderBottom: l !== "Total" ? `1px solid ${C.border}` : "none",
                  }}
                >
                  <span style={{ fontSize: 14, color: l === "Total" ? C.text : C.muted, fontWeight: l === "Total" ? 700 : 400 }}>
                    {l}
                  </span>
                  <span style={{ fontSize: 14, fontWeight: l === "Total" ? 800 : 600, color: l === "Total" ? C.primary : C.text }}>
                    {v}
                  </span>
                </div>
              ))}
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 13, color: C.text, marginBottom: 10 }}>Payment Method</div>
              {[
                ["upi", "📲 UPI Payment"],
                ["card", "💳 Credit/Debit Card"],
                ["netbanking", "🏦 Net Banking"],
                ["cash", "💵 Cash After Service"],
              ].map(([v, lbl]) => (
                <label
                  key={v}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "13px 14px",
                    border: `2px solid ${pay === v ? C.primary : C.border}`,
                    borderRadius: 12,
                    marginBottom: 8,
                    cursor: "pointer",
                    background: pay === v ? C.primary + "08" : "#fff",
                    minHeight: 52,
                  }}
                >
                  <input
                    type="radio"
                    value={v}
                    checked={pay === v}
                    onChange={(e) => setPay(e.target.value)}
                    style={{ accentColor: C.primary, width: 18, height: 18, flexShrink: 0 }}
                  />
                  <span style={{ fontSize: 15, fontWeight: 500, color: C.text }}>{lbl}</span>
                </label>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 10 }}>
              <Btn fullWidth variant="ghost" onClick={() => setStep(1)}>
                ← Back
              </Btn>
              <Btn fullWidth variant="primary" onClick={() => setStep(3)}>
                Review →
              </Btn>
            </div>
          </div>
        )}

        {step === 3 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ fontWeight: 700, fontSize: 15, color: C.text }}>Confirm Booking</div>
            <div style={{ background: C.bg, borderRadius: 12, padding: 14 }}>
              {[
                ["Worker", worker.name],
                ["Service", worker.profession],
                ["Date", date],
                ["Time", time],
                ["Address", address],
                ["Payment", pay.toUpperCase()],
                ["Total", `₹${total}`],
              ].map(([l, v]) => (
                <div
                  key={l}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "8px 0",
                    borderBottom: `1px solid ${C.border}`,
                    gap: 12,
                  }}
                >
                  <span style={{ fontSize: 13, color: C.muted, flexShrink: 0 }}>{l}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: C.text, textAlign: "right", maxWidth: "60%" }}>
                    {v}
                  </span>
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 10 }}>
              <Btn fullWidth variant="ghost" onClick={() => setStep(2)}>
                ← Back
              </Btn>
              <Btn fullWidth variant="success" onClick={() => setConfirmed(true)}>
                ✅ Pay ₹{total}
              </Btn>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
