import { useMemo, useRef, useState, type ReactNode, type PointerEvent as RPointerEvent } from 'react';
import { sampleFunction, type Fn } from '../lib/expr';

export interface View {
  xmin: number;
  xmax: number;
  ymin: number;
  ymax: number;
}

export interface T {
  sx: (x: number) => number;
  sy: (y: number) => number;
  ix: (px: number) => number;
  iy: (py: number) => number;
  view: View;
  W: number;
  H: number;
}

function niceStep(range: number): number {
  const raw = range / 8;
  const p = Math.pow(10, Math.floor(Math.log10(raw)));
  const m = raw / p;
  return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p;
}

export function makeT(view: View, W: number, H: number): T {
  const sx = (x: number) => ((x - view.xmin) / (view.xmax - view.xmin)) * W;
  const sy = (y: number) => H - ((y - view.ymin) / (view.ymax - view.ymin)) * H;
  const ix = (px: number) => view.xmin + (px / W) * (view.xmax - view.xmin);
  const iy = (py: number) => view.ymin + ((H - py) / H) * (view.ymax - view.ymin);
  return { sx, sy, ix, iy, view, W, H };
}

/** Plano cartesiano en SVG con cuadrícula, ejes, arrastre para desplazar y botones de zoom. */
export function Plot({
  initial,
  height = 300,
  children,
  piTicks = false,
  label,
  onPoint
}: {
  initial: View;
  height?: number;
  children: (t: T) => ReactNode;
  piTicks?: boolean;
  label: string;
  onPoint?: (x: number, y: number) => void;
}) {
  const W = 360;
  const H = height;
  const [view, setView] = useState<View>(initial);
  const drag = useRef<{ x: number; y: number; v: View } | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const t = useMemo(() => makeT(view, W, H), [view, H]);

  const toLocal = (e: RPointerEvent) => {
    const r = svg.current!.getBoundingClientRect();
    return { px: ((e.clientX - r.left) / r.width) * W, py: ((e.clientY - r.top) / r.height) * H };
  };
  const onDown = (e: RPointerEvent<SVGSVGElement>) => {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    const { px, py } = toLocal(e);
    drag.current = { x: px, y: py, v: view };
    onPoint?.(t.ix(px), t.iy(py));
  };
  const onMove = (e: RPointerEvent<SVGSVGElement>) => {
    if (!drag.current) return;
    const { px, py } = toLocal(e);
    if (onPoint) {
      onPoint(t.ix(px), t.iy(py));
      return;
    }
    const d = drag.current;
    const dx = ((px - d.x) / W) * (d.v.xmax - d.v.xmin);
    const dy = ((py - d.y) / H) * (d.v.ymax - d.v.ymin);
    setView({ xmin: d.v.xmin - dx, xmax: d.v.xmax - dx, ymin: d.v.ymin + dy, ymax: d.v.ymax + dy });
  };
  const onUp = () => (drag.current = null);
  const zoom = (k: number) => {
    const cx = (view.xmin + view.xmax) / 2;
    const cy = (view.ymin + view.ymax) / 2;
    const hw = ((view.xmax - view.xmin) / 2) * k;
    const hh = ((view.ymax - view.ymin) / 2) * k;
    setView({ xmin: cx - hw, xmax: cx + hw, ymin: cy - hh, ymax: cy + hh });
  };

  const sxStep = piTicks ? Math.PI / 2 : niceStep(view.xmax - view.xmin);
  const syStep = niceStep(view.ymax - view.ymin);
  const xs: number[] = [];
  for (let x = Math.ceil(view.xmin / sxStep) * sxStep; x <= view.xmax; x += sxStep) xs.push(x);
  const ys: number[] = [];
  for (let y = Math.ceil(view.ymin / syStep) * syStep; y <= view.ymax; y += syStep) ys.push(y);
  const piLabel = (x: number) => {
    const k = Math.round(x / (Math.PI / 2));
    if (k === 0) return '0';
    if (k % 2 === 0) return `${k / 2 === 1 ? '' : k / 2 === -1 ? '−' : k / 2}π`;
    return `${k === 1 ? '' : k === -1 ? '−' : k}π/2`;
  };
  const fmtTick = (v: number) => (Math.abs(v) < 1e-9 ? '0' : String(Number(v.toPrecision(3))).replace('-', '−'));
  const x0 = t.sx(0);
  const y0 = t.sy(0);

  return (
    <div>
      <svg
        ref={svg}
        className="plot"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={label}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        {xs.map((x) => (
          <line key={`gx${x}`} className="grid" x1={t.sx(x)} x2={t.sx(x)} y1={0} y2={H} />
        ))}
        {ys.map((y) => (
          <line key={`gy${y}`} className="grid" y1={t.sy(y)} y2={t.sy(y)} x1={0} x2={W} />
        ))}
        {y0 >= 0 && y0 <= H && <line className="axis" x1={0} x2={W} y1={y0} y2={y0} />}
        {x0 >= 0 && x0 <= W && <line className="axis" y1={0} y2={H} x1={x0} x2={x0} />}
        {xs
          .filter((x) => Math.abs(x) > 1e-9)
          .map((x) => (
            <text key={`tx${x}`} className="tick" x={t.sx(x)} y={Math.min(H - 4, Math.max(12, y0 + 14))} textAnchor="middle">
              {piTicks ? piLabel(x) : fmtTick(x)}
            </text>
          ))}
        {ys
          .filter((y) => Math.abs(y) > 1e-9)
          .map((y) => (
            <text key={`ty${y}`} className="tick" x={Math.min(W - 4, Math.max(4, x0 + 5))} y={t.sy(y) + 4} textAnchor={x0 > W - 30 ? 'end' : 'start'}>
              {fmtTick(y)}
            </text>
          ))}
        {children(t)}
      </svg>
      <div className="btn-row" style={{ marginTop: 8, justifyContent: 'flex-end' }}>
        <button className="btn secondary small" onClick={() => zoom(0.7)} aria-label="Acercar">
          ＋
        </button>
        <button className="btn secondary small" onClick={() => zoom(1 / 0.7)} aria-label="Alejar">
          －
        </button>
        <button className="btn secondary small" onClick={() => setView(initial)}>
          Centrar
        </button>
      </div>
      {!onPoint && <p className="small muted" style={{ margin: '4px 0 0' }}>Arrastra la gráfica para desplazarte.</p>}
    </div>
  );
}

export function Curve({ f, t, cls = 'c1', n = 500, dash }: { f: Fn; t: T; cls?: string; n?: number; dash?: string }) {
  const segs = useMemo(() => {
    const yr = t.view.ymax - t.view.ymin;
    return sampleFunction(f, t.view.xmin, t.view.xmax, n, Math.max(1e4, yr * 50));
  }, [f, t, n]);
  return (
    <g>
      {segs.map((s, i) => (
        <path
          key={i}
          className={`curve ${cls}`}
          style={{ fill: 'none' }}
          strokeDasharray={dash}
          d={s.pts.map(([x, y], k) => `${k ? 'L' : 'M'}${t.sx(x).toFixed(2)},${t.sy(Math.max(t.view.ymin - 1e3, Math.min(t.view.ymax + 1e3, y))).toFixed(2)}`).join('')}
        />
      ))}
    </g>
  );
}

export function Dot({ t, x, y, cls = 'c1', open = false, r = 4.5 }: { t: T; x: number; y: number; cls?: string; open?: boolean; r?: number }) {
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
  return <circle className={cls} cx={t.sx(x)} cy={t.sy(y)} r={r} style={open ? { fill: 'var(--bg-elev)', strokeWidth: 2 } : { strokeWidth: 0 }} />;
}

export function VLine({ t, x, cls = 'asym' }: { t: T; x: number; cls?: string }) {
  return <line className={cls} x1={t.sx(x)} x2={t.sx(x)} y1={0} y2={t.H} />;
}
export function HLine({ t, y, cls = 'asym' }: { t: T; y: number; cls?: string }) {
  return <line className={cls} y1={t.sy(y)} y2={t.sy(y)} x1={0} x2={t.W} />;
}

export function Facts({ items }: { items: [ReactNode, ReactNode][] }) {
  return (
    <dl className="facts">
      {items.map(([k, v], i) => (
        <div key={i} style={{ display: 'contents' }}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Keypad({ keys, onKey }: { keys: string[]; onKey: (k: string) => void }) {
  return (
    <div className="keypad">
      {keys.map((k) => (
        <button key={k} onClick={() => onKey(k)} aria-label={`Insertar ${k}`}>
          {k}
        </button>
      ))}
    </div>
  );
}

/** Inserta texto en la posición del cursor de un input controlado. */
export function insertAt(input: HTMLInputElement | null, value: string, text: string, set: (v: string) => void) {
  if (!input) return set(value + text);
  const s = input.selectionStart ?? value.length;
  const e = input.selectionEnd ?? value.length;
  const next = value.slice(0, s) + text + value.slice(e);
  set(next);
  requestAnimationFrame(() => {
    input.focus();
    input.setSelectionRange(s + text.length, s + text.length);
  });
}

export function NumberLine({ min, max, children, height = 70 }: { min: number; max: number; height?: number; children: (sx: (v: number) => number, H: number) => ReactNode }) {
  const W = 360;
  const pad = 18;
  const sx = (v: number) => pad + ((v - min) / (max - min)) * (W - 2 * pad);
  const ticks: number[] = [];
  const step = niceStep(max - min) / 1;
  for (let v = Math.ceil(min / step) * step; v <= max; v += step) ticks.push(Number(v.toFixed(6)));
  const y = height - 26;
  return (
    <svg className="plot" viewBox={`0 0 ${W} ${height}`} role="img" aria-label="Recta numérica">
      <line className="axis" x1={4} x2={W - 4} y1={y} y2={y} />
      <path d={`M${W - 10},${y - 5} L${W - 3},${y} L${W - 10},${y + 5}`} className="axis" fill="none" />
      <path d={`M10,${y - 5} L3,${y} L10,${y + 5}`} className="axis" fill="none" />
      {ticks.map((v) => (
        <g key={v}>
          <line className="axis" x1={sx(v)} x2={sx(v)} y1={y - 4} y2={y + 4} />
          <text className="tick" x={sx(v)} y={y + 18} textAnchor="middle">
            {String(v).replace('-', '−')}
          </text>
        </g>
      ))}
      {children(sx, y)}
    </svg>
  );
}
