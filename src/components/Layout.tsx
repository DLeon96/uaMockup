import { Outlet, useLocation } from "react-router";
import { useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "../styles/site.css";

export default function Layout() {
  const { pathname, hash } = useLocation();

  // Scroll to the hash section if present, otherwise to top on route change
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      // wait a frame so the target section is mounted (e.g. cross-page nav)
      const t = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div style={{ fontFamily: "Inter, sans-serif", color: "#1A1A18", background: "#fff", overflowX: "hidden" }}>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
