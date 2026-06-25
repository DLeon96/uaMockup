import { useRef, useState, useCallback, useEffect } from "react";
import {
  Search, Unlock, Settings2, RotateCcw, Database, BookOpen,
  Users, Globe, ArrowRight, ExternalLink, Compass, BadgeCheck,
} from "lucide-react";

// ── Particle Button ──────────────────────────────────────────────────────────
interface Particle {
  id: number; x: number; y: number;
  vx: number; vy: number; size: number; color: string; life: number;
}
const PCOLS = ["#0C5DC5","#4A8FE8","#E6F1FB","#185FA5","#ffffff"];

function ParticleButton() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const hovering = useRef(false);
  const mouse = useRef({ x: 0, y: 0 });
  const pid = useRef(0);

  const spawn = useCallback((x: number, y: number) => {
    const next: Particle[] = Array.from({ length: 4 }, () => {
      const a = Math.random() * Math.PI * 2;
      const s = 0.8 + Math.random() * 2;
      return { id: pid.current++, x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 1.2, size: 3 + Math.random() * 5, color: PCOLS[Math.floor(Math.random() * PCOLS.length)], life: 1 };
    });
    setParticles(p => [...p.slice(-60), ...next]);
  }, []);

  const tick = useCallback(() => {
    setParticles(p => p.map(pt => ({ ...pt, x: pt.x + pt.vx, y: pt.y + pt.vy, vy: pt.vy + 0.05, life: pt.life - 0.025 })).filter(pt => pt.life > 0));
    if (hovering.current) spawn(mouse.current.x, mouse.current.y);
    rafRef.current = requestAnimationFrame(tick);
  }, [spawn]);

  const onEnter = () => { hovering.current = true; rafRef.current = requestAnimationFrame(tick); };
  const onLeave = () => { hovering.current = false; cancelAnimationFrame(rafRef.current); setTimeout(() => setParticles([]), 800); };
  const onMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const r = containerRef.current.getBoundingClientRect();
    mouse.current = { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  return (
    <div ref={containerRef} className="relative inline-block" onMouseEnter={onEnter} onMouseLeave={onLeave} onMouseMove={onMove}>
      <svg className="absolute inset-0 pointer-events-none overflow-visible" style={{ width: "100%", height: "100%", zIndex: 10 }}>
        {particles.map(p => <circle key={p.id} cx={p.x} cy={p.y} r={p.size * p.life} fill={p.color} opacity={p.life * 0.9} />)}
      </svg>
      <button
        className="relative z-20 flex items-center gap-2 font-semibold text-xs"
        style={{ fontFamily: "Inter, sans-serif", background: "#0C5DC5", color: "#fff", border: "none", borderRadius: "6px", padding: "9px 18px", cursor: "pointer" }}
        onMouseDown={e => { (e.currentTarget as HTMLButtonElement).style.opacity = "0.85"; }}
        onMouseUp={e => { (e.currentTarget as HTMLButtonElement).style.opacity = "1"; }}
      >
        <Compass size={13} /> Interactuar
      </button>
    </div>
  );
}

function DSLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "9px", fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase" as const, color: "#888780", marginBottom: "12px", fontFamily: "Inter, sans-serif" }}>
      {children}
      <span style={{ flex: 1, height: "1px", background: "#EBEBEB", display: "block" }} />
    </div>
  );
}

const colorRows = [
  { label: "Primarios UA — Pantone 2935 C familia", cols: 5, swatches: [
    { name: "UA Dark", hex: "#03254C", nameColor: "#A8C4E0", hexColor: "#A8C4E0", h: 64 },
    { name: "UA Blue", hex: "#0C5DC5", nameColor: "#fff", hexColor: "rgba(255,255,255,0.7)", h: 64 },
    { name: "UA Blue Mid", hex: "#185FA5", nameColor: "#fff", hexColor: "rgba(255,255,255,0.7)", h: 64 },
    { name: "UA Blue Light", hex: "#4A8FE8", nameColor: "#03254C", hexColor: "#03254C", h: 64 },
    { name: "UA Blue Tint", hex: "#E6F1FB", nameColor: "#0C447C", hexColor: "#185FA5", border: "#B5D4F4", h: 64 },
  ]},
  { label: "Neutros", cols: 6, swatches: [
    { name: "White", hex: "#FFFFFF", nameColor: "#444441", hexColor: "#888780", border: "#E0DED8", h: 44 },
    { name: "Surface", hex: "#F5F5F0", nameColor: "#444441", hexColor: "#888780", border: "#E0DED8", h: 44 },
    { name: "Border", hex: "#E0DED8", nameColor: "#444441", hexColor: "#5F5E5A", h: 44 },
    { name: "Gray Mid", hex: "#B4B2A9", nameColor: "#fff", hexColor: "rgba(255,255,255,0.7)", h: 44 },
    { name: "Gray Dark", hex: "#444441", nameColor: "#fff", hexColor: "rgba(255,255,255,0.7)", h: 44 },
    { name: "Text", hex: "#1A1A18", nameColor: "#fff", hexColor: "rgba(255,255,255,0.5)", h: 44 },
  ]},
  { label: "Colores semánticos — Rutas de publicación", cols: 5, swatches: [
    { name: "Bronce", hex: "#888780", nameColor: "#fff", hexColor: "rgba(255,255,255,0.7)", h: 40 },
    { name: "Verde", hex: "#3B6D11", nameColor: "#fff", hexColor: "rgba(255,255,255,0.7)", h: 40 },
    { name: "Dorada", hex: "#BA7517", nameColor: "#fff", hexColor: "rgba(255,255,255,0.7)", h: 40 },
    { name: "Híbrida", hex: "#993556", nameColor: "#fff", hexColor: "rgba(255,255,255,0.7)", h: 40 },
    { name: "Diamante", hex: "#0F6E56", nameColor: "#fff", hexColor: "rgba(255,255,255,0.7)", h: 40 },
  ]},
];

function ColorSection() {
  return (
    <div style={{ padding: "20px 24px", borderBottom: "1px solid #EBEBEB" }}>
      <DSLabel>01 — Paleta de color</DSLabel>
      {colorRows.map((row) => (
        <div key={row.label} style={{ marginBottom: 16 }}>
          <div style={{ fontSize: "10px", fontWeight: 700, color: "#444441", marginBottom: "8px", fontFamily: "Inter, sans-serif" }}>{row.label}</div>
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${row.cols},1fr)`, gap: "6px" }}>
            {row.swatches.map(s => (
              <div key={s.name} style={{ background: s.hex, border: s.border ? `1px solid ${s.border}` : "none", borderRadius: 6, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 8, minHeight: s.h }}>
                <div style={{ fontSize: 9, fontWeight: 700, color: s.nameColor }}>{s.name}</div>
                <div style={{ fontSize: 8, opacity: 0.75, color: s.hexColor, marginTop: 1 }}>{s.hex}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const typeRows = [
  { style: "H1 / Hero Title", sample: "Ciencia Abierta UA", fs: 26, fw: 700, color: "#03254C", specs: "26px · 700\nLH 1.2", uso: "Hero", bg: "#fff" },
  { style: "H2 / Section Title", sample: "¿Qué es la Ciencia Abierta?", fs: 18, fw: 700, color: "#03254C", specs: "18px · 700\nLH 1.3", uso: "Sección", bg: "#FAFAF8" },
  { style: "H3 / Card Title", sample: "Repositorio institucional", fs: 14, fw: 700, color: "#03254C", specs: "14px · 700\nLH 1.4", uso: "Card", bg: "#fff" },
  { style: "Body / Regular", sample: "La Ciencia Abierta es el movimiento que busca la apertura de la investigación científica para beneficio de la sociedad.", fs: 13, fw: 400, color: "#444441", specs: "13px · 400\nLH 1.7", uso: "Cuerpo", bg: "#FAFAF8" },
  { style: "Body / Small", sample: "Apoyo en la gestión, indexación y visibilidad de las revistas de la UA.", fs: 11, fw: 400, color: "#5F5E5A", specs: "11px · 400\nLH 1.65", uso: "Descripción", bg: "#fff" },
  { style: "Label / Tag", sample: "ACCESO ABIERTO", fs: 10, fw: 700, color: "#0C447C", specs: "10px · 700\nUC · LS 0.5", uso: "Badge", bg: "#FAFAF8", upper: true, ls: "0.5px" },
  { style: "Caption / Meta", sample: "21 oct 2024 · Ciencia Abierta UA · 4 min", fs: 10, fw: 400, color: "#888780", specs: "10px · 400\nLH 1.5", uso: "Meta info", bg: "#fff" },
  { style: "Nav Item", sample: "¿Quiénes somos?", fs: 12, fw: 500, color: "#03254C", specs: "12px · 500\nLH 1.0", uso: "Navbar", bg: "#FAFAF8" },
];

function TypographySection() {
  return (
    <div style={{ padding: "20px 24px", borderBottom: "1px solid #EBEBEB" }}>
      <DSLabel>02 — Tipografía</DSLabel>
      <div style={{ border: "1px solid #EBEBEB", borderRadius: 8, overflow: "hidden" }}>
        <div style={{ background: "#F5F5F0", padding: "6px 12px", display: "grid", gridTemplateColumns: "160px 1fr 80px 60px", gap: 8 }}>
          {["Estilo","Muestra","Specs","Uso"].map(h => (
            <div key={h} style={{ fontSize: 9, fontWeight: 700, color: "#888780", textTransform: "uppercase" as const, fontFamily: "Inter, sans-serif" }}>{h}</div>
          ))}
        </div>
        {typeRows.map((row, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "160px 1fr 80px 60px", padding: "10px 12px", background: row.bg, borderTop: "1px solid #F5F5F0" }}>
            <div style={{ fontSize: 9, color: "#888780", fontFamily: "monospace", display: "flex", alignItems: "center" }}>{row.style}</div>
            <div style={{ fontSize: row.fs, fontWeight: row.fw, color: row.color, fontFamily: "Nunito, sans-serif", textTransform: row.upper ? "uppercase" as const : "none" as const, letterSpacing: row.ls ?? "normal", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" as const, display: "flex", alignItems: "center" }}>{row.sample}</div>
            <div style={{ fontSize: 9, color: "#888780", fontFamily: "monospace", lineHeight: 1.6, whiteSpace: "pre-line" as const, display: "flex", alignItems: "center" }}>{row.specs}</div>
            <div style={{ fontSize: 9, color: "#0C5DC5", display: "flex", alignItems: "center" }}>{row.uso}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const spacing = [4,8,12,16,24,32,48,64];
const spTokens = ["xs","sm","md","lg","xl","2xl","3xl","4xl"];

function SpacingSection() {
  return (
    <div style={{ padding: "20px 24px", borderBottom: "1px solid #EBEBEB" }}>
      <DSLabel>03 — Sistema de espaciado · Base 4px</DSLabel>
      <div style={{ display: "flex", gap: 12, alignItems: "flex-end", flexWrap: "wrap" }}>
        {spacing.map((v, i) => (
          <div key={v} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, width: 28 }}>
            <div style={{ background: "#0C5DC5", borderRadius: 2, width: "100%", height: v }} />
            <div style={{ fontSize: 9, color: "#888780", fontFamily: "monospace" }}>{v}</div>
            <div style={{ fontSize: 8, color: "#B4B2A9" }}>{spTokens[i]}</div>
          </div>
        ))}
        <div style={{ flex: 1, background: "#F5F5F0", borderRadius: 6, padding: "10px 12px", marginLeft: 8 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: "#444441", marginBottom: 6, fontFamily: "Inter, sans-serif" }}>Padding de secciones</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4, fontSize: 10, color: "#5F5E5A", fontFamily: "Inter, sans-serif" }}>
            <div>Sección vertical: <span style={{ color: "#0C5DC5", fontWeight: 600, fontFamily: "monospace" }}>48px T/B</span></div>
            <div>Sección horizontal: <span style={{ color: "#0C5DC5", fontWeight: 600, fontFamily: "monospace" }}>24px L/R</span></div>
            <div>Card interno: <span style={{ color: "#0C5DC5", fontWeight: 600, fontFamily: "monospace" }}>16–20px</span></div>
            <div>Gap de grilla: <span style={{ color: "#0C5DC5", fontWeight: 600, fontFamily: "monospace" }}>12–16px</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function GridRadiusSection() {
  const radii = [{ r: "4px", label: "sm · Tags" },{ r: "8px", label: "md · Íconos" },{ r: "10px", label: "lg · Cards" },{ r: "6px", label: "btn · Botones" },{ r: "20px", label: "99px · Pills" }];
  const chips = ["12col = full width","8+4 = hero / sidebar","6+6 = 2 columnas","4+4+4 = 3 columnas","3×4 = FAIR / 5 rutas","Gutter: 24px · Margin: 80px"];
  return (
    <div style={{ padding: "20px 24px", borderBottom: "1px solid #EBEBEB" }}>
      <DSLabel>04 — Grilla · 1280px max-width · 12 columnas</DSLabel>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(12,1fr)", gap: 4, marginBottom: 12 }}>
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} style={{ background: "rgba(12,93,197,.06)", border: "1px dashed rgba(12,93,197,.25)", borderRadius: 2, height: 32, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: "#185FA5", fontWeight: 600, fontFamily: "Inter, sans-serif" }}>{i+1}</div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
        {chips.map(c => <div key={c} style={{ background: "#E6F1FB", border: "1px dashed #4A8FE8", borderRadius: 3, padding: "5px 10px", fontSize: 10, color: "#0C447C", fontFamily: "Inter, sans-serif" }}>{c}</div>)}
      </div>
      <DSLabel>Border radius tokens</DSLabel>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        {radii.map(r => (
          <div key={r.r} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div style={{ width: 40, height: 40, background: "#E6F1FB", border: "1.5px solid #85B7EB", borderRadius: r.r, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 9, color: "#185FA5", fontWeight: 700, fontFamily: "monospace" }}>{r.r === "20px" ? "pill" : parseInt(r.r)}</span>
            </div>
            <div style={{ fontSize: 9, color: "#888780", fontFamily: "monospace", textAlign: "center" }}>{r.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const fair = [
  { letter: "F", label: "Encontrable", desc: "Metadatos ricos y persistentes para localización.", top: "#378ADD", iconBg: "#0C5DC5", labelColor: "#4A8FE8", Icon: Search },
  { letter: "A", label: "Accesible", desc: "Recuperable mediante protocolos abiertos.", top: "#1D9E75", iconBg: "#0F6E56", labelColor: "#5DCAA5", Icon: Unlock },
  { letter: "I", label: "Interoperable", desc: "Compatible con distintos sistemas y flujos.", top: "#BA7517", iconBg: "#854F0B", labelColor: "#EF9F27", Icon: Settings2 },
  { letter: "R", label: "Reutilizable", desc: "Datos bien descritos para replicación.", top: "#534AB7", iconBg: "#3C3489", labelColor: "#AFA9EC", Icon: RotateCcw },
];

const tags = [
  { label: "Acceso Abierto", bg: "#E6F1FB", color: "#0C447C" },
  { label: "Datos Abiertos", bg: "#E1F5EE", color: "#085041" },
  { label: "Evento", bg: "#FAEEDA", color: "#633806" },
  { label: "Repositorio", bg: "#EEEDFE", color: "#3C3489" },
  { label: "ORCID", bg: "#FBEAF0", color: "#72243E" },
  { label: "Política ANID", bg: "#FAECE7", color: "#712B13" },
];

function ComponentsSection() {
  return (
    <div style={{ padding: "20px 24px" }}>
      <DSLabel>05 — Componentes UI</DSLabel>

      <div style={{ fontSize: 10, fontWeight: 700, color: "#444441", marginBottom: 10, fontFamily: "Inter, sans-serif" }}>Botones — variantes</div>
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", marginBottom: 16, padding: 16, background: "#F5F5F0", borderRadius: 8 }}>
        <button style={{ background: "#0C5DC5", color: "#fff", border: "none", borderRadius: 6, padding: "10px 20px", fontSize: 12, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 5, fontFamily: "Inter, sans-serif" }}><Compass size={13} /> Primary</button>
        <button style={{ background: "transparent", color: "#0C5DC5", border: "1.5px solid #0C5DC5", borderRadius: 6, padding: "9px 18px", fontSize: 12, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 5, fontFamily: "Inter, sans-serif" }}><ArrowRight size={13} /> Secondary</button>
        <button style={{ background: "#03254C", color: "#fff", border: "none", borderRadius: 6, padding: "10px 20px", fontSize: 12, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 5, fontFamily: "Inter, sans-serif" }}><Users size={13} /> Dark</button>
        <button style={{ background: "rgba(255,255,255,.12)", color: "#03254C", border: "1px solid #B4B2A9", borderRadius: 6, padding: "9px 18px", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>Ghost</button>
      </div>

      <div style={{ fontSize: 10, fontWeight: 700, color: "#444441", marginBottom: 10, fontFamily: "Inter, sans-serif" }}>Tags / Badges</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
        {tags.map(t => <span key={t.label} style={{ background: t.bg, color: t.color, fontSize: 10, fontWeight: 700, padding: "3px 9px", borderRadius: 4, textTransform: "uppercase" as const, letterSpacing: ".4px", fontFamily: "Inter, sans-serif" }}>{t.label}</span>)}
      </div>

      <div style={{ fontSize: 10, fontWeight: 700, color: "#444441", marginBottom: 10, fontFamily: "Inter, sans-serif" }}>Section accent — patrón de cabecera</div>
      <div style={{ display: "flex", gap: 24, marginBottom: 16, flexWrap: "wrap" }}>
        <div style={{ padding: "12px 16px", background: "#F5F5F0", borderRadius: 8, flex: 1, minWidth: 160 }}>
          <div style={{ width: 32, height: 3, background: "#0C5DC5", borderRadius: 2, marginBottom: 8 }} />
          <div style={{ fontSize: 13, fontWeight: 700, color: "#03254C", marginBottom: 2, fontFamily: "Nunito, sans-serif" }}>Título de sección</div>
          <div style={{ fontSize: 11, color: "#888780", fontFamily: "Inter, sans-serif" }}>Subtítulo descriptivo corto</div>
        </div>
        <div style={{ padding: "12px 16px", background: "#03254C", borderRadius: 8, flex: 1, minWidth: 160 }}>
          <div style={{ width: 32, height: 3, background: "#4A8FE8", borderRadius: 2, marginBottom: 8 }} />
          <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", marginBottom: 2, fontFamily: "Nunito, sans-serif" }}>Título en dark</div>
          <div style={{ fontSize: 11, color: "#A8C4E0", fontFamily: "Inter, sans-serif" }}>Subtítulo en dark bg</div>
        </div>
      </div>

      <div style={{ fontSize: 10, fontWeight: 700, color: "#444441", marginBottom: 10, fontFamily: "Inter, sans-serif" }}>FAIR card — fondo dark</div>
      <div style={{ background: "#03254C", padding: 14, borderRadius: 10, display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10 }}>
        {fair.map(f => (
          <div key={f.letter} style={{ background: "rgba(255,255,255,.07)", border: ".5px solid rgba(255,255,255,.15)", borderRadius: 8, borderTop: `3px solid ${f.top}`, padding: 12 }}>
            <div style={{ width: 32, height: 32, background: f.iconBg, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 8 }}><f.Icon size={16} color="#fff" /></div>
            <div style={{ color: "#fff", fontSize: 14, fontWeight: 700, marginBottom: 1, fontFamily: "Nunito, sans-serif" }}>{f.letter}</div>
            <div style={{ color: f.labelColor, fontSize: 10, fontWeight: 600, marginBottom: 5, fontFamily: "Inter, sans-serif" }}>{f.label}</div>
            <div style={{ color: "#A8C4E0", fontSize: 9, lineHeight: 1.55, fontFamily: "Inter, sans-serif" }}>{f.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DesignSystem() {
  return (
    <div style={{ background: "#F5F5F0", minHeight: "100vh", padding: "24px", fontFamily: "Inter, sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 8 }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#03254C", fontFamily: "Nunito, sans-serif" }}>Design System — Ciencia Abierta UA</div>
          <div style={{ fontSize: 11, color: "#888780", marginTop: 2 }}>Universidad de Antofagasta · v1.0</div>
        </div>
        <ParticleButton />
      </div>
      <div style={{ background: "#fff", border: "1px solid #E0DED8", borderRadius: 4 }}>
        <ColorSection />
        <TypographySection />
        <SpacingSection />
        <GridRadiusSection />
        <ComponentsSection />
      </div>
    </div>
  );
}
