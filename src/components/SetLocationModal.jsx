import { useState, useEffect, useRef } from "react";
import { useIsMobile } from "../hooks/useIsMobile";
import { C } from "../constants/colors";
import { KNOWN_CITIES, KARUR_CENTER } from "../data/cities";
import Btn from "./Btn";

export default function SetLocationModal({
  onClose,
  onConfirm,
  currentPos,
  leafletLoaded,
}) {
  const [tab, setTab] = useState("city");
  const [search, setSearch] = useState("");
  const [lat, setLat] = useState(currentPos ? currentPos[0].toFixed(5) : "");
  const [lng, setLng] = useState(currentPos ? currentPos[1].toFixed(5) : "");
  const [err, setErr] = useState("");
  const [clickPos, setClickPos] = useState(currentPos || null);
  const [gpsLoad, setGpsLoad] = useState(false);
  const miniMapRef = useRef(null);
  const miniLeafRef = useRef(null);
  const clickMkRef = useRef(null);
  const isMobile = useIsMobile();

  const filtered = search.trim()
    ? KNOWN_CITIES.filter(
        (c) =>
          c.name.toLowerCase().includes(search.toLowerCase()) ||
          c.state.toLowerCase().includes(search.toLowerCase())
      )
    : KNOWN_CITIES;

  useEffect(() => {
    if (tab !== "map" || !leafletLoaded || !miniMapRef.current || miniLeafRef.current)
      return;
    const L = window.L;
    const map = L.map(miniMapRef.current, { zoomControl: true, tap: true }).setView(
      currentPos || KARUR_CENTER,
      12
    );
    miniLeafRef.current = map;
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
    }).addTo(map);
    if (clickPos) {
      const ic = L.divIcon({
        className: "",
        html: `<div style="width:16px;height:16px;background:${C.accent};border:3px solid #fff;border-radius:50%;box-shadow:0 2px 8px ${C.accent}88"></div>`,
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      });
      clickMkRef.current = L.marker(clickPos, { icon: ic })
        .addTo(map)
        .bindPopup("📍 Selected")
        .openPopup();
    }
    map.on("click", (e) => {
      const { lat, lng } = e.latlng;
      setClickPos([lat, lng]);
      if (clickMkRef.current) clickMkRef.current.remove();
      const ic = L.divIcon({
        className: "",
        html: `<div style="width:16px;height:16px;background:${C.accent};border:3px solid #fff;border-radius:50%;box-shadow:0 2px 8px ${C.accent}88;animation:pulse 1s 2"></div>`,
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      });
      clickMkRef.current = L.marker([lat, lng], { icon: ic })
        .addTo(map)
        .bindPopup(`📍 ${lat.toFixed(4)}°N`)
        .openPopup();
    });
    return () => {
      map.remove();
      miniLeafRef.current = null;
    };
  }, [tab, leafletLoaded]);

  const handleGPS = () => {
    setGpsLoad(true);
    navigator.geolocation.getCurrentPosition(
      (p) => {
        onConfirm([p.coords.latitude, p.coords.longitude], "GPS Location");
        setGpsLoad(false);
        onClose();
      },
      () => {
        setGpsLoad(false);
        alert("GPS access denied. Try another method.");
      },
      { timeout: 8000 }
    );
  };

  const handleCoords = () => {
    const la = parseFloat(lat),
      lo = parseFloat(lng);
    if (isNaN(la) || isNaN(lo) || la < -90 || la > 90 || lo < -180 || lo > 180) {
      setErr("Enter valid coordinates");
      return;
    }
    onConfirm([la, lo], `${la.toFixed(4)}°N, ${lo.toFixed(4)}°E`);
    onClose();
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(10, 20, 40, 0.6)",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        padding: 0,
        overflowX: "hidden",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: isMobile ? "20px 20px 0 0" : "20px",
          width: "100%",
          maxWidth: isMobile ? "100%" : "540px",
          maxHeight: isMobile ? "92dvh" : "88vh",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 -8px 40px rgba(0,0,0,0.2)",
          animation: "slideUp 0.25s ease",
          marginBottom: isMobile ? 0 : 40,
          boxSizing: "border-box",
        }}
      >
        {/* Handle bar (mobile) */}
        {isMobile && (
          <div
            style={{
              width: 40,
              height: 4,
              background: C.border,
              borderRadius: 2,
              margin: "12px auto 0",
            }}
          />
        )}

        {/* Header */}
        <div
          style={{
            padding: "16px 16px 0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexShrink: 0,
            boxSizing: "border-box",
          }}
        >
          <div style={{ minWidth: 0, flex: 1, marginRight: 10 }}>
            <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800, color: C.text }}>
              📍 Set Your Location
            </h2>
            <p style={{ margin: "3px 0 0", fontSize: 12, color: C.muted }}>
              Choose how to set your location
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: C.bg,
              border: "none",
              borderRadius: 10,
              width: 36,
              height: 36,
              cursor: "pointer",
              fontSize: 18,
              color: C.muted,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            ✕
          </button>
        </div>

        {/* GPS */}
        <div style={{ padding: "12px 16px 0", flexShrink: 0, boxSizing: "border-box" }}>
          <button
            onClick={handleGPS}
            disabled={gpsLoad}
            style={{
              width: "100%",
              background: `linear-gradient(135deg,${C.primary},${C.primaryLight})`,
              border: "none",
              borderRadius: 14,
              padding: "13px 16px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 10,
              color: "#fff",
              minHeight: 56,
              opacity: gpsLoad ? 0.7 : 1,
              boxSizing: "border-box",
            }}
          >
            <span style={{ fontSize: 22, flexShrink: 0 }}>{gpsLoad ? "⏳" : "📡"}</span>
            <div style={{ textAlign: "left" }}>
              <div style={{ fontWeight: 700, fontSize: 14 }}>
                {gpsLoad ? "Detecting GPS..." : "Use My GPS Location"}
              </div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>
                Most accurate · uses your device location
              </div>
            </div>
            {!gpsLoad && <span style={{ marginLeft: "auto", fontSize: 18, opacity: 0.6 }}>→</span>}
          </button>
        </div>

        {/* Divider */}
        <div
          style={{
            padding: "12px 16px 0",
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            gap: 10,
            boxSizing: "border-box",
          }}
        >
          <div style={{ flex: 1, height: 1, background: C.border }} />
          <span style={{ fontSize: 11, color: C.muted, fontWeight: 700, whiteSpace: "nowrap" }}>
            OR SET MANUALLY
          </span>
          <div style={{ flex: 1, height: 1, background: C.border }} />
        </div>

        {/* Tabs */}
        <div style={{ padding: "10px 16px 0", flexShrink: 0, boxSizing: "border-box" }}>
          <div
            style={{
              display: "flex",
              gap: 3,
              background: C.bg,
              borderRadius: 12,
              padding: 3,
            }}
          >
            {[
              ["city", "🏙 City"],
              ["coords", "🔢 Coords"],
              ["map", "🗺 Map"],
            ].map(([v, l]) => (
              <button
                key={v}
                onClick={() => setTab(v)}
                style={{
                  flex: 1,
                  background: tab === v ? "#fff" : "transparent",
                  border: "none",
                  borderRadius: 10,
                  padding: "9px 4px",
                  cursor: "pointer",
                  fontWeight: tab === v ? 700 : 500,
                  fontSize: 12,
                  color: tab === v ? C.primary : C.muted,
                  minHeight: 40,
                  whiteSpace: "nowrap",
                }}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            overflowX: "hidden",
            padding: "12px 16px 24px",
            WebkitOverflowScrolling: "touch",
            boxSizing: "border-box",
            width: "100%",
          }}
        >
          {tab === "city" && (
            <div>
              <div style={{ position: "relative", marginBottom: 12 }}>
                <span
                  style={{
                    position: "absolute",
                    left: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                    fontSize: 16,
                  }}
                >
                  🔍
                </span>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search city or state..."
                  style={{
                    width: "100%",
                    border: `1.5px solid ${C.border}`,
                    borderRadius: 12,
                    padding: "11px 14px 11px 38px",
                    fontSize: 15,
                    outline: "none",
                    boxSizing: "border-box",
                    minHeight: 44,
                  }}
                />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {filtered.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => {
                      onConfirm([c.lat, c.lng], c.name);
                      onClose();
                    }}
                    style={{
                      background: "#fff",
                      border: `1.5px solid ${C.border}`,
                      borderRadius: 12,
                      padding: "12px 12px",
                      cursor: "pointer",
                      textAlign: "left",
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      minHeight: 56,
                    }}
                  >
                    <span style={{ fontSize: 18 }}>📍</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 13, color: C.text }}>
                        {c.name}
                      </div>
                      <div style={{ fontSize: 11, color: C.muted }}>{c.state}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
          {tab === "coords" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div
                style={{
                  background: "#EFF6FF",
                  borderRadius: 10,
                  padding: "10px 14px",
                  fontSize: 13,
                  color: C.primary,
                }}
              >
                💡 Find coordinates on Google Maps by long-pressing any location.
              </div>
              <div className="sc-grid-2">
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: C.text }}>
                    Latitude
                  </label>
                  <input
                    value={lat}
                    onChange={(e) => {
                      setLat(e.target.value);
                      setErr("");
                    }}
                    placeholder="e.g. 10.9601"
                    inputMode="decimal"
                    style={{
                      border: `1.5px solid ${err ? C.danger : C.border}`,
                      borderRadius: 12,
                      padding: "11px 14px",
                      fontSize: 15,
                      minHeight: 44,
                      width: "100%",
                    }}
                  />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: C.text }}>
                    Longitude
                  </label>
                  <input
                    value={lng}
                    onChange={(e) => {
                      setLng(e.target.value);
                      setErr("");
                    }}
                    placeholder="e.g. 78.0766"
                    inputMode="decimal"
                    style={{
                      border: `1.5px solid ${err ? C.danger : C.border}`,
                      borderRadius: 12,
                      padding: "11px 14px",
                      fontSize: 15,
                      minHeight: 44,
                      width: "100%",
                    }}
                  />
                </div>
              </div>
              {err && (
                <div
                  style={{
                    color: C.danger,
                    fontSize: 13,
                    background: "#FEF2F2",
                    padding: "8px 12px",
                    borderRadius: 8,
                  }}
                >
                  ⚠️ {err}
                </div>
              )}
              <div>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: C.muted,
                    marginBottom: 8,
                  }}
                >
                  QUICK CITIES
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                  {KNOWN_CITIES.slice(0, 6).map((c) => (
                    <button
                      key={c.name}
                      onClick={() => {
                        setLat(c.lat.toFixed(5));
                        setLng(c.lng.toFixed(5));
                        setErr("");
                      }}
                      style={{
                        background: C.bg,
                        border: `1px solid ${C.border}`,
                        borderRadius: 9,
                        padding: "7px 12px",
                        cursor: "pointer",
                        fontSize: 13,
                        fontWeight: 600,
                        color: C.text,
                        minHeight: 36,
                      }}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>
              <Btn fullWidth variant="primary" onClick={handleCoords}>
                ✅ Set This Location
              </Btn>
            </div>
          )}
          {tab === "map" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div
                style={{
                  background: "#EFF6FF",
                  borderRadius: 10,
                  padding: "10px 14px",
                  fontSize: 13,
                  color: C.primary,
                  fontWeight: 500,
                }}
              >
                👆 Tap anywhere on the map to set your location
              </div>
              <div
                style={{
                  height: 260,
                  borderRadius: 14,
                  overflow: "hidden",
                  border: `1.5px solid ${C.border}`,
                }}
              >
                {!leafletLoaded ? (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      height: "100%",
                      color: C.muted,
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    <div style={{ fontSize: 28 }}>🗺️</div>
                    <div>Loading...</div>
                  </div>
                ) : (
                  <div ref={miniMapRef} style={{ width: "100%", height: "100%" }} />
                )}
              </div>
              {clickPos ? (
                <div
                  style={{
                    background: "#DCFCE7",
                    borderRadius: 10,
                    padding: "10px 14px",
                    fontSize: 13,
                    color: "#166534",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <span>
                    📍 <b>
                      {clickPos[0].toFixed(4)}°N, {clickPos[1].toFixed(4)}°E
                    </b>
                  </span>
                  <Btn
                    variant="success"
                    style={{ fontSize: 12, padding: "8px 14px" }}
                    onClick={() => {
                      onConfirm(clickPos, `${clickPos[0].toFixed(4)}°N`);
                      onClose();
                    }}
                  >
                    Use →
                  </Btn>
                </div>
              ) : (
                <div style={{ textAlign: "center", color: C.muted, fontSize: 13 }}>
                  No location selected — tap map above
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
