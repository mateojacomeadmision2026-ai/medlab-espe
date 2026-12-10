import { useEffect, useMemo, useRef, useState } from 'react';
import { Slider } from '../components/UI';
import { fmt } from '../lib/format';
import type { LabProps } from './registry';

// Puntos de fusión y ebullición normales (1 atm), en °C.
const SUBSTANCES = [
  { id: 'agua', name: 'Agua (H₂O)', mp: 0, bp: 100 },
  { id: 'etanol', name: 'Etanol', mp: -114.1, bp: 78.4 },
  { id: 'oxigeno', name: 'Oxígeno (O₂)', mp: -218.8, bp: -183.0 },
  { id: 'mercurio', name: 'Mercurio (Hg)', mp: -38.8, bp: 356.7 },
  { id: 'hierro', name: 'Hierro (Fe)', mp: 1538, bp: 2862 }
];

type State = 'sólido' | 'líquido' | 'gas';

function stateAt(T: number, mp: number, bp: number): State {
  return T < mp ? 'sólido' : T < bp ? 'líquido' : 'gas';
}

function Particles({ state, energy, reduced }: { state: State; energy: number; reduced: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const stRef = useRef({ state, energy });
  stRef.current = { state, energy };
  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext('2d')!;
    const W = (cv.width = 360 * 2);
    const H = (cv.height = 220 * 2);
    const N = 64;
    const cols = 8;
    const home = Array.from({ length: N }, (_, i) => ({ x: W / 2 - 3.5 * 34 + (i % cols) * 34, y: H - 30 - Math.floor(i / cols) * 34 }));
    const p = home.map((h) => ({ x: h.x, y: h.y, vx: 0, vy: 0 }));
    let raf = 0;
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#0a6cff';
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = accent;
      for (const q of p) {
        ctx.beginPath();
        ctx.arc(q.x, q.y, 11, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const step = () => {
      const { state: s, energy: e } = stRef.current;
      const speed = 1 + e * 9;
      p.forEach((q, i) => {
        if (s === 'sólido') {
          // vibración alrededor de la posición de la red
          q.x += (home[i].x - q.x) * 0.2 + (Math.random() - 0.5) * speed * 0.8;
          q.y += (home[i].y - q.y) * 0.2 + (Math.random() - 0.5) * speed * 0.8;
        } else {
          q.vx += (Math.random() - 0.5) * speed * 0.6;
          q.vy += (Math.random() - 0.5) * speed * 0.6 + (s === 'líquido' ? 0.35 : 0);
          const lim = s === 'líquido' ? speed * 0.6 : speed * 1.6;
          q.vx = Math.max(-lim, Math.min(lim, q.vx));
          q.vy = Math.max(-lim, Math.min(lim, q.vy));
          q.x += q.vx;
          q.y += q.vy;
          const top = s === 'líquido' ? H * 0.42 : 12;
          if (q.x < 12 || q.x > W - 12) q.vx *= -1;
          if (q.y < top || q.y > H - 12) q.vy *= -1;
          q.x = Math.max(12, Math.min(W - 12, q.x));
          q.y = Math.max(top, Math.min(H - 12, q.y));
        }
      });
      draw();
      raf = requestAnimationFrame(step);
    };
    if (reduced) {
      // sin animación: se colocan las partículas en una disposición representativa
      p.forEach((q, i) => {
        const s = stRef.current.state;
        if (s === 'sólido') Object.assign(q, home[i]);
        else if (s === 'líquido') Object.assign(q, { x: 20 + ((i * 97) % (W - 40)), y: H * 0.5 + ((i * 53) % (H * 0.45)) });
        else Object.assign(q, { x: 20 + ((i * 137) % (W - 40)), y: 20 + ((i * 71) % (H - 40)) });
      });
      draw();
    } else raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [reduced, reduced ? state : null]); // eslint-disable-line react-hooks/exhaustive-deps
  return <canvas ref={ref} className="plot" style={{ aspectRatio: '360 / 220' }} role="img" aria-label={`Partículas en estado ${state}`} />;
}

// Curva de calentamiento de 1 g de agua de −20 °C a 120 °C (datos: c_hielo 2.09, c_agua 4.18, c_vapor 2.01 J/(g·°C); Lf 334 J/g; Lv 2257 J/g)
function heatingCurve() {
  const seg = [
    { q: 20 * 2.09, t0: -20, t1: 0, label: 'hielo se calienta' },
    { q: 334, t0: 0, t1: 0, label: 'fusión (0 °C)' },
    { q: 100 * 4.18, t0: 0, t1: 100, label: 'agua se calienta' },
    { q: 2257, t0: 100, t1: 100, label: 'ebullición (100 °C)' },
    { q: 20 * 2.01, t0: 100, t1: 120, label: 'vapor se calienta' }
  ];
  let acc = 0;
  return seg.map((s) => {
    const r = { ...s, q0: acc, q1: acc + s.q };
    acc += s.q;
    return r;
  });
}

export default function StatesLab(_: LabProps) {
  const [sid, setSid] = useState('agua');
  const sub = SUBSTANCES.find((s) => s.id === sid)!;
  const lo = Math.min(-250, sub.mp - 60);
  const hi = Math.max(150, sub.bp + 100);
  const [T, setT] = useState(25);
  const state = stateAt(T, sub.mp, sub.bp);
  const energy = Math.max(0, Math.min(1, (T - lo) / (hi - lo)));
  const reduced = document.documentElement.dataset.motion === 'reduce' || (document.documentElement.dataset.motion !== 'full' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  const curve = useMemo(heatingCurve, []);
  const [q, setQ] = useState(400);
  const totalQ = curve[curve.length - 1].q1;
  const segNow = curve.find((s) => q >= s.q0 && q <= s.q1) ?? curve[curve.length - 1];
  const Tnow = segNow.t0 + ((segNow.t1 - segNow.t0) * (q - segNow.q0)) / (segNow.q1 - segNow.q0);
  const W = 360;
  const H = 200;
  const X = (v: number) => 30 + (v / totalQ) * (W - 40);
  const Y = (t: number) => H - 20 - ((t + 30) / 160) * (H - 30);
  return (
    <div>
      <div className="card">
        <div className="chips" style={{ marginBottom: 8 }}>
          {SUBSTANCES.map((s) => (
            <button
              key={s.id}
              className="chip"
              aria-pressed={s.id === sid}
              onClick={() => {
                setSid(s.id);
                setT(25);
              }}
            >
              {s.name}
            </button>
          ))}
        </div>
        <Particles state={state} energy={energy} reduced={!!reduced} />
        <Slider label="T" value={T} min={Math.round(lo)} max={Math.round(hi)} step={1} onChange={setT} format={(v) => `${v} °C`} />
        <p style={{ margin: 0 }} data-testid="state-now">
          A {fmt(T)} °C y 1 atm, el {sub.name.toLowerCase()} está en estado <strong>{state}</strong>. Fusión: {fmt(sub.mp)} °C · Ebullición: {fmt(sub.bp)} °C.
        </p>
        <p className="small muted" style={{ margin: '6px 0 0' }}>
          Modelo cinético-molecular cualitativo: la velocidad de las partículas representa la energía cinética media.{reduced ? ' (Movimiento reducido activado: se muestra una imagen fija.)' : ''}
        </p>
      </div>
      <div className="card">
        <strong>Curva de calentamiento del agua (1 g, 1 atm)</strong>
        <svg className="plot" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Curva de calentamiento del agua con mesetas a 0 y 100 grados">
          <line className="axis" x1={30} x2={W - 6} y1={Y(-30)} y2={Y(-30)} />
          <line className="axis" x1={30} x2={30} y1={6} y2={H - 20} />
          {[0, 100].map((t) => (
            <g key={t}>
              <line className="guide" x1={30} x2={W - 6} y1={Y(t)} y2={Y(t)} />
              <text className="tick" x={26} y={Y(t) + 4} textAnchor="end">
                {t}
              </text>
            </g>
          ))}
          <polyline className="curve c1" style={{ fill: 'none' }} points={curve.map((s) => `${X(s.q0)},${Y(s.t0)} ${X(s.q1)},${Y(s.t1)}`).join(' ')} />
          <circle cx={X(q)} cy={Y(Tnow)} r={6} className="c4" style={{ strokeWidth: 0 }} />
          <text className="tick" x={W - 8} y={H - 6} textAnchor="end">
            calor aportado (J)
          </text>
          <text className="tick" x={34} y={14}>
            T (°C)
          </text>
        </svg>
        <Slider label="Q" value={q} min={0} max={Math.round(totalQ)} step={10} onChange={setQ} format={(v) => `${v} J`} />
        <p className="small" style={{ margin: 0 }} data-testid="heating-now">
          Q = {q} J → T = {fmt(Tnow, 1)} °C · Tramo: <b>{segNow.label}</b>. {segNow.t0 === segNow.t1 ? 'La temperatura no cambia: el calor se usa para romper atracciones entre partículas (calor latente).' : 'El calor aumenta la temperatura (Q = m·c·ΔT).'}
        </p>
      </div>
    </div>
  );
}
