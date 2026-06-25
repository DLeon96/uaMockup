import { useReveal } from "../hooks/useReveal";
import { IconChartBar, IconIdBadge, IconSearch, IconExternalLink, IconArrowRight, IconCircleCheck, IconUsers, IconFileText } from "@tabler/icons-react";
import { Link } from "react-router";

export default function RepositorioProductividad() {
  useReveal();
  return (
    <div>
      {/* Hero */}
      <section style={{ background: "#03254C", padding: "72px 0" }}>
        <div className="wrap">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}>
            <div className="rv-l">
              <span className="tag t-gr" style={{ marginBottom: 18, display: "inline-block" }}>Disponible</span>
              <h1 style={{ fontFamily: "Nunito, sans-serif", fontSize: 36, fontWeight: 800, color: "#fff", lineHeight: 1.15, marginBottom: 12 }}>Repositorio de<br />Productividad UA</h1>
              <p style={{ fontSize: 14, color: "#C5D9EF", lineHeight: 1.75, maxWidth: 400, marginBottom: 28 }}>Sistema institucional que centraliza y visibiliza la producción científica de los investigadores UA. Integra datos de ORCID, Web of Science y Scopus para generar perfiles actualizados automáticamente.</p>
              <div style={{ display: "flex", gap: 12 }}>
                <a href="#" className="btn btn-p"><IconExternalLink size={15} /> Acceder al repositorio</a>
                <a href="#como-funciona" className="btn btn-gd">¿Cómo funciona?</a>
              </div>
            </div>
            <div className="rv">
              <div style={{ background: "rgba(255,255,255,.05)", border: "1.5px dashed rgba(255,255,255,.18)", borderRadius: 12, height: 300, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, color: "rgba(255,255,255,.22)", fontSize: 11, fontWeight: 600, textAlign: "center", padding: 20 }}>
                <IconChartBar size={48} />
                <span>CAPTURA — Dashboard<br />Repositorio de Productividad</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: "#185FA5", padding: "28px 0" }}>
        <div className="wrap">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", textAlign: "center" }}>
            {[{ v: "+120", l: "Investigadores" }, { v: "+800", l: "Publicaciones" }, { v: "5", l: "Facultades" }, { v: "ORCID + WoS + Scopus", l: "Fuentes integradas" }].map((s, i) => (
              <div key={i} style={{ padding: "16px 24px", borderLeft: i > 0 ? ".5px solid rgba(255,255,255,.2)" : "none" }}>
                <strong style={{ display: "block", fontFamily: "Nunito, sans-serif", fontSize: 24, fontWeight: 800, color: "#fff" }}>{s.v}</strong>
                <span style={{ fontSize: 11, color: "rgba(255,255,255,.75)", marginTop: 3, display: "block" }}>{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section style={{ padding: "72px 0", background: "#fff" }} id="como-funciona">
        <div className="wrap">
          <div className="sh rv">
            <div className="line" />
            <h2>¿Cómo funciona?</h2>
            <p>El repositorio integra automáticamente la información de las principales plataformas científicas internacionales.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
            {[
              { bg: "#E6F1FB", Icon: IconIdBadge, color: "#0C5DC5", title: "1. Vincula tu ORCID iD", desc: "Conecta tu identificador ORCID para sincronizar automáticamente tu producción científica registrada." },
              { bg: "#E1F5EE", Icon: IconSearch, color: "#0F6E56", title: "2. Indexación automática", desc: "El sistema extrae tus publicaciones desde Web of Science, Scopus y otras fuentes de forma periódica." },
              { bg: "#FAEEDA", Icon: IconChartBar, color: "#BA7517", title: "3. Perfil actualizado", desc: "Tu perfil de investigador se actualiza con métricas, h-index, citas y proyectos activos." },
            ].map((s, i) => (
              <div key={i} className="tc rv">
                <div className="tc-ico" style={{ background: s.bg }}><s.Icon size={20} color={s.color} /></div>
                <div>
                  <div className="tc-title">{s.title}</div>
                  <p className="tc-desc">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: "72px 0", background: "#F5F5F0" }}>
        <div className="wrap">
          <div className="sh rv">
            <div className="line" />
            <h2>Características</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12 }}>
            {[
              "Perfiles actualizados automáticamente desde ORCID, WoS y Scopus",
              "Métricas de impacto: h-index, citas, factor de impacto",
              "Visualización de publicaciones por año, área y tipo",
              "Integración con proyectos de investigación financiados por ANID",
              "Búsqueda y filtrado avanzado por facultad, área temática o autor",
              "Acceso público a los perfiles sin registro previo",
            ].map((f, i) => (
              <div key={i} className="rv" style={{ display: "flex", alignItems: "center", gap: 10, background: "#fff", border: ".5px solid #E0DED8", borderRadius: 8, padding: "14px 16px" }}>
                <IconCircleCheck size={16} color="#0C5DC5" style={{ flexShrink: 0 }} />
                <span style={{ fontSize: 13, color: "#5F5E5A" }}>{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "60px 0", background: "#0C5DC5", textAlign: "center" }}>
        <div className="wrap rv">
          <h2 style={{ fontFamily: "Nunito, sans-serif", fontSize: 28, fontWeight: 800, color: "#fff", marginBottom: 10 }}>¿Eres investigador UA?</h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,.82)", marginBottom: 28, maxWidth: 420, margin: "0 auto 28px", lineHeight: 1.7 }}>Vincula tu ORCID iD y comienza a visibilizar tu producción científica automáticamente.</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <a href="#" className="btn btn-w"><IconIdBadge size={15} /> Conectar ORCID</a>
            <Link to="/herramientas#orcid" className="btn btn-gd"><IconArrowRight size={15} /> ¿Qué es ORCID?</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
