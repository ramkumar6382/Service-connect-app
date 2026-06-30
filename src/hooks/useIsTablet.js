import { useState, useEffect } from "react";

export function useIsTablet() {
  const [tablet, setTablet] = useState(() => typeof window !== "undefined" && window.innerWidth <= 1024);
  useEffect(() => {
    const fn = () => setTablet(window.innerWidth <= 1024);
    fn();
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return tablet;
}
