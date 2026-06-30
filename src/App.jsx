import { useState, useCallback } from "react";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import WorkersPage from "./pages/WorkersPage";
import NearbyMapPage from "./pages/NearbyMapPage";
import BookingPage from "./pages/BookingPage";
import AboutPage from "./pages/AboutPage";
import RequirementsPage from "./pages/RequirementsPage";
import { C } from "./constants/colors";

export default function App() {
  const [page, setPage] = useState("home");
  const [darkMode, setDarkMode] = useState(false);
  const [selCategory, setSelCategory] = useState(null);
  const [bookingWorker, setBookingWorker] = useState(null);

  const go = useCallback((p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: darkMode ? "#0D1B2A" : C.bg,
        fontFamily: "'Segoe UI',system-ui,-apple-system,sans-serif",
        color: C.text,
        width: "100%",
        maxWidth: "100%",
        overflowX: "hidden",
        position: "relative",
      }}
    >
      <Navbar page={page} setPage={go} darkMode={darkMode} setDarkMode={setDarkMode} />
      {page === "home" && <HomePage setPage={go} setSelectedCategory={setSelCategory} />}
      {page === "workers" && (
        <WorkersPage selectedCategory={selCategory} setPage={go} setBookingWorker={setBookingWorker} />
      )}
      {page === "map" && <NearbyMapPage setPage={go} setBookingWorker={setBookingWorker} />}
      {page === "booking" && <BookingPage worker={bookingWorker} setPage={go} />}
      {page === "about" && <AboutPage />}
      {page === "requirements" && <RequirementsPage />}
    </div>
  );
}
