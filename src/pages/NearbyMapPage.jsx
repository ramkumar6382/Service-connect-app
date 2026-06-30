import { useState, useEffect } from "react";
import { useIsMobile } from "../hooks/useIsMobile";
import { useIsTablet } from "../hooks/useIsTablet";
import { C } from "../constants/colors";
import { WORKERS } from "../data/workers";
import { CATEGORIES } from "../data/categories";
import { KARUR_CENTER } from "../data/cities";
import { haversine } from "../utils/haversine";
import Btn from "../components/Btn";
import Dropdown from "../components/Dropdown";
import Badge from "../components/Badge";
import Avatar from "../components/Avatar";
import SetLocationModal from "../components/SetLocationModal";
import LeafletMap from "../components/LeafletMap";

export default function NearbyMapPage({ setPage, setBookingWorker }) {
  const [leafletLoaded, setLeafletLoaded] = useState(!!window.L);
  const [userPos, setUserPos] = useState(null);
  const [locLabel, setLocLabel] = useState("");
  const [gpsLoad, setGpsLoad] = useState(false);
  const [gpsErr, setGpsErr] = useState("");
  const [showSetLoc, setShowSetLoc] = useState(false);
  const [radiusKm, setRadiusKm] = useState(5);
  const [catFilter, setCatFilter] = useState("All");
  const [availFilter, setAvailFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [mapView, setMapView] = useState("split"); // split|map|list
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();

  useEffect(() => {
    if (window.L) {
      setLeafletLoaded(true);
      return;
    }
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(link);
    const scr = document.createElement("script");
    scr.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    scr.onload = () => setLeafletLoaded(true);
    document.head.appendChild(scr);
  }, []);

  const getGPS = () => {
    setGpsLoad(true);
    setGpsErr("");
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setUserPos([p.coords.latitude, p.coords.longitude]);
        setLocLabel("GPS");
        setGpsLoad(false);
      },
      () => {
        setGpsErr("GPS access denied. Showing Karur by default.");
        setGpsLoad(false);
      },
      { timeout: 8000 }
    );
  };

  const handleSetLoc = (pos, label) => {
    setUserPos(pos);
    setLocLabel(label);
    setGpsErr("");
  };
  const origin = userPos || KARUR_CENTER;

  const nearby = WORKERS.map((w) => ({
    ...w,
    realDist: haversine(origin[0], origin[1], w.lat, w.lng),
  }))
    .filter((w) => w.realDist <= radiusKm)
    .filter((w) => catFilter === "All" || w.profession === catFilter)
    .filter((w) => availFilter === "All" || w.availability === availFilter)
    .sort((a, b) => a.realDist - b.realDist);

  const catOpts = [{ value: "All", label: "All Services" }, ...CATEGORIES.map((c) => ({ value: c.name, label: c.name }))];

  // On mobile default to map-only view
  const effectiveView = isMobile ? (mapView === "list" ? "list" : "map") : mapView;

  return (
    <div style={{ maxWidth: 1400, margin: "0 auto", padding: isMobile ? "10px 14px" : "22px 20px", position: "relative", width: "100%", boxSizing: "border-box" }}>
      {showSetLoc && (
        <SetLocationModal
          onClose={() => setShowSetLoc(false)}
          onConfirm={handleSetLoc}
          currentPos={userPos}
          leafletLoaded={leafletLoaded}
        />
      )}

      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, marginBottom: 12, flexWrap: "wrap" }}>
        <div>
          <h1 style={{ fontSize: isMobile ? 20 : 24, fontWeight: 900, color: C.text, margin: 0 }}>
            📍 Nearby Workers Map
          </h1>
          <p style={{ color: C.muted, marginTop: 3, fontSize: 13 }}>
            Near: <b style={{ color: C.primary }}>{locLabel || "Karur, TN (default)"}</b>
          </p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Btn variant="accent" onClick={() => setShowSetLoc(true)} style={{ padding: "10px 14px", fontSize: 13 }}>
            📍 Set Location
          </Btn>
          <Btn variant={gpsLoad ? "ghost" : "primary"} onClick={getGPS} disabled={gpsLoad} style={{ padding: "10px 14px", fontSize: 13 }}>
            {gpsLoad ? "⏳" : "📡"}
            {!isMobile && " GPS"}
          </Btn>
        </div>
      </div>

      {(userPos || gpsErr) && (
        <div
          style={{
            borderRadius: 10,
            padding: "10px 14px",
            marginBottom: 10,
            fontSize: 13,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: gpsErr ? "#FEF9C3" : "#DCFCE7",
            border: `1px solid ${gpsErr ? "#FDE047" : "#86EFAC"}`,
            color: gpsErr ? "#854D0E" : "#166534",
          }}
        >
          <span>{gpsErr ? `⚠️ ${gpsErr}` : `✅ ${locLabel}: ${origin[0].toFixed(4)}°N, ${origin[1].toFixed(4)}°E`}</span>
          {!gpsErr && (
            <button
              onClick={() => {
                setUserPos(null);
                setLocLabel("");
              }}
              style={{ background: "none", border: "none", cursor: "pointer", color: "#166534", fontSize: 12, fontWeight: 700, padding: 4 }}
            >
              ✕
            </button>
          )}
        </div>
      )}

      {/* Filters */}
      <div
        style={{
          background: "#fff",
          borderRadius: 12,
          padding: "12px 14px",
          marginBottom: 12,
          border: `1px solid ${C.border}`,
          display: "flex",
          flexWrap: "wrap",
          gap: 10,
          alignItems: "flex-end",
          width: "100%",
          boxSizing: "border-box",
          overflowX: "hidden",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: "1 1 140px", minWidth: 0 }}>
          <label style={{ fontSize: 11, fontWeight: 700, color: C.muted }}>SEARCH RADIUS</label>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <input
              type="range"
              min={1}
              max={10}
              step={0.5}
              value={radiusKm}
              onChange={(e) => setRadiusKm(parseFloat(e.target.value))}
              style={{ flex: 1, accentColor: C.primary, minWidth: 60, maxWidth: "100%" }}
            />
            <span style={{ fontWeight: 700, color: C.primary, fontSize: 14, minWidth: 36, flexShrink: 0 }}>
              {radiusKm} km
            </span>
          </div>
        </div>
        <div style={{ flex: "1 1 130px", minWidth: 0 }}>
          <Dropdown label="Service" value={catFilter} onChange={setCatFilter} options={catOpts} />
        </div>
        <div style={{ flex: "1 1 110px", minWidth: 0 }}>
          <Dropdown
            label="Status"
            value={availFilter}
            onChange={setAvailFilter}
            options={[
              { value: "All", label: "All" },
              { value: "Available", label: "Available" },
              { value: "Busy", label: "Busy" },
            ]}
          />
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {isMobile
            ? [
                ["map", "🗺"],
                ["list", "📋"],
              ].map(([v, l]) => (
                <button
                  key={v}
                  onClick={() => setMapView(v)}
                  style={{
                    background: mapView === v ? C.primary : C.bg,
                    color: mapView === v ? "#fff" : C.muted,
                    border: "none",
                    borderRadius: 8,
                    padding: "10px 14px",
                    cursor: "pointer",
                    fontSize: 15,
                    fontWeight: 700,
                    minHeight: 44,
                  }}
                >
                  {l}
                </button>
              ))
            : [
                ["split", "⊟ Split"],
                ["map", "🗺 Map"],
                ["list", "📋 List"],
              ].map(([v, l]) => (
                <button
                  key={v}
                  onClick={() => setMapView(v)}
                  style={{
                    background: mapView === v ? C.primary : C.bg,
                    color: mapView === v ? "#fff" : C.muted,
                    border: "none",
                    borderRadius: 8,
                    padding: "9px 12px",
                    cursor: "pointer",
                    fontSize: 13,
                    fontWeight: 600,
                    minHeight: 40,
                  }}
                >
                  {l}
                </button>
              ))}
        </div>
        <div style={{ marginLeft: 0 }}>
          <Badge color={C.primary} bg={C.primary + "12"}>
            {nearby.length} found
          </Badge>
        </div>
      </div>

      {/* Map + List */}
      <div style={{ display: "flex", gap: 12, height: isMobile ? 400 : 560, flexDirection: "row", width: "100%", maxWidth: "100%", boxSizing: "border-box", overflow: "hidden" }}>
        {/* Map panel */}
        {(effectiveView === "split" || effectiveView === "map") && (
          <div
            style={{
              flex: effectiveView === "map" ? "1 1 100%" : "1 1 60%",
              background: "#fff",
              borderRadius: 14,
              overflow: "hidden",
              border: `1px solid ${C.border}`,
              position: "relative",
              minHeight: 300,
            }}
          >
            {!leafletLoaded ? (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", color: C.muted, gap: 10 }}>
                <div style={{ fontSize: 36 }}>🗺️</div>
                <div style={{ fontWeight: 600 }}>Loading map...</div>
              </div>
            ) : (
              <LeafletMap
                userPos={userPos}
                workers={nearby}
                onSelect={setSelected}
                selectedWorker={selected}
                radiusKm={radiusKm}
              />
            )}
            {/* Legend */}
            <div
              style={{
                position: "absolute",
                bottom: 14,
                left: 12,
                zIndex: 1000,
                background: "rgba(255,255,255,0.95)",
                backdropFilter: "blur(8px)",
                borderRadius: 10,
                padding: "8px 12px",
                border: `1px solid ${C.border}`,
                boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
                fontSize: 11,
              }}
            >
              <div style={{ fontWeight: 700, color: C.text, marginBottom: 4 }}>Legend</div>
              {[
                ["#16a34a", "Available"],
                ["#d97706", "Busy"],
                [C.primary, "Your location"],
              ].map(([col, lbl]) => (
                <div key={lbl} style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 2 }}>
                  <div style={{ width: 9, height: 9, borderRadius: "50%", background: col, flexShrink: 0 }} />
                  <span style={{ color: C.muted }}>{lbl}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* List panel */}
        {(effectiveView === "split" || effectiveView === "list") && (
          <div
            style={{
              flex: effectiveView === "list" ? "1 1 100%" : "0 0 min(300px, 38%)",
              minWidth: 0,
              overflowY: "auto",
              overflowX: "hidden",
              display: "flex",
              flexDirection: "column",
              gap: 8,
              WebkitOverflowScrolling: "touch",
            }}
          >
            {nearby.length === 0 ? (
              <div style={{ textAlign: "center", padding: 40, color: C.muted, background: "#fff", borderRadius: 14, border: `1px solid ${C.border}` }}>
                <div style={{ fontSize: 32 }}>🔍</div>
                <div style={{ fontWeight: 700, marginTop: 10 }}>No workers in radius</div>
                <div style={{ fontSize: 12, marginTop: 6 }}>Try increasing the slider</div>
              </div>
            ) : (
              nearby.map((w) => {
                const isSel = selected?.id === w.id;
                return (
                  <div
                    key={w.id}
                    onClick={() => setSelected(w)}
                    style={{
                      background: "#fff",
                      borderRadius: 12,
                      padding: "12px 14px",
                      cursor: "pointer",
                      border: `2px solid ${isSel ? w.color : C.border}`,
                      boxShadow: isSel ? `0 4px 16px ${w.color}28` : "0 1px 4px rgba(0,0,0,0.04)",
                      transition: "all 0.18s",
                    }}
                  >
                    <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                      <Avatar initials={w.photo} color={w.color} size={42} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                          <div style={{ fontWeight: 700, fontSize: 14, color: C.text }}>{w.name}</div>
                          <Badge
                            color={w.availability === "Available" ? C.success : C.warning}
                            bg={w.availability === "Available" ? "#dcfce7" : "#fef9c3"}
                          >
                            {w.availability === "Available" ? "🟢" : "🟡"}
                          </Badge>
                        </div>
                        <div style={{ fontSize: 12, color: C.muted }}>{w.profession}</div>
                        <div style={{ display: "flex", gap: 6, marginTop: 5, flexWrap: "wrap" }}>
                          <Badge color={C.primary} bg={C.primary + "12"}>
                            📍 {w.realDist.toFixed(1)} km
                          </Badge>
                          <Badge color={C.success} bg="#F0FDF4">
                            ₹{w.charge}/hr
                          </Badge>
                        </div>
                      </div>
                    </div>
                    {isSel && (
                      <div style={{ marginTop: 10, paddingTop: 10, borderTop: `1px solid ${C.border}`, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 7 }}>
                        <Btn
                          fullWidth
                          variant="primary"
                          style={{ fontSize: 12, padding: "8px 4px" }}
                          onClick={(e) => {
                            e.stopPropagation();
                            window.open(`tel:${w.phone}`);
                          }}
                        >
                          📞 Call
                        </Btn>
                        <Btn
                          fullWidth
                          variant="success"
                          style={{ fontSize: 12, padding: "8px 4px" }}
                          onClick={(e) => {
                            e.stopPropagation();
                            window.open(`https://wa.me/${w.phone.replace(/\D/g, "")}`);
                          }}
                        >
                          💬 Chat
                        </Btn>
                        <Btn
                          fullWidth
                          variant="accent"
                          style={{ fontSize: 12, padding: "8px 4px" }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setBookingWorker(w);
                            setPage("booking");
                          }}
                        >
                          📅 Book
                        </Btn>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(2,1fr)" : "repeat(4,1fr)", gap: 10, marginTop: 12 }}>
        {[
          { label: "Closest", val: nearby[0] ? `${nearby[0].realDist.toFixed(1)} km` : "—", icon: "📍" },
          { label: "Available", val: nearby.filter((w) => w.availability === "Available").length, icon: "🟢" },
          { label: "Top Rated", val: nearby.filter((w) => w.rating >= 4.8).length, icon: "⭐" },
          {
            label: "Avg Charge",
            val: nearby.length ? `₹${Math.round(nearby.reduce((s, w) => s + w.charge, 0) / nearby.length)}` : "—",
            icon: "💰",
          },
        ].map((s) => (
          <div key={s.label} style={{ background: "#fff", borderRadius: 12, padding: "12px 14px", border: `1px solid ${C.border}` }}>
            <div style={{ fontSize: 20 }}>{s.icon}</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: C.primary, marginTop: 4 }}>{s.val}</div>
            <div style={{ fontSize: 11, color: C.muted }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
