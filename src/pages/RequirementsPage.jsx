import { useState } from "react";
import { useIsMobile } from "../hooks/useIsMobile";
import { C } from "../constants/colors";
import { CATEGORIES } from "../data/categories";
import { FAQS } from "../data/faqs";
import Field from "../components/Field";
import TextArea from "../components/TextArea";
import Btn from "../components/Btn";
import Dropdown from "../components/Dropdown";

export default function RequirementsPage() {
  const [tab, setTab] = useState("req");
  const [req, setReq] = useState({ name: "", phone: "", address: "", service: "", date: "", desc: "" });
  const [comp, setComp] = useState({ type: "", worker: "", bookingId: "", desc: "" });
  const [reqOk, setReqOk] = useState(false);
  const [compOk, setCompOk] = useState(false);
  const [faqOpen, setFaqOpen] = useState(null);
  const isMobile = useIsMobile();

  return (
    <div style={{ maxWidth: 860, margin: "0 auto", padding: isMobile ? "12px 14px" : "36px 20px", width: "100%", boxSizing: "border-box", overflowX: "hidden" }}>
      <h1 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 900, color: C.text, marginBottom: 6 }}>
        Requirements & Support
      </h1>
      <p style={{ color: C.muted, marginBottom: 20, fontSize: 14 }}>Submit service requests, file complaints, and get help</p>

      {/* Tabs */}
      <div
        style={{
          display: "flex",
          gap: 3,
          background: C.bg,
          borderRadius: 12,
          padding: 3,
          marginBottom: 20,
          overflowX: "auto",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {[
          ["req", "📋 Request"],
          ["comp", "⚠️ Complaint"],
          ["faq", "❓ FAQ"],
        ].map(([k, l]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            style={{
              flex: 1,
              background: tab === k ? "#fff" : "transparent",
              border: "none",
              borderRadius: 10,
              padding: "11px 8px",
              cursor: "pointer",
              fontWeight: tab === k ? 700 : 500,
              fontSize: isMobile ? 13 : 14,
              color: tab === k ? C.primary : C.muted,
              minHeight: 44,
              whiteSpace: "nowrap",
            }}
          >
            {l}
          </button>
        ))}
      </div>

      {tab === "req" && (
        <div style={{ background: "#fff", borderRadius: 16, padding: isMobile ? "16px" : "28px", border: `1px solid ${C.border}` }}>
          <h2 style={{ fontSize: isMobile ? 17 : 20, fontWeight: 800, color: C.text, marginBottom: 20 }}>
            Service Request
          </h2>
          {reqOk ? (
            <div style={{ textAlign: "center", padding: "28px 0" }}>
              <div style={{ fontSize: 44 }}>✅</div>
              <h3 style={{ color: C.success, marginTop: 12 }}>Request Submitted!</h3>
              <p style={{ color: C.muted, fontSize: 13 }}>ID: REQ{Math.floor(100000 + Math.random() * 900000)}</p>
              <Btn
                style={{ marginTop: 14 }}
                onClick={() => {
                  setReqOk(false);
                  setReq({ name: "", phone: "", address: "", service: "", date: "", desc: "" });
                }}
              >
                New Request
              </Btn>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="sc-grid-2">
                <Field
                  label="Full Name"
                  value={req.name}
                  onChange={(v) => setReq({ ...req, name: v })}
                  placeholder="Your name"
                  required
                  autoComplete="name"
                />
                <Field
                  label="Phone"
                  type="tel"
                  value={req.phone}
                  onChange={(v) => setReq({ ...req, phone: v })}
                  placeholder="+91 XXXXX XXXXX"
                  required
                  inputMode="tel"
                  autoComplete="tel"
                />
              </div>
              <TextArea
                label="Address"
                value={req.address}
                onChange={(v) => setReq({ ...req, address: v })}
                placeholder="Full service address..."
                rows={2}
              />
              <div className="sc-grid-2">
                <Dropdown
                  label="Service Needed"
                  value={req.service}
                  onChange={(v) => setReq({ ...req, service: v })}
                  options={[{ value: "", label: "Select service..." }, ...CATEGORIES.map((c) => ({ value: c.name, label: c.name }))]}
                />
                <Field label="Preferred Date" type="date" value={req.date} onChange={(v) => setReq({ ...req, date: v })} />
              </div>
              <TextArea
                label="Problem Description"
                value={req.desc}
                onChange={(v) => setReq({ ...req, desc: v })}
                placeholder="Describe the issue in detail..."
                rows={3}
              />
              <Btn
                fullWidth
                variant="primary"
                onClick={() => req.name && req.phone && setReqOk(true)}
                disabled={!req.name || !req.phone}
              >
                📤 Submit Request
              </Btn>
            </div>
          )}
        </div>
      )}

      {tab === "comp" && (
        <div style={{ background: "#fff", borderRadius: 16, padding: isMobile ? "16px" : "28px", border: `1px solid ${C.border}` }}>
          <h2 style={{ fontSize: isMobile ? 17 : 20, fontWeight: 800, color: C.text, marginBottom: 20 }}>
            File a Complaint
          </h2>
          {compOk ? (
            <div style={{ textAlign: "center", padding: "28px 0" }}>
              <div style={{ fontSize: 44 }}>📩</div>
              <h3 style={{ color: C.primary, marginTop: 12 }}>Complaint Received!</h3>
              <p style={{ color: C.muted, fontSize: 13 }}>ID: CMP{Math.floor(100000 + Math.random() * 900000)}</p>
              <Btn
                style={{ marginTop: 14 }}
                onClick={() => {
                  setCompOk(false);
                  setComp({ type: "", worker: "", bookingId: "", desc: "" });
                }}
              >
                File Another
              </Btn>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <Dropdown
                label="Complaint Type"
                value={comp.type}
                onChange={(v) => setComp({ ...comp, type: v })}
                options={[
                  { value: "", label: "Select type..." },
                  { value: "quality", label: "Poor Service Quality" },
                  { value: "behavior", label: "Unprofessional Behavior" },
                  { value: "overcharge", label: "Overcharging" },
                  { value: "noshow", label: "Worker No-Show" },
                  { value: "other", label: "Other" },
                ]}
              />
              <div className="sc-grid-2">
                <Field
                  label="Worker Name"
                  value={comp.worker}
                  onChange={(v) => setComp({ ...comp, worker: v })}
                  placeholder="Worker's name"
                />
                <Field
                  label="Booking ID"
                  value={comp.bookingId}
                  onChange={(v) => setComp({ ...comp, bookingId: v })}
                  placeholder="e.g. SC123456"
                />
              </div>
              <TextArea
                label="Description"
                value={comp.desc}
                onChange={(v) => setComp({ ...comp, desc: v })}
                placeholder="Describe the issue..."
                rows={4}
              />
              <div
                style={{
                  border: `2px dashed ${C.border}`,
                  borderRadius: 12,
                  padding: "20px 16px",
                  textAlign: "center",
                  cursor: "pointer",
                  color: C.muted,
                }}
              >
                <div style={{ fontSize: 24 }}>📎</div>
                <div style={{ fontSize: 13, marginTop: 6 }}>Tap to upload evidence (PNG/JPG)</div>
              </div>
              <Btn
                fullWidth
                variant="danger"
                onClick={() => comp.type && comp.desc && setCompOk(true)}
                disabled={!comp.type || !comp.desc}
              >
                ⚠️ Submit Complaint
              </Btn>
            </div>
          )}
        </div>
      )}

      {tab === "faq" && (
        <div>
          <div
            style={{
              background: "#fff",
              borderRadius: 16,
              padding: isMobile ? "16px" : "28px",
              border: `1px solid ${C.border}`,
              marginBottom: 16,
            }}
          >
            <h2 style={{ fontSize: isMobile ? 17 : 20, fontWeight: 800, color: C.text, marginBottom: 16 }}>
              Frequently Asked Questions
            </h2>
            {FAQS.map((f, i) => (
              <div key={i} style={{ borderBottom: i < FAQS.length - 1 ? `1px solid ${C.border}` : "none" }}>
                <button
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  style={{
                    width: "100%",
                    background: "none",
                    border: "none",
                    padding: "14px 0",
                    cursor: "pointer",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    textAlign: "left",
                    gap: 12,
                    minHeight: 52,
                  }}
                >
                  <span style={{ fontWeight: 600, color: C.text, fontSize: 14 }}>{f.q}</span>
                  <span
                    style={{
                      fontSize: 18,
                      color: C.primary,
                      flexShrink: 0,
                      transition: "transform 0.2s",
                      transform: faqOpen === i ? "rotate(180deg)" : "none",
                    }}
                  >
                    ⌄
                  </span>
                </button>
                {faqOpen === i && (
                  <div style={{ paddingBottom: 14, color: C.muted, fontSize: 14, lineHeight: 1.7 }}>{f.a}</div>
                )}
              </div>
            ))}
          </div>
          <div
            style={{
              background: C.primary + "08",
              borderRadius: 14,
              padding: isMobile ? "18px" : "24px",
              border: `1px solid ${C.primary}18`,
              textAlign: "center",
            }}
          >
            <h3 style={{ color: C.primary, marginBottom: 8, fontSize: 16 }}>Still need help?</h3>
            <p style={{ color: C.muted, fontSize: 13, marginBottom: 14 }}>Our support team is available 24/7</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, maxWidth: 280, margin: "0 auto" }}>
              <Btn fullWidth variant="primary" style={{ fontSize: 13 }}>
                📞 Call
              </Btn>
              <Btn fullWidth variant="outline" style={{ fontSize: 13 }}>
                ✉️ Email
              </Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
