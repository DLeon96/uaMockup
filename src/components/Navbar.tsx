import { Link, useLocation } from "react-router";
import {
  IconTarget, IconLayoutGrid, IconBriefcase, IconMail,
  IconChartBar, IconDatabase, IconIdBadge, IconRoad,
  IconLicense, IconFileDescription,
  IconChevronDown, IconNews, IconCalendarEvent,
} from "@tabler/icons-react";
import logoCienciaAbierta from "@/imports/CienciaAbierta_blanco.png";
import logoUA from "@/imports/UA_blanco.png";
import networkBg from "@/imports/network_bg.svg";


export default function Navbar() {
  const { pathname } = useLocation();
  const active = (path: string) => pathname === path;

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 200,
      height: "84px",
      display: "flex", alignItems: "center",
      background: "var(--brand-grad)",
      borderBottom: "1px solid rgba(255,255,255,.12)",
      boxShadow: "0 1px 12px rgba(3,37,76,.22)",
    }}>
      {/* network constellation overlay */}
      <div aria-hidden="true" style={{
        position: "absolute", inset: 0, overflow: "hidden",
        backgroundImage: `url(${networkBg})`,
        backgroundSize: "cover", backgroundPosition: "center",
        opacity: 0.5, pointerEvents: "none",
      }} />
      <div className="wrap" style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
        {/* Brand — UA + divider + Ciencia Abierta */}
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: 16, textDecoration: "none", flexShrink: 0 }}>
          <img
            src={logoUA}
            alt="Universidad de Antofagasta"
            style={{ height: 44, width: "auto", objectFit: "contain", display: "block" }}
          />
          <span aria-hidden="true" style={{ width: 1, height: 40, background: "rgba(255,255,255,.4)", display: "block" }} />
          <img
            src={logoCienciaAbierta}
            alt="Ciencia Abierta — Universidad de Antofagasta"
            style={{ height: 52, width: "auto", objectFit: "contain", display: "block" }}
          />
        </Link>

        {/* Nav links */}
        <div style={{ display: "flex", gap: 2, alignItems: "center" }}>
          <NavLink to="/" active={active("/")}>Inicio</NavLink>

          {/* Quiénes somos dropdown */}
          <div className="nav-dd-wrap">
            <Link to="/#quienes" style={navBtnStyle(active("/quienes"))}>
              ¿Quiénes somos? <IconChevronDown size={10} />
            </Link>
            <div className="nav-dd">
              <div className="dd-label">La unidad</div>
              <Link to="/quienes" className="dd-item"><IconTarget size={15} /> Misión y Visión</Link>
              <Link to="/quienes#alcances" className="dd-item"><IconLayoutGrid size={15} /> Alcances</Link>
              <Link to="/quienes#proyectos" className="dd-item"><IconBriefcase size={15} /> Proyectos activos</Link>
              <div className="dd-sep" />
              <Link to="/quienes#contacto" className="dd-item"><IconMail size={15} /> Contacto</Link>
            </div>
          </div>

          {/* Repositorios dropdown */}
          <div className="nav-dd-wrap">
            <Link to="/#repositorios" style={navBtnStyle(pathname.includes("/repositorio"))}>
              Repositorios <IconChevronDown size={10} />
            </Link>
            <div className="nav-dd">
              <div className="dd-label">Disponibles</div>
              <Link to="/repositorio-productividad" className="dd-item"><IconChartBar size={15} /> Repositorio de Productividad</Link>
              <div className="dd-sep" />
              <div className="dd-label">Próximamente</div>
              <span className="dd-item" style={{ opacity: .5, cursor: "default" }}><IconDatabase size={15} /> Repositorio de Datos</span>
            </div>
          </div>

          {/* Herramientas dropdown */}
          <div className="nav-dd-wrap">
            <Link to="/#herramientas" style={navBtnStyle(active("/herramientas"))}>
              Herramientas <IconChevronDown size={10} />
            </Link>
            <div className="nav-dd">
              <div className="dd-label">Identificación</div>
              <Link to="/herramientas#orcid" className="dd-item"><IconIdBadge size={15} /> ORCID iD</Link>
              <div className="dd-sep" />
              <div className="dd-label">Publicación</div>
              <Link to="/herramientas#rutas" className="dd-item"><IconRoad size={15} /> Rutas de publicación</Link>
              <Link to="/herramientas#licencias" className="dd-item"><IconLicense size={15} /> Licencias Creative Commons</Link>
              <div className="dd-sep" />
              <div className="dd-label">Documentos</div>
              <Link to="/herramientas#manuales" className="dd-item"><IconFileDescription size={15} /> Manuales y documentos</Link>
            </div>
          </div>

          {/* Noticias dropdown */}
          <div className="nav-dd-wrap">
            <Link to="/#noticias" style={navBtnStyle(active("/noticias"))}>
              Noticias <IconChevronDown size={10} />
            </Link>
            <div className="nav-dd">
              <Link to="/noticias" className="dd-item"><IconNews size={15} /> Noticias</Link>
              <Link to="/noticias#actividades" className="dd-item"><IconCalendarEvent size={15} /> Actividades</Link>
            </div>
          </div>

          <NavLink to="/#investigadores" active={false}>Conoce tu investigador</NavLink>
        </div>
      </div>
    </nav>
  );
}

function navBtnStyle(isActive: boolean): React.CSSProperties {
  return {
    color: isActive ? "#fff" : "rgba(255,255,255,.85)",
    fontSize: 12,
    fontWeight: isActive ? 700 : 500,
    padding: isActive ? "6px 10px 4px" : "6px 10px",
    borderRadius: isActive ? 0 : 5,
    borderBottom: isActive ? "2px solid #fff" : "none",
    background: "transparent",
    cursor: "pointer",
    textDecoration: "none",
    fontFamily: "Inter, sans-serif",
    display: "flex",
    alignItems: "center",
    gap: 3,
    whiteSpace: "nowrap" as const,
    transition: "color 150ms, background 150ms",
    border: "none",
    borderBottomWidth: isActive ? 2 : 0,
    borderBottomStyle: isActive ? "solid" as const : undefined,
    borderBottomColor: isActive ? "#fff" : undefined,
  };
}

function NavLink({ to, active, children }: { to: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      style={{
        color: active ? "#fff" : "rgba(255,255,255,.85)",
        fontSize: 12,
        fontWeight: active ? 700 : 500,
        padding: active ? "6px 10px 4px" : "6px 10px",
        borderRadius: active ? 0 : 5,
        borderBottom: active ? "2px solid #fff" : "none",
        textDecoration: "none",
        whiteSpace: "nowrap",
        transition: "color 150ms, background 150ms",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {children}
    </Link>
  );
}
