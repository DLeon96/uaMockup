import { useReveal } from "../hooks/useReveal";
import { IconTarget, IconEye, IconSearch, IconBuilding, IconExchange, IconUsers, IconArrowRight, IconMail, IconPhone, IconMapPin, IconClock, IconSend } from "@tabler/icons-react";
import { Link } from "react-router";

export default function Quienes() {
  useReveal();
  return (
    <div>
      {/* Hero */}
      <section style={{ background: "#03254C", padding: "72px 0" }}>
        <div className="wrap">
          <div className="rv-l">
            <div style={{ display: "flex", gap: 6, marginBottom: 18 }}>
              <span className="tag t-bl">La Unidad</span>
              <span className="tag t-gr">Misión</span>
            </div>
            <h1 style={{ fontFamily: "Nunito, sans-serif", fontSize: 38, fontWeight: 800, color: "#fff", lineHeight: 1.15, marginBottom: 10 }}>¿Quiénes somos?</h1>
            <p style={{ fontSize: 14, color: "#A8C4E0", maxWidth: 520, lineHeight: 1.75 }}>La Unidad de Ciencia Abierta de la Universidad de Antofagasta promueve la apertura de la investigación científica para beneficio de toda la sociedad.</p>
          </div>
        </div>
      </section>

      {/* Misión y Visión */}
      <section style={{ padding: "72px 0", background: "#fff" }} id="mision">
        <div className="wrap">
          <div className="sh rv">
            <div className="line" />
            <h2>Misión y Visión</h2>
            <p>Los principios que guían la Unidad de Ciencia Abierta de la Universidad de Antofagasta.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <div className="rv" style={{ background: "#fff", border: ".5px solid #E0DED8", borderRadius: 10, padding: 28 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <div style={{ width: 42, height: 42, background: "#0C5DC5", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <IconTarget size={20} color="#fff" />
                </div>
                <h3 style={{ fontFamily: "Nunito, sans-serif", fontSize: 17, fontWeight: 700, color: "#03254C" }}>Misión</h3>
              </div>
              <p style={{ fontSize: 13, color: "#5F5E5A", lineHeight: 1.8 }}>Fomentar, desde la Unidad de Ciencia Abierta, la adopción de las prácticas de <strong style={{ color: "#0C5DC5" }}>Open Research</strong> y <strong style={{ color: "#0C5DC5" }}>Open Data</strong>, así como instaurar una cultura de ciencia abierta en la institución, la cual favorezca la divulgación del conocimiento científico generado a la comunidad universitaria y al entorno.</p>
            </div>
            <div className="rv" style={{ background: "#fff", border: ".5px solid #E0DED8", borderRadius: 10, padding: 28 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <div style={{ width: 42, height: 42, background: "#03254C", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <IconEye size={20} color="#fff" />
                </div>
                <h3 style={{ fontFamily: "Nunito, sans-serif", fontSize: 17, fontWeight: 700, color: "#03254C" }}>Visión</h3>
              </div>
              <p style={{ fontSize: 13, color: "#5F5E5A", lineHeight: 1.8 }}>Instaurar una cultura de ciencia abierta en la institución, la cual <strong style={{ color: "#0C5DC5" }}>genere acciones colaborativas</strong> entre las distintas disciplinas y potencie las actividades con el entorno.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Alcances */}
      <section style={{ padding: "72px 0", background: "#F5F5F0" }} id="alcances">
        <div className="wrap">
          <div className="sh rv">
            <div className="line" />
            <h2>Alcances</h2>
            <p>Las cuatro dimensiones de trabajo que definen el alcance de la Unidad de Ciencia Abierta.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 10 }}>
            {[
              { bg: "#E6F1FB", Icon: IconSearch, color: "#0C5DC5", titleColor: "#0C447C", descColor: "#185FA5", title: "Conocimiento científico", desc: "Aumenta la colaboración e intercambio abierto entre disciplinas, facilitando el acceso a los resultados de investigación." },
              { bg: "#E1F5EE", Icon: IconBuilding, color: "#0F6E56", titleColor: "#085041", descColor: "#0F6E56", title: "Infraestructuras abiertas", desc: "Plataformas y repositorios que facilitan el acceso y preservación del conocimiento científico generado en la UA." },
              { bg: "#FAEEDA", Icon: IconExchange, color: "#BA7517", titleColor: "#633806", descColor: "#854F0B", title: "Diálogo con otros sistemas", desc: "Reconoce la riqueza de distintos sistemas de conocimiento más allá de la ciencia occidental tradicional." },
              { bg: "#EEEDFE", Icon: IconUsers, color: "#534AB7", titleColor: "#3C3489", descColor: "#534AB7", title: "Participación social", desc: "Involucra a actores más allá de la comunidad científica, ampliando el impacto social de la investigación." },
            ].map((p, i) => (
              <div key={i} className="pillar rv" style={{ background: p.bg }}>
                <div style={{ marginBottom: 8 }}><p.Icon size={22} color={p.color} /></div>
                <div className="pillar-t" style={{ color: p.titleColor }}>{p.title}</div>
                <div className="pillar-d" style={{ color: p.descColor }}>{p.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proyectos */}
      <section style={{ padding: "72px 0", background: "#fff" }} id="proyectos">
        <div className="wrap">
          <div className="sh rv">
            <div className="line" />
            <h2>Proyectos activos</h2>
            <p>Iniciativas en curso que materializan la misión de la Unidad de Ciencia Abierta.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
            {[
              { tag: "t-bl", tagText: "Repositorio", title: "Repositorio de Productividad UA", desc: "Sistema institucional de visibilidad científica integrado con ORCID, WoS y Scopus." },
              { tag: "t-gr", tagText: "Datos FAIR", title: "Repositorio de Datos de Investigación", desc: "Plataforma de depósito con asignación de DOI y metadatos estandarizados bajo principios FAIR." },
              { tag: "t-am", tagText: "Capacitación", title: "Programa de formación en CA", desc: "Talleres, charlas y materiales para la adopción de prácticas de ciencia abierta en la UA." },
            ].map((p, i) => (
              <div key={i} className="card rv">
                <div className="card-body">
                  <span className={`tag ${p.tag}`}>{p.tagText}</span>
                  <div className="card-title">{p.title}</div>
                  <p className="card-desc">{p.desc}</p>
                  <a href="#" className="card-link">Ver proyecto <IconArrowRight size={11} /></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACTO ── */}
      <section style={{ padding: "72px 0", background: "#03254C" }} id="contacto">
        <div className="wrap">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "start" }}>
            <div className="rv-l">
              <div className="sh sh-lt">
                <div className="line line-lt" />
                <h2>Contacto</h2>
                <p>¿Tienes dudas sobre ciencia abierta, publicación en acceso abierto o el uso de herramientas? Nuestro equipo está disponible para orientarte.</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 24 }}>
                {[
                  { Icon: IconMail, label: "Correo electrónico", val: <a href="mailto:cienciaabierta@uantof.cl">cienciaabierta@uantof.cl</a> },
                  { Icon: IconPhone, label: "Teléfono", val: <a href="tel:+56526371740">(55) 2 637174</a> },
                  { Icon: IconMapPin, label: "Dirección", val: <span>Av. Angamos 601, Antofagasta<br /><span style={{ fontSize: 11, color: "#A8C4E0" }}>Universidad de Antofagasta, Chile</span></span> },
                  { Icon: IconClock, label: "Horario de atención", val: <span>Lunes a viernes<br /><span style={{ fontSize: 11, color: "#A8C4E0" }}>08:30 – 17:30 hrs.</span></span> },
                ].map((c, i) => (
                  <div key={i} className="cinfo-item rv">
                    <div className="cinfo-ico"><c.Icon size={18} /></div>
                    <div>
                      <div className="cinfo-label">{c.label}</div>
                      <div className="cinfo-val">{c.val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rv">
              <div className="cform">
                <h3><IconSend size={16} color="#4A8FE8" /> Envíanos un mensaje</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div className="form-group">
                    <label className="form-label">Nombre</label>
                    <input type="text" className="form-input" placeholder="Tu nombre" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Correo</label>
                    <input type="email" className="form-input" placeholder="tu@uantof.cl" />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Facultad / Unidad</label>
                  <input type="text" className="form-input" placeholder="Ej. Facultad de Ciencias Básicas" />
                </div>
                <div className="form-group">
                  <label className="form-label">Tema de consulta</label>
                  <select className="form-input" style={{ appearance: "none", cursor: "pointer" }}>
                    <option value="">Seleccionar tema...</option>
                    <option>ORCID iD</option>
                    <option>Publicación en acceso abierto</option>
                    <option>Repositorio institucional</option>
                    <option>Licencias Creative Commons</option>
                    <option>Datos de investigación (FAIR)</option>
                    <option>Política ANID</option>
                    <option>Otro</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Mensaje</label>
                  <textarea className="form-input" placeholder="Describe tu consulta..." />
                </div>
                <button className="btn btn-p" style={{ width: "100%", justifyContent: "center" }}>
                  <IconSend size={15} /> Enviar mensaje
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
