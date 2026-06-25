import { Link } from "react-router";
import { IconMail, IconMapPin, IconPhone, IconChevronRight } from "@tabler/icons-react";
import logoANID from "@/imports/LOGO-ANID-CIENCIA-ABIERTA-BLANCO-2025.png";
import logoAcreditacion from "@/imports/Acreditacion_blanco.png";

export default function Footer() {
  return (
    <footer style={{ background: "var(--brand-grad)", padding: "56px 0 24px" }}>
      <div className="wrap">

        {/* Logo row — UA + ANID + Acreditación (white transparent) */}
        <div style={{ marginBottom: 40, paddingBottom: 32, borderBottom: ".5px solid rgba(255,255,255,.1)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 40, flexWrap: "wrap" }}>
            <img
              src={logoAcreditacion}
              alt="Universidad de Antofagasta — Acreditada en Nivel Avanzado CNA-Chile"
              style={{ height: 84, width: "auto", objectFit: "contain" }}
            />
            <img
              src={logoANID}
              alt="Acceso Abierto — Una iniciativa ANID"
              style={{ height: 48, width: "auto", objectFit: "contain" }}
            />
          </div>
        </div>

        {/* Links grid */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 32, marginBottom: 32 }}>
          {/* Brand description */}
          <div>
            <p style={{ fontSize: 11, color: "#DCEBFB", lineHeight: 1.7, maxWidth: 260, fontFamily: "Inter, sans-serif", marginBottom: 12 }}>
              Unidad de Ciencia Abierta adscrita a la Vicerrectoría de Investigación, Innovación y Postgrado de la Universidad de Antofagasta.
            </p>
            <p style={{ fontSize: 11, color: "#DCEBFB", lineHeight: 1.7, maxWidth: 260, fontFamily: "Inter, sans-serif" }}>
              Av. Angamos 601, Antofagasta, Chile.
            </p>
          </div>

          {/* Navegación */}
          <div>
            <div style={{ color: "#fff", fontSize: 11, fontWeight: 700, letterSpacing: ".4px", marginBottom: 12, fontFamily: "Nunito, sans-serif" }}>Navegación</div>
            <div className="footer-links">
              <Link to="/"><IconChevronRight size={10} /> Inicio</Link>
              <Link to="/quienes"><IconChevronRight size={10} /> ¿Quiénes somos?</Link>
              <Link to="/repositorio-productividad"><IconChevronRight size={10} /> Repositorios</Link>
              <Link to="/herramientas"><IconChevronRight size={10} /> Herramientas</Link>
              <Link to="/noticias"><IconChevronRight size={10} /> Noticias</Link>
              <Link to="/investigadores"><IconChevronRight size={10} /> Investigadores</Link>
            </div>
          </div>

          {/* Herramientas */}
          <div>
            <div style={{ color: "#fff", fontSize: 11, fontWeight: 700, letterSpacing: ".4px", marginBottom: 12, fontFamily: "Nunito, sans-serif" }}>Herramientas</div>
            <div className="footer-links">
              <Link to="/herramientas#orcid"><IconChevronRight size={10} /> ORCID iD</Link>
              <Link to="/herramientas#rutas"><IconChevronRight size={10} /> Rutas publicación</Link>
              <Link to="/herramientas#licencias"><IconChevronRight size={10} /> Licencias CC</Link>
              <Link to="/herramientas#manuales"><IconChevronRight size={10} /> Manuales</Link>
              <Link to="/herramientas#recursos"><IconChevronRight size={10} /> Más recursos</Link>
            </div>
          </div>

          {/* Contacto */}
          <div>
            <div style={{ color: "#fff", fontSize: 11, fontWeight: 700, letterSpacing: ".4px", marginBottom: 12, fontFamily: "Nunito, sans-serif" }}>Contacto</div>
            <div className="footer-links">
              <a href="mailto:cienciaabierta@uantof.cl"><IconMail size={12} /> cienciaabierta@uantof.cl</a>
              <a href="#"><IconMapPin size={12} /> Av. Angamos 601</a>
              <a href="tel:+56526371740"><IconPhone size={12} /> (55) 2 637174</a>
            </div>
          </div>
        </div>

        <div style={{ borderTop: ".5px solid rgba(255,255,255,.1)", paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ color: "rgba(255,255,255,.72)", fontSize: 10, fontFamily: "Inter, sans-serif" }}>© 2024 Universidad de Antofagasta — Unidad de Ciencia Abierta</span>
          <a href="https://uantof.cl" target="_blank" rel="noreferrer" style={{ color: "rgba(255,255,255,.72)", fontSize: 10, textDecoration: "none", fontFamily: "Inter, sans-serif", transition: "color 150ms" }}>uantof.cl</a>
        </div>
      </div>
    </footer>
  );
}
