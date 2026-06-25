import { useReveal } from "../hooks/useReveal";
import { IconIdBadge, IconRoad, IconLicense, IconFileDescription, IconBuildingBank, IconWorld, IconArrowRight, IconExternalLink } from "@tabler/icons-react";
import { Link } from "react-router";

const routes = [
  { color: "#888780", title: "Ruta Bronce", titleColor: "#444441", desc: "La editorial define y otorga la licencia de acceso abierto al artículo publicado." },
  { color: "#3B6D11", title: "Ruta Verde", titleColor: "#27500A", desc: "Autoarchivo en repositorio institucional tras período de embargo editorial." },
  { color: "#BA7517", title: "Ruta Dorada", titleColor: "#633806", desc: "Publicación inmediata en revista de acceso abierto con pago de APCs." },
  { color: "#993556", title: "Ruta Híbrida", titleColor: "#72243E", desc: "Artículo en acceso abierto publicado dentro de una revista de acceso cerrado." },
  { color: "#0F6E56", title: "Ruta Diamante", titleColor: "#085041", desc: "Publicación abierta sin costo para el autor ni para el lector." },
];

export default function Herramientas() {
  useReveal();
  return (
    <div>
      {/* Hero */}
      <section style={{ background: "#03254C", padding: "72px 0" }}>
        <div className="wrap rv-l">
          <div style={{ display: "flex", gap: 6, marginBottom: 18 }}>
            <span className="tag t-bl">ORCID</span>
            <span className="tag t-am">Licencias CC</span>
            <span className="tag t-pu">Política ANID</span>
          </div>
          <h1 style={{ fontFamily: "Nunito, sans-serif", fontSize: 38, fontWeight: 800, color: "#fff", lineHeight: 1.15, marginBottom: 12 }}>Herramientas para investigadores</h1>
          <p style={{ fontSize: 14, color: "#A8C4E0", maxWidth: 520, lineHeight: 1.75 }}>Recursos, plataformas y documentación para que los investigadores de la UA puedan publicar, identificarse y gestionar su producción científica bajo estándares de ciencia abierta.</p>
        </div>
      </section>

      {/* ORCID */}
      <section style={{ padding: "72px 0", background: "#fff" }} id="orcid">
        <div className="wrap">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
            <div className="rv-l">
              <div className="sh">
                <div className="line" />
                <h2>ORCID iD</h2>
                <p>Identificador único y permanente que conecta tu historial de investigación sin importar cambios de institución o nombre.</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
                {["Vincula automáticamente tus publicaciones en WoS y Scopus", "Se integra con el Repositorio de Productividad UA", "Reconocido por ANID como identificador de investigador", "Libre y gratuito para investigadores de todo el mundo"].map((f, i) => (
                  <div key={i} className="rv" style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "#5F5E5A" }}>
                    <div style={{ width: 24, height: 24, background: "#E6F1FB", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <IconIdBadge size={13} color="#0C5DC5" />
                    </div>
                    {f}
                  </div>
                ))}
              </div>
              <a href="https://orcid.org/register" target="_blank" rel="noreferrer" className="btn btn-p"><IconExternalLink size={14} /> Registrarse en ORCID</a>
            </div>
            <div className="rv" style={{ background: "#E6F1FB", borderRadius: 12, padding: 32, textAlign: "center" }}>
              <div style={{ width: 80, height: 80, background: "#0C5DC5", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                <IconIdBadge size={40} color="#fff" />
              </div>
              <div style={{ fontFamily: "Nunito, sans-serif", fontSize: 22, fontWeight: 800, color: "#03254C", marginBottom: 6 }}>ORCID iD</div>
              <div style={{ fontFamily: "monospace", fontSize: 13, color: "#185FA5", background: "#fff", borderRadius: 6, padding: "6px 12px", display: "inline-block" }}>0000-0000-0000-0000</div>
            </div>
          </div>
        </div>
      </section>

      {/* Rutas */}
      <section style={{ padding: "72px 0", background: "#F5F5F0" }} id="rutas">
        <div className="wrap">
          <div className="sh rv">
            <div className="line" />
            <h2>Rutas de publicación</h2>
            <p>Las rutas de Acceso Abierto describen las formas en que los investigadores pueden publicar su trabajo disponible de forma libre y sin restricciones.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 10 }}>
            {routes.map((r, i) => (
              <div key={i} className="rc rv" style={{ borderTop: `3px solid ${r.color}` }}>
                <div className="rc-t" style={{ color: r.titleColor }}>{r.title}</div>
                <p className="rc-d">{r.desc}</p>
                <button className="rc-btn" style={{ background: r.color }}>Ver más</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Licencias */}
      <section style={{ padding: "72px 0", background: "#fff" }} id="licencias">
        <div className="wrap">
          <div className="sh rv">
            <div className="line" />
            <h2>Licencias Creative Commons</h2>
            <p>Elige la licencia CC adecuada para tu obra y define los términos de uso y distribución de tu investigación.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
            {[
              { name: "CC BY", desc: "Atribución. La más permisiva. Permite uso comercial y obras derivadas.", color: "#0C5DC5" },
              { name: "CC BY-SA", desc: "Atribución-CompartirIgual. Las obras derivadas deben usar la misma licencia.", color: "#185FA5" },
              { name: "CC BY-NC", desc: "Atribución-NoComercial. No permite uso comercial.", color: "#3B6D11" },
              { name: "CC BY-ND", desc: "Atribución-SinDerivadas. No permite obras derivadas.", color: "#BA7517" },
              { name: "CC BY-NC-SA", desc: "No comercial y las obras derivadas usan la misma licencia.", color: "#993556" },
              { name: "CC BY-NC-ND", desc: "La más restrictiva dentro de CC. Solo permite redistribución no comercial.", color: "#0F6E56" },
            ].map((l, i) => (
              <div key={i} className="rv" style={{ background: "#fff", border: ".5px solid #E0DED8", borderRadius: 10, padding: 18 }}>
                <div style={{ display: "inline-block", background: l.color, color: "#fff", fontFamily: "Nunito, sans-serif", fontSize: 12, fontWeight: 800, borderRadius: 4, padding: "4px 10px", marginBottom: 10 }}>{l.name}</div>
                <p style={{ fontSize: 12, color: "#5F5E5A", lineHeight: 1.6 }}>{l.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Manuales */}
      <section style={{ padding: "72px 0", background: "#F5F5F0" }} id="manuales">
        <div className="wrap">
          <div className="sh rv">
            <div className="line" />
            <h2>Manuales y documentos</h2>
            <p>Guías prácticas y documentación sobre ciencia abierta para la comunidad UA.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {["Guía de inicio en ciencia abierta", "Manual ORCID para investigadores UA", "Cómo elegir una licencia Creative Commons", "Política institucional de acceso abierto UA"].map((doc, i) => (
              <div key={i} className="rv" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#fff", border: ".5px solid #E0DED8", borderRadius: 8, padding: "14px 18px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <IconFileDescription size={16} color="#0C5DC5" />
                  <span style={{ fontSize: 13, color: "#03254C", fontWeight: 500 }}>{doc}</span>
                </div>
                <a href="#" style={{ color: "#0C5DC5" }}><IconArrowRight size={14} /></a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recursos internacionales */}
      <section style={{ padding: "72px 0", background: "#fff" }} id="recursos">
        <div className="wrap">
          <div className="sh rv">
            <div className="line" />
            <h2>Más sobre ciencia abierta</h2>
            <p>Plataformas internacionales de referencia en Open Science.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
            {[
              { title: "OpenAIRE", desc: "Infraestructura europea de acceso abierto y datos de investigación.", url: "https://www.openaire.eu" },
              { title: "SPARC", desc: "Alianza mundial por la apertura de la investigación y la educación.", url: "https://sparcopen.org" },
              { title: "UNESCO Open Science", desc: "Marco global de recomendaciones UNESCO sobre ciencia abierta 2021.", url: "https://www.unesco.org/en/open-science" },
            ].map((r, i) => (
              <div key={i} className="tc rv">
                <div className="tc-ico" style={{ background: "#FBEAF0" }}><IconWorld size={20} color="#993556" /></div>
                <div>
                  <div className="tc-title">{r.title}</div>
                  <p className="tc-desc">{r.desc}</p>
                  <a href={r.url} target="_blank" rel="noreferrer" className="tc-link">Visitar <IconExternalLink size={10} /></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
