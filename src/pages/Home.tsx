import { useEffect } from "react";
import { Link } from "react-router";
import {
  IconCompass, IconPlayerPlay, IconSearch, IconBuilding,
  IconExchange, IconUsers, IconArrowRight, IconLockOpen,
  IconSettings2, IconRecycle, IconChartBar, IconDatabase,
  IconIdBadge, IconRoad, IconLicense,
  IconFileDescription, IconWorld,
  IconNews, IconCalendar, IconEye, IconClock,
  IconPhoto, IconCircleCheck, IconExternalLink, IconVideo,
  IconPlayerPlay as IconPlay,
} from "@tabler/icons-react";
import { useReveal } from "../hooks/useReveal";
import heroCampus from "@/imports/campus_ua.jpg";

export default function Home() {
  useReveal();

  return (
    <div style={{ fontFamily: "Inter, sans-serif", color: "#1A1A18", background: "#fff" }}>

      {/* ── HERO ── */}
      <section style={{ position: "relative", background: "#0C5DC5", overflow: "hidden" }} id="inicio">
        {/* full-bleed campus photo backdrop */}
        <img
          src={heroCampus}
          alt="Campus de la Universidad de Antofagasta"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%" }}
        />
        {/* institutional-blue scrim: deeper on the left for crisp text, clearing so the campus photo shows on the right */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(8,52,110,.93) 0%, rgba(10,63,135,.78) 38%, rgba(12,93,197,.38) 62%, rgba(12,93,197,.10) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(10,63,135,.05), rgba(8,52,110,.28))" }} />
        <div className="wrap" style={{ position: "relative" }}>
          <div style={{ minHeight: 480, display: "flex", alignItems: "center", padding: "84px 0" }}>
            <div className="rv-l" style={{ maxWidth: 540 }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(74,143,232,.15)", border: "1px solid rgba(74,143,232,.42)", color: "#9BC2F0", fontSize: 11, fontWeight: 700, letterSpacing: ".6px", textTransform: "uppercase", padding: "5px 13px", borderRadius: 100, marginBottom: 22 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4A8FE8" }} /> Open Research · Open Data
              </span>
              <h1 style={{ fontFamily: "Nunito, sans-serif", fontSize: 52, fontWeight: 800, color: "#fff", lineHeight: 1.05, marginBottom: 10, letterSpacing: "-.5px" }}>
                Ciencia Abierta
              </h1>
              <p style={{ fontFamily: "Nunito, sans-serif", fontSize: 22, fontWeight: 600, color: "#DCEBFB", marginBottom: 22 }}>
                Universidad de Antofagasta
              </p>
              <p style={{ fontSize: 16, color: "#EAF3FC", lineHeight: 1.8, maxWidth: 500, marginBottom: 30 }}>
                La Ciencia Abierta representa una nueva forma de entender, producir y compartir el conocimiento, de manera más transparente, colaborativa y accesible a toda la comunidad. En este espacio encontrarás información, recursos y herramientas orientadas a promover una cultura científica abierta, inclusiva y comprometida con el bienestar social.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a href="#repositorios" className="btn btn-p"><IconCompass size={15} /> Explorar recursos</a>
                <a href="#quienes" className="btn btn-gd"><IconPlayerPlay size={15} /> ¿Qué es ciencia abierta?</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── QUIÉNES SOMOS INTRO ── */}
      <section style={{ padding: "72px 0", background: "#fff" }} id="quienes">
        <div className="wrap">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "start" }}>
            <div className="rv-l">
              <div className="sh">
                <div className="line" />
                <h2>¿Quiénes somos?</h2>
              </div>
              <p style={{ fontSize: 14, color: "#5F5E5A", lineHeight: 1.8, marginBottom: 14 }}>
                La <strong style={{ color: "#03254C" }}>Unidad de Ciencia Abierta</strong> de la Universidad de Antofagasta promueve la apertura de la investigación científica — métodos, instrumentos y datos — para beneficio de toda la sociedad. Nos presentamos como un medio capaz de articular y dinamizar las políticas de ciencia, tecnología e innovación en la región.
              </p>
              <div style={{ background: "#E6F1FB", borderLeft: "3px solid #0C5DC5", borderRadius: "0 8px 8px 0", padding: "14px 18px", margin: "16px 0 22px", fontSize: 13, color: "#0C447C", fontStyle: "italic", lineHeight: 1.7 }}>
                "La Ciencia Abierta es el movimiento que busca la apertura de la investigación científica para beneficio de toda la sociedad."
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <Link to="/quienes" className="btn btn-p btn-sm"><IconArrowRight size={13} /> Misión y Visión</Link>
                <Link to="/quienes#alcances" className="btn btn-o btn-sm">Alcances y proyectos</Link>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[
                { bg: "#E6F1FB", icon: <IconSearch size={22} color="#0C5DC5" />, title: "Conocimiento científico", titleColor: "#0A3A63", desc: "Colaboración e intercambio abierto entre disciplinas", descColor: "#0C447C" },
                { bg: "#E1F5EE", icon: <IconBuilding size={22} color="#0F6E56" />, title: "Infraestructuras abiertas", titleColor: "#063C30", desc: "Plataformas que facilitan el acceso al conocimiento", descColor: "#085041" },
                { bg: "#FAEEDA", icon: <IconExchange size={22} color="#BA7517" />, title: "Diálogo con otros sistemas", titleColor: "#4A2A05", desc: "Reconoce la riqueza de distintos sistemas de conocimiento", descColor: "#633806" },
                { bg: "#EEEDFE", icon: <IconUsers size={22} color="#534AB7" />, title: "Participación social", titleColor: "#2A2463", desc: "Más allá de la comunidad científica tradicional", descColor: "#3C3489" },
              ].map((p, i) => (
                <div key={i} className="rv pillar" style={{ background: p.bg }}>
                  <div style={{ marginBottom: 8 }}>{p.icon}</div>
                  <div className="pillar-t" style={{ color: p.titleColor }}>{p.title}</div>
                  <div className="pillar-d" style={{ color: p.descColor }}>{p.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FAIR ── */}
      <section style={{ padding: "72px 0", background: "var(--brand-grad)" }} id="fair">
        <div className="wrap">
          <div className="sh sh-lt rv">
            <div className="line line-lt" />
            <h2>Principios FAIR</h2>
            <p>Cuatro principios fundamentales para maximizar el valor de los datos de investigación. En español: <strong style={{ color: "#fff" }}>Encontrable, Accesible, Interoperable y Reutilizable.</strong></p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
            {[
              { letter: "F", name: "Encontrable", desc: "Los datos deben ser fáciles de localizar por humanos y computadoras, con metadatos ricos e identificadores persistentes.", topColor: "#378ADD", iconBg: "#0C5DC5", nameColor: "#4A8FE8", Icon: IconSearch },
              { letter: "A", name: "Accesible", desc: "Una vez encontrados, los datos deben ser recuperables mediante protocolos estandarizados, abiertos y libres.", topColor: "#1D9E75", iconBg: "#0F6E56", nameColor: "#5DCAA5", Icon: IconLockOpen },
              { letter: "I", name: "Interoperable", desc: "Los datos deben integrarse con otros y ser compatibles con distintas aplicaciones y flujos de trabajo.", topColor: "#BA7517", iconBg: "#854F0B", nameColor: "#EF9F27", Icon: IconSettings2 },
              { letter: "R", name: "Reutilizable", desc: "Los metadatos deben describir bien los datos para que puedan replicarse y combinarse en distintos contextos.", topColor: "#534AB7", iconBg: "#3C3489", nameColor: "#AFA9EC", Icon: IconRecycle },
            ].map((f) => (
              <div key={f.letter} className="fc rv" style={{ borderTop: `3px solid ${f.topColor}`, ["--fc-accent" as string]: f.topColor } as React.CSSProperties}>
                <div className="fc-ico" style={{ background: f.iconBg }}><f.Icon size={20} /></div>
                <div className="fc-l">{f.letter}</div>
                <div className="fc-n" style={{ color: f.nameColor }}>{f.name}</div>
                <p className="fc-d">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REPOSITORIOS ── */}
      <section style={{ padding: "72px 0", background: "#F5F5F0" }} id="repositorios">
        <div className="wrap">
          <div className="sh rv">
            <div className="line" />
            <h2>Repositorios</h2>
            <p>Plataformas para depositar, preservar y dar visibilidad a la producción científica de la Universidad de Antofagasta.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <div className="rep-card rv">
              <div className="rep-card-head">
                <div className="rep-icon" style={{ background: "#0C5DC5" }}><IconChartBar size={24} /></div>
                <div>
                  <div className="rep-name">Repositorio de Productividad</div>
                  <p className="rep-desc">Sistema institucional que centraliza y visibiliza la producción científica de los investigadores UA. Integra datos de ORCID, Web of Science y Scopus para generar perfiles actualizados automáticamente.</p>
                </div>
              </div>
              <div className="rep-foot">
                <span className="rep-badge badge-live"><IconCircleCheck size={11} /> Disponible</span>
                <Link to="/repositorio-productividad" className="card-link">Acceder <IconArrowRight size={11} /></Link>
              </div>
            </div>
            <div className="rep-card rv" style={{ opacity: .75 }}>
              <div className="rep-card-head">
                <div className="rep-icon" style={{ background: "#888780" }}><IconDatabase size={24} /></div>
                <div>
                  <div className="rep-name">Repositorio de Datos</div>
                  <p className="rep-desc">Plataforma de depósito y preservación de los datos de investigación generados en la UA. Almacenamiento bajo los principios FAIR con metadatos estandarizados y asignación de DOI a cada dataset.</p>
                </div>
              </div>
              <div className="rep-foot">
                <span className="rep-badge badge-soon" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><IconClock size={11} /> Próximamente</span>
                <span style={{ fontSize: 11, color: "#6B6A64" }}>En desarrollo</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HERRAMIENTAS ── */}
      <section style={{ padding: "72px 0", background: "#fff" }} id="herramientas">
        <div className="wrap">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 36 }} className="rv">
            <div className="sh" style={{ marginBottom: 0 }}>
              <div className="line" />
              <h2>Herramientas para investigadores</h2>
              <p>Recursos y plataformas disponibles para la comunidad UA.</p>
            </div>
            <Link to="/herramientas" className="btn btn-o btn-sm" style={{ flexShrink: 0 }}><IconArrowRight size={13} /> Ver todas</Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
            {[
              { bg: "#E6F1FB", Icon: IconIdBadge, color: "#0C5DC5", title: "ORCID iD", desc: "Identificador único y permanente que conecta tu historial de investigación sin importar cambios de institución o nombre.", link: "/herramientas#orcid", linkText: "Registrarse", ext: true },
              { bg: "#E1F5EE", Icon: IconRoad, color: "#0F6E56", title: "Rutas de publicación", desc: "Bronce, Verde, Dorada, Híbrida y Diamante: conoce cada alternativa para publicar en acceso abierto.", link: "/herramientas#rutas", linkText: "Explorar rutas" },
              { bg: "#FAEEDA", Icon: IconLicense, color: "#BA7517", title: "Licencias Creative Commons", desc: "Elige la licencia CC adecuada para tu obra y define los términos de uso y distribución de tu investigación.", link: "/herramientas#licencias", linkText: "Elegir licencia" },
              { bg: "#FAECE7", Icon: IconFileDescription, color: "#993C1D", title: "Manuales y documentos", desc: "Guías prácticas, políticas institucionales y documentación sobre ciencia abierta para la comunidad UA.", link: "/herramientas#manuales", linkText: "Ver documentos" },
              { bg: "#FBEAF0", Icon: IconWorld, color: "#993556", title: "Más sobre ciencia abierta", desc: "Plataformas internacionales, artículos de referencia y comunidades de práctica en Open Science.", link: "/herramientas#recursos", linkText: "Ver recursos" },
            ].map((t, i) => (
              <div key={i} className="tc rv">
                <div className="tc-ico" style={{ background: t.bg }}><t.Icon size={20} color={t.color} /></div>
                <div>
                  <div className="tc-title">{t.title}</div>
                  <p className="tc-desc">{t.desc}</p>
                  <Link to={t.link} className="tc-link">{t.linkText} {t.ext ? <IconExternalLink size={10} /> : <IconArrowRight size={10} />}</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NOTICIAS ── */}
      <section style={{ padding: "72px 0", background: "#F5F5F0" }} id="noticias">
        <div className="wrap">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }} className="rv">
            <div>
              <div className="line" />
              <h2 style={{ fontFamily: "Nunito, sans-serif", fontSize: 26, fontWeight: 800, color: "#03254C" }}>Noticias y actividades</h2>
            </div>
            <Link to="/noticias" className="btn btn-o btn-sm"><IconArrowRight size={13} /> Ver todas</Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16 }}>
            <div className="nfeat rv">
              <div className="nfeat-thumb" style={{ background: "#0C5DC5" }}><IconNews size={52} color="rgba(255,255,255,.18)" /></div>
              <div className="nfeat-body">
                <span className="tag t-am">Evento</span>
                <h3 className="nfeat-title">Semana Internacional del Acceso Abierto 2024 — UA se suma a la celebración global</h3>
                <p className="nfeat-desc">La Universidad de Antofagasta se une a la celebración anual con actividades de capacitación, charlas abiertas y presentación del nuevo repositorio institucional para la comunidad UA.</p>
                <div className="nfeat-meta">
                  <span><IconCalendar size={12} /> 21 oct 2024</span>
                  <span><IconEye size={12} /> 284 vistas</span>
                  <span><IconClock size={12} /> 4 min lectura</span>
                </div>
                <Link to="/noticias" className="card-link">Leer noticia <IconArrowRight size={11} /></Link>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { bg: "#185FA5", Icon: IconDatabase, tag: "t-pu", tagText: "Repositorio", title: "Repositorio institucional de datos UA: primeros pasos", date: "15 oct 2024" },
                { bg: "#03254C", Icon: IconIdBadge, tag: "t-pk", tagText: "ORCID", title: "Taller: registra y conecta tu ORCID iD como investigador UA", date: "10 oct 2024" },
                { bg: "#0C447C", Icon: IconFileDescription, tag: "t-co", tagText: "Política ANID", title: "Nueva política de acceso abierto ANID: lo que debes saber", date: "3 oct 2024" },
              ].map((n, i) => (
                <div key={i} className="nmini rv">
                  <div className="nmini-thumb" style={{ background: n.bg }}><n.Icon size={22} /></div>
                  <div>
                    <span className={`tag ${n.tag}`} style={{ fontSize: 9 }}>{n.tagText}</span>
                    <div className="nmini-title">{n.title}</div>
                    <div className="nmini-date"><IconCalendar size={10} /> {n.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CONOCE TU INVESTIGADOR ── */}
      <section style={{ padding: "72px 0", background: "#fff" }} id="investigadores">
        <div className="wrap">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "start" }}>
            <div className="rv-l">
              <div className="sh">
                <div className="line" />
                <h2>Conoce a tu investigador</h2>
              </div>
              <p style={{ fontSize: 14, color: "#5F5E5A", lineHeight: 1.8, marginBottom: 20 }}>
                La Universidad de Antofagasta cuenta con una comunidad científica activa en diversas disciplinas. A través de la Unidad de Ciencia Abierta, visibilizamos la producción y el impacto de nuestros investigadores mediante perfiles integrados con plataformas internacionales.
              </p>
              <p style={{ fontSize: 14, color: "#5F5E5A", lineHeight: 1.8, marginBottom: 20 }}>
                Cada perfil reúne publicaciones, proyectos de investigación financiados, métricas de citación e identificadores como ORCID — todo en un solo lugar, actualizado automáticamente.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
                {[
                  { Icon: IconIdBadge, text: "Perfil ORCID vinculado y actualizado automáticamente" },
                  { Icon: IconChartBar, text: "Métricas de citación: h-index, Web of Science, Scopus" },
                  { Icon: IconUsers, text: "Investigadores de las 5 facultades de la UA" },
                  { Icon: IconVideo, text: "Videos de presentación del investigador y su área" },
                ].map((f, i) => (
                  <div key={i} className="rv" style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 13, color: "#5F5E5A", lineHeight: 1.55 }}>
                    <div style={{ width: 28, height: 28, background: "#E6F1FB", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <f.Icon size={14} color="#0C5DC5" />
                    </div>
                    <span>{f.text}</span>
                  </div>
                ))}
              </div>
              <Link to="/investigadores" className="btn btn-p"><IconUsers size={15} /> Ver todos los investigadores</Link>
            </div>
            {/* Videos */}
            <div className="rv">
              <h3 style={{ fontFamily: "Nunito, sans-serif", fontSize: 16, fontWeight: 700, color: "#03254C", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                <IconVideo size={18} color="#0C5DC5" /> Videos de investigadores
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
                {[
                  { bg: "#03254C", name: "Dr. [Nombre Apellido]", area: "Minería y Recursos Naturales" },
                  { bg: "#185FA5", name: "Dra. [Nombre Apellido]", area: "Biotecnología" },
                  { bg: "#0C447C", name: "Dr. [Nombre Apellido]", area: "Astrofísica" },
                  { bg: "#0C5DC5", name: "Dra. [Nombre Apellido]", area: "Ciencias Marinas" },
                ].map((v, i) => (
                  <div key={i} className="video-card">
                    <div className="video-thumb" style={{ background: v.bg, height: 90 }}>
                      <IconPhoto size={24} color="rgba(255,255,255,.2)" />
                      <div className="video-play"><IconPlay size={14} /></div>
                    </div>
                    <div className="video-info">
                      <div className="video-name">{v.name}</div>
                      <div className="video-area">{v.area}</div>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/investigadores" style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 12, fontWeight: 700, color: "#0C5DC5", textDecoration: "none" }}>
                Ver todos los videos <IconArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── ENLACES DE INTERÉS ── */}
      <section style={{ padding: "72px 0", background: "#F5F5F0" }} id="enlaces">
        <div className="wrap">
          <div className="sh rv">
            <div className="line" />
            <h2>Enlaces de interés</h2>
            <p>Acá te dirigimos a los siguientes enlaces que pueden ayudarte en tu proceso investigativo, educacional o de interés.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 14 }}>
            {[
              {
                title: "Universidad de Antofagasta",
                desc: "Sitio oficial de la Universidad de Antofagasta — comunidad universitaria, programas y noticias institucionales.",
                url: "https://www.uantof.cl/",
                domain: "uantof.cl",
                tag: "t-bl", tagText: "Institución",
                grad: "linear-gradient(135deg,#0C5DC5,#03254C)",
              },
              {
                title: "Biblioteca Universidad de Antofagasta",
                desc: "Accede al catálogo bibliográfico, bases de datos, recursos digitales y servicios de la Biblioteca UA.",
                url: "https://biblioteca.uantof.cl/public/pg/index.php",
                domain: "biblioteca.uantof.cl",
                tag: "t-pu", tagText: "Biblioteca",
                grad: "linear-gradient(135deg,#534AB7,#2E2870)",
              },
              {
                title: "Centro CADEP Acacia",
                desc: "Centro de Apoyo al Desempeño Estudiantil y Pedagógico de la Universidad de Antofagasta.",
                url: "https://acacia.red/ua/",
                domain: "acacia.red",
                tag: "t-gr", tagText: "Centro",
                grad: "linear-gradient(135deg,#0F6E56,#06382C)",
              },
              {
                title: "Agencia Nacional de Investigación y Desarrollo (ANID)",
                desc: "Organismo estatal que financia y fomenta la ciencia, tecnología, conocimiento e innovación en Chile.",
                url: "https://anid.cl",
                domain: "anid.cl",
                tag: "t-am", tagText: "ANID",
                grad: "linear-gradient(135deg,#BA7517,#6B400B)",
              },
            ].map((link, i) => (
              <a
                key={i}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="rv"
                style={{ display: "flex", flexDirection: "column", background: "#fff", border: ".5px solid #E0DED8", borderRadius: 10, overflow: "hidden", textDecoration: "none", transition: "transform 240ms, border-color 240ms, box-shadow 240ms" }}
                onMouseEnter={e => { const el = e.currentTarget; el.style.transform = "translateY(-3px)"; el.style.borderColor = "#4A8FE8"; el.style.boxShadow = "0 8px 22px rgba(12,93,197,.1)"; }}
                onMouseLeave={e => { const el = e.currentTarget; el.style.transform = "none"; el.style.borderColor = "#E0DED8"; el.style.boxShadow = "none"; }}
              >
                {/* thumbnail */}
                <div style={{ position: "relative", height: 116, background: link.grad, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ position: "relative", width: 60, height: 60, background: "#fff", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 18px rgba(0,0,0,.22)" }}>
                    <IconWorld size={26} color="#B4B2A9" style={{ position: "absolute" }} />
                    <img
                      src={`https://www.google.com/s2/favicons?domain=${link.domain}&sz=128`}
                      alt=""
                      width={34}
                      height={34}
                      style={{ position: "relative", objectFit: "contain" }}
                      onError={e => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                    />
                  </div>
                  <span style={{ position: "absolute", left: 14, bottom: 12, fontSize: 10, fontWeight: 600, color: "rgba(255,255,255,.9)", background: "rgba(0,0,0,.22)", padding: "3px 8px", borderRadius: 100, backdropFilter: "blur(2px)" }}>{link.domain}</span>
                  <IconExternalLink size={15} color="rgba(255,255,255,.85)" style={{ position: "absolute", top: 12, right: 14 }} />
                </div>
                {/* body */}
                <div style={{ display: "flex", flexDirection: "column", gap: 8, padding: "16px 20px 20px" }}>
                  <span className={`tag ${link.tag}`} style={{ alignSelf: "flex-start" }}>{link.tagText}</span>
                  <div style={{ fontFamily: "Nunito, sans-serif", fontSize: 14, fontWeight: 700, color: "#03254C" }}>{link.title}</div>
                  <p style={{ fontSize: 12, color: "#5F5E5A", lineHeight: 1.65, margin: 0 }}>{link.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
