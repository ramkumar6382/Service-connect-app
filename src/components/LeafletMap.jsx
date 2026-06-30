import { useEffect, useRef } from "react";
import { C } from "../constants/colors";
import { KARUR_CENTER } from "../data/cities";
import { haversine } from "../utils/haversine";

export default function LeafletMap({
  userPos,
  workers,
  onSelect,
  selectedWorker,
  radiusKm,
}) {
  const mapRef = useRef(null);
  const leafRef = useRef(null);
  const markersRef = useRef([]);
  const userMkRef = useRef(null);
  const circleRef = useRef(null);

  useEffect(() => {
    if (leafRef.current || !mapRef.current) return;
    const L = window.L;
    if (!L) return;
    const map = L.map(mapRef.current, {
      zoomControl: true,
      scrollWheelZoom: true,
      tap: true,
    }).setView(userPos || KARUR_CENTER, 13);
    leafRef.current = map;
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap",
      maxZoom: 18,
    }).addTo(map);
    return () => {
      map.remove();
      leafRef.current = null;
    };
  }, []);

  useEffect(() => {
    const L = window.L;
    if (!L || !leafRef.current) return;
    const map = leafRef.current;
    if (userMkRef.current) userMkRef.current.remove();
    if (circleRef.current) circleRef.current.remove();
    const pos = userPos || KARUR_CENTER;
    map.setView(pos, 13);
    const icon = L.divIcon({
      className: "",
      html: `<div style="width:18px;height:18px;background:${C.primary};border:3px solid #fff;border-radius:50%;box-shadow:0 2px 8px ${C.primary}88;animation:pulse 1.5s infinite"></div>`,
      iconSize: [18, 18],
      iconAnchor: [9, 9],
    });
    userMkRef.current = L.marker(pos, { icon }).addTo(map).bindPopup("<b>📍 Your Location</b>");
    circleRef.current = L.circle(pos, {
      radius: (radiusKm || 5) * 1000,
      color: C.primary,
      fillColor: C.primary,
      fillOpacity: 0.04,
      weight: 1.5,
      dashArray: "6,4",
    }).addTo(map);
  }, [userPos, radiusKm]);

  useEffect(() => {
    const L = window.L;
    if (!L || !leafRef.current) return;
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];
    workers.forEach((w) => {
      const sel = selectedWorker?.id === w.id,
        avail = w.availability === "Available";
      const sz = sel ? 44 : 34;
      const icon = L.divIcon({
        className: "",
        html: `<div style="width:${sz}px;height:${sz}px;background:${
          sel ? w.color : "#fff"
        };border:3px solid ${
          w.color
        };border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:${
          sel ? 16 : 12
        }px;font-weight:800;color:${
          sel ? "#fff" : w.color
        };box-shadow:0 ${sel ? 6 : 3}px ${
          sel ? 20 : 10
        }px ${w.color}55;cursor:pointer;position:relative">${
          w.photo[0]
        }</div><div style="position:absolute;top:-4px;right:-4px;width:11px;height:11px;border-radius:50%;background:${
          avail ? "#16a34a" : "#d97706"
        };border:2px solid #fff"></div>`,
        iconSize: [sz, sz],
        iconAnchor: [sz / 2, sz / 2],
      });
      const dist = userPos
        ? haversine(userPos[0], userPos[1], w.lat, w.lng).toFixed(1)
        : w.distKm;
      const mk = L.marker([w.lat, w.lng], { icon })
        .addTo(leafRef.current)
        .bindPopup(
          `<div style="min-width:160px;font-family:system-ui;padding:4px"><b style="font-size:14px">${w.name}</b><div style="font-size:12px;color:#64748B;margin:2px 0">${w.profession}</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"><span style="background:#EFF6FF;color:#1A6DB5;padding:2px 8px;border-radius:8px;font-size:11px;font-weight:600">₹${w.charge}/hr</span><span style="background:${
            avail ? "#dcfce7" : "#fef9c3"
          };color:${
            avail ? "#15803d" : "#d97706"
          };padding:2px 8px;border-radius:8px;font-size:11px;font-weight:600">${
            w.availability
          }</span><span style="background:#F0F4F8;color:#64748B;padding:2px 8px;border-radius:8px;font-size:11px;font-weight:600">📍 ${dist}km</span></div></div>`
        );
      mk.on("click", () => onSelect(w));
      markersRef.current.push(mk);
    });
  }, [workers, selectedWorker, userPos]);

  return <div ref={mapRef} style={{ width: "100%", height: "100%" }} />;
}
