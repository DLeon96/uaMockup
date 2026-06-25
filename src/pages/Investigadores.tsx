import { useReveal } from "../hooks/useReveal";
import { IconUser, IconIdBadge, IconChartBar, IconVideo, IconPlayerPlay, IconPhoto, IconArrowRight, IconUsers } from "@tabler/icons-react";

const researchers = [
  { bg: "#0C5DC5", name: "Dr. [Nombre Apellido]", fac: "Fac. Ciencias Básicas", area: "Astrofísica", h: 12 },
  { bg: "#185FA5", name: "Dra. [Nombre Apellido]", fac: "Fac. Ingeniería", area: "Ingeniería de Materiales", h: 9 },
  { bg: "#03254C", name: "Dr. [Nombre Apellido]", fac: "Fac. Ciencias del Mar", area: "Ciencias Marinas", h: 14 },
  { bg: "#0C447C", name: "Dra. [Nombre Apellido]", fac: "Fac. Recursos del Mar", area: "Biotecnología Marina", h: 7 },
  { bg: "#185FA5", name: "Dr. [Nombre Apellido]", fac: "Fac. Ciencias Básicas", area: "Química Analítica", h: 11 },
  { bg: "#03254C", name: "Dra. [Nombre Apellido]", fac: "Fac. Ingeniería", area: "Minería y Geología", h: 8 },
];

const videos = [
  { bg: "#03254C", name: "Dr. [Nombre Apellido]", area: "Minería y Recursos Naturales" },
  { bg: "#185FA5", name: "Dra. [Nombre Apellido]", area: "Biotecnología" },
  { bg: "#0C447C", name: "Dr. [Nombre Apellido]", area: "Astrofísica" },
];

export default function Investigadores() {
  useReveal();
  return (
    <div>
      {/* Hero */}
      <section style={{ background: "#03254C", padding: "72px 0" }}>
        <div className="wrap">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
            <div className="rv-l">
              <span className="tag t-bl" style={{ marginBottom: 18, display: "inline-block" }}>Directorio</span>
              <h1 style={{ fontFamily: "Nunito, sans-serif", fontSize: 38, fontWeight: 800, color: "#fff", lineHeight: 1.15, marginBottom: 12 }}>Conoce a tu investigador</h1>
              <p style={{ fontSize: 14, color: "#C5D9EF", lineHeight: 1.75, maxWidth: 420, marginBottom: 28 }}>Descubre la productividad científica de los investigadores de la Universidad de Antofagasta. Cada perfil integra publicaciones, proyectos, métricas de impacto y presencia en plataformas internacionales.</p>
              <div style={{ display: "flex", gap: 12 }}>
                <a href="#directorio" className="btn btn-p"><IconUsers size={15} /> Ver directorio</a>
                <a href="#videos" className="btn btn-gd"><IconVideo size={15} /> Videos</a>
              </div>
            </div>
            <div className="rv">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[
                  { Icon: IconIdBadge, label: "ORCID vinculado", desc: "Perfil actualizado automáticamente" },
                  { Icon: IconChartBar, label: "Métricas de impacto", desc: "h-index, WoS, Scopus" },
                  { Icon: IconUsers, label: "5 facultades", desc: "Investigadores de toda la UA" },
                  { Icon: IconVideo, label: "Video perfil", desc: "Presentación del investigador" },
                ].map((f, i) => (
                  <div key={i} style={{ background: "rgba(255,255,255,.06)", border: ".5px solid rgba(255,255,255,.12)", borderRadius: 10, padding: 16 }}>
                    <div style={{ width: 36, height: 36, background: "#0C5DC5", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 10 }}>
                      <f.Icon size={18} color="#fff" />
                    </div>
                    <div style={{ fontFamily: "Nunito, sans-serif", fontSize: 12, fontWeight: 700, color: "#fff", marginBottom: 3 }}>{f.label}</div>
                    <div style={{ fontSize: 10, color: "#A8C4E0" }}>{f.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Directorio */}
      <section style={{ padding: "72px 0", background: "#F5F5F0" }} id="directorio">
        <div className="wrap">
          <div className="sh rv">
            <div className="line" />
            <h2>Directorio de investigadores</h2>
            <p>Investigadores de la Universidad de Antofagasta con perfil en Ciencia Abierta UA.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
            {researchers.map((inv, i) => (
              <div key={i} className="rv" style={{ background: "#fff", border: ".5px solid #E0DED8", borderRadius: 10, overflow: "hidden", transition: "transform 240ms, border-color 240ms", cursor: "pointer" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; (e.currentTarget as HTMLElement).style.borderColor = "#4A8FE8"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "none"; (e.currentTarget as HTMLElement).style.borderColor = "#E0DED8"; }}
              >
                <div style={{ height: 120, background: inv.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <IconUser size={40} color="rgba(255,255,255,.25)" />
                </div>
                <div style={{ padding: 16 }}>
                  <div style={{ fontFamily: "Nunito, sans-serif", fontSize: 13, fontWeight: 700, color: "#03254C", marginBottom: 2 }}>{inv.name}</div>
                  <div style={{ fontSize: 11, color: "#6B6A64", marginBottom: 4 }}>{inv.fac}</div>
                  <span className="tag t-bl" style={{ marginBottom: 10, display: "inline-block" }}>{inv.area}</span>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <a href="#" className="inv-orcid"><IconIdBadge size={11} /> ORCID</a>
                    <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 10, color: "#6B6A64" }}>
                      <IconChartBar size={11} color="#0C5DC5" /> h-index: {inv.h}
                    </div>
                  </div>
                  <a href="#" style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, fontWeight: 700, color: "#0C5DC5", textDecoration: "none", marginTop: 10 }}>
                    Ver perfil completo <IconArrowRight size={11} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Videos */}
      <section style={{ padding: "72px 0", background: "#fff" }} id="videos">
        <div className="wrap">
          <div className="sh rv">
            <div className="line" />
            <h2>Videos de investigadores</h2>
            <p>Conoce de primera mano a los investigadores de la UA: sus proyectos, áreas de trabajo y visión sobre la ciencia abierta.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
            {videos.map((v, i) => (
              <div key={i} className="video-card rv">
                <div className="video-thumb" style={{ background: v.bg, height: 160 }}>
                  <IconPhoto size={32} color="rgba(255,255,255,.2)" />
                  <div className="video-play"><IconPlayerPlay size={18} /></div>
                </div>
                <div className="video-info" style={{ padding: 14 }}>
                  <div className="video-name" style={{ fontSize: 13 }}>{v.name}</div>
                  <div className="video-area" style={{ fontSize: 11 }}>{v.area}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "60px 0", background: "#0C5DC5", textAlign: "center" }}>
        <div className="wrap rv">
          <h2 style={{ fontFamily: "Nunito, sans-serif", fontSize: 26, fontWeight: 800, color: "#fff", marginBottom: 10 }}>¿Eres investigador UA?</h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,.82)", marginBottom: 24, maxWidth: 400, margin: "0 auto 24px", lineHeight: 1.7 }}>Vincula tu perfil ORCID y aparece en el directorio de investigadores de Ciencia Abierta UA.</p>
          <a href="#" className="btn btn-w"><IconIdBadge size={15} /> Solicitar inclusión</a>
        </div>
      </section>
    </div>
  );
}
