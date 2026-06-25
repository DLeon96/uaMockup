import { useReveal } from "../hooks/useReveal";
import { IconCalendar, IconEye, IconClock, IconArrowRight, IconNews, IconDatabase, IconIdBadge, IconFileDescription } from "@tabler/icons-react";

const newsItems = [
  { tag: "t-am", tagText: "Evento", title: "Semana Internacional del Acceso Abierto 2024 — UA se suma a la celebración global", desc: "La Universidad de Antofagasta se une a la celebración anual con actividades de capacitación, charlas abiertas y presentación del nuevo repositorio institucional para la comunidad UA.", date: "21 oct 2024", views: "284 vistas", time: "4 min lectura", Icon: IconNews, iconBg: "#0C5DC5" },
  { tag: "t-pu", tagText: "Repositorio", title: "Repositorio institucional de datos UA: primeros pasos hacia la apertura científica", desc: "La Unidad de Ciencia Abierta presentó los avances del repositorio institucional de datos, con más de 200 datasets registrados bajo estándares FAIR.", date: "15 oct 2024", views: "127 vistas", time: "3 min lectura", Icon: IconDatabase, iconBg: "#185FA5" },
  { tag: "t-pk", tagText: "ORCID", title: "Taller: registra y conecta tu ORCID iD como investigador UA", desc: "Más de 40 investigadores participaron en el taller práctico de vinculación ORCID organizado por la Unidad de Ciencia Abierta de la UA.", date: "10 oct 2024", views: "89 vistas", time: "2 min lectura", Icon: IconIdBadge, iconBg: "#03254C" },
  { tag: "t-co", tagText: "Política ANID", title: "Nueva política de acceso abierto ANID: lo que debes saber", desc: "ANID actualizó sus requisitos de acceso abierto para proyectos financiados. Te explicamos los plazos y condiciones que aplican desde 2024.", date: "3 oct 2024", views: "312 vistas", time: "5 min lectura", Icon: IconFileDescription, iconBg: "#0C447C" },
];

export default function Noticias() {
  useReveal();
  return (
    <div>
      {/* Hero */}
      <section style={{ background: "#03254C", padding: "72px 0" }}>
        <div className="wrap rv-l">
          <div className="line line-lt" style={{ marginBottom: 18 }} />
          <h1 style={{ fontFamily: "Nunito, sans-serif", fontSize: 38, fontWeight: 800, color: "#fff", lineHeight: 1.15, marginBottom: 12 }}>Noticias y actividades</h1>
          <p style={{ fontSize: 14, color: "#A8C4E0", maxWidth: 480, lineHeight: 1.75 }}>Mantente informado sobre las últimas novedades, eventos y actividades de la Unidad de Ciencia Abierta de la UA.</p>
        </div>
      </section>

      {/* Filter tags */}
      <section style={{ background: "#F5F5F0", padding: "20px 0", borderBottom: "1px solid #E0DED8" }}>
        <div className="wrap" style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          <span style={{ fontSize: 11, color: "#6B6A64", fontWeight: 600, marginRight: 4 }}>Filtrar por:</span>
          {[{ cls: "t-am", text: "Eventos" }, { cls: "t-pu", text: "Repositorio" }, { cls: "t-pk", text: "ORCID" }, { cls: "t-co", text: "Política ANID" }, { cls: "t-bl", text: "Open Science" }].map(f => (
            <span key={f.text} className={`tag ${f.cls}`} style={{ cursor: "pointer" }}>{f.text}</span>
          ))}
        </div>
      </section>

      {/* News grid */}
      <section style={{ padding: "72px 0", background: "#F5F5F0" }}>
        <div className="wrap">
          {/* Featured */}
          <div className="nfeat rv" style={{ marginBottom: 24 }}>
            <div className="nfeat-thumb" style={{ background: "#0C5DC5" }}><IconNews size={52} color="rgba(255,255,255,.18)" /></div>
            <div className="nfeat-body">
              <span className="tag t-am">Evento destacado</span>
              <h2 className="nfeat-title">{newsItems[0].title}</h2>
              <p className="nfeat-desc">{newsItems[0].desc}</p>
              <div className="nfeat-meta">
                <span><IconCalendar size={12} /> {newsItems[0].date}</span>
                <span><IconEye size={12} /> {newsItems[0].views}</span>
                <span><IconClock size={12} /> {newsItems[0].time}</span>
              </div>
              <a href="#" className="card-link">Leer noticia completa <IconArrowRight size={11} /></a>
            </div>
          </div>

          {/* Rest */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
            {newsItems.slice(1).map((n, i) => (
              <div key={i} className="card rv">
                <div style={{ height: 120, display: "flex", alignItems: "center", justifyContent: "center", background: n.iconBg }}>
                  <n.Icon size={40} color="rgba(255,255,255,.25)" />
                </div>
                <div className="card-body">
                  <span className={`tag ${n.tag}`}>{n.tagText}</span>
                  <div className="card-title">{n.title}</div>
                  <p className="card-desc">{n.desc}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 10 }}>
                    <span style={{ fontSize: 10, color: "#6B6A64", display: "flex", alignItems: "center", gap: 3 }}><IconCalendar size={10} /> {n.date}</span>
                    <span style={{ fontSize: 10, color: "#6B6A64", display: "flex", alignItems: "center", gap: 3 }}><IconClock size={10} /> {n.time}</span>
                  </div>
                  <a href="#" className="card-link">Leer más <IconArrowRight size={11} /></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section style={{ padding: "60px 0", background: "#03254C", textAlign: "center" }}>
        <div className="wrap rv">
          <h2 style={{ fontFamily: "Nunito, sans-serif", fontSize: 26, fontWeight: 800, color: "#fff", marginBottom: 10 }}>Mantente informado</h2>
          <p style={{ fontSize: 14, color: "#A8C4E0", marginBottom: 24, maxWidth: 400, margin: "0 auto 24px", lineHeight: 1.7 }}>Recibe en tu correo las últimas noticias sobre ciencia abierta en la UA.</p>
          <div style={{ display: "flex", gap: 0, maxWidth: 400, margin: "0 auto", borderRadius: 6, overflow: "hidden" }}>
            <input type="email" placeholder="tu@uantof.cl" style={{ flex: 1, background: "rgba(255,255,255,.1)", border: "none", padding: "11px 16px", fontSize: 13, color: "#fff", outline: "none", fontFamily: "Inter, sans-serif" }} />
            <button className="btn btn-p" style={{ borderRadius: 0, flexShrink: 0 }}>Suscribirme</button>
          </div>
        </div>
      </section>
    </div>
  );
}
