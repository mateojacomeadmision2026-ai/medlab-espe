import { useMemo, useState } from 'react';
import { Tex } from '../components/Rich';
import { Segmented, Slider } from '../components/UI';
import { NumberLine } from './common';
import { intervalTex } from '../lib/format';
import type { LabProps } from './registry';
import { combineIntervals, type Piece } from '../lib/intervals';

interface Iv {
  a: number;
  b: number;
  ca: boolean;
  cb: boolean;
  infA: boolean;
  infB: boolean;
}

const MIN = -10;
const MAX = 10;

function toPiece(i: Iv): Piece {
  return { a: i.infA ? -Infinity : i.a, b: i.infB ? Infinity : i.b, ca: !i.infA && i.ca, cb: !i.infB && i.cb };
}

function piecesTex(ps: Piece[]) {
  if (!ps.length) return '\\varnothing';
  return ps.map((p) => intervalTex(p.a, p.b, p.ca, p.cb, (v) => String(v))).join(' \\cup ');
}

function Bar({ p, sx, y, cls, dy }: { p: Piece; sx: (v: number) => number; y: number; cls: string; dy: number }) {
  const x1 = Number.isFinite(p.a) ? sx(p.a) : 4;
  const x2 = Number.isFinite(p.b) ? sx(p.b) : 356;
  const yy = y - dy;
  return (
    <g>
      <line x1={x1} x2={x2} y1={yy} y2={yy} className={cls} style={{ strokeWidth: 6, strokeLinecap: 'round', opacity: 0.85 }} />
      {Number.isFinite(p.a) && <circle cx={x1} cy={yy} r={6} className={cls} style={p.ca ? { strokeWidth: 0 } : { fill: 'var(--bg-elev)', strokeWidth: 2.5 }} />}
      {Number.isFinite(p.b) && p.b !== p.a && <circle cx={x2} cy={yy} r={6} className={cls} style={p.cb ? { strokeWidth: 0 } : { fill: 'var(--bg-elev)', strokeWidth: 2.5 }} />}
    </g>
  );
}

function Editor({ name, iv, set }: { name: string; iv: Iv; set: (v: Iv) => void }) {
  return (
    <div className="card flat">
      <strong>
        Intervalo {name}: <Tex tex={intervalTex(iv.infA ? -Infinity : iv.a, iv.infB ? Infinity : iv.b, iv.ca && !iv.infA, iv.cb && !iv.infB, String)} />
      </strong>
      <Slider label="a" value={iv.a} min={MIN} max={MAX} step={0.5} onChange={(a) => set({ ...iv, a: Math.min(a, iv.b) })} />
      <Slider label="b" value={iv.b} min={MIN} max={MAX} step={0.5} onChange={(b) => set({ ...iv, b: Math.max(b, iv.a) })} />
      <div className="chips">
        <button className="chip" aria-pressed={iv.infA} onClick={() => set({ ...iv, infA: !iv.infA })}>
          −∞
        </button>
        <button className="chip" aria-pressed={iv.ca} disabled={iv.infA} onClick={() => set({ ...iv, ca: !iv.ca })}>
          {iv.ca ? '[ a cerrado' : '( a abierto'}
        </button>
        <button className="chip" aria-pressed={iv.cb} disabled={iv.infB} onClick={() => set({ ...iv, cb: !iv.cb })}>
          {iv.cb ? 'b cerrado ]' : 'b abierto )'}
        </button>
        <button className="chip" aria-pressed={iv.infB} onClick={() => set({ ...iv, infB: !iv.infB })}>
          +∞
        </button>
      </div>
    </div>
  );
}

export default function IntervalLab(_: LabProps) {
  const [I, setI] = useState<Iv>({ a: -3, b: 4, ca: true, cb: false, infA: false, infB: false });
  const [J, setJ] = useState<Iv>({ a: 1, b: 7, ca: false, cb: true, infA: false, infB: false });
  const [op, setOp] = useState<'u' | 'n' | 'd'>('n');
  const res = useMemo(() => combineIntervals(toPiece(I), toPiece(J), op), [I, J, op]);
  const sym = { u: '\\cup', n: '\\cap', d: '-' }[op];
  return (
    <div>
      <div className="card">
        <NumberLine min={MIN} max={MAX} height={130}>
          {(sx, y) => (
            <>
              <Bar p={toPiece(I)} sx={sx} y={y} cls="c1" dy={78} />
              <Bar p={toPiece(J)} sx={sx} y={y} cls="c2" dy={56} />
              {res.map((p, i) => (
                <Bar key={i} p={p} sx={sx} y={y} cls="c3" dy={26} />
              ))}
              <text x={6} y={y - 74} className="tick" style={{ fill: 'var(--accent)', fontWeight: 700 }}>I</text>
              <text x={6} y={y - 52} className="tick" style={{ fill: '#e8590c', fontWeight: 700 }}>J</text>
            </>
          )}
        </NumberLine>
        <Segmented label="Operación" value={op} onChange={setOp} options={[{ value: 'u', label: 'Unión ∪' }, { value: 'n', label: 'Intersección ∩' }, { value: 'd', label: 'Diferencia I − J' }]} />
        <p data-testid="interval-result">
          <Tex tex={`I ${sym} J = ${piecesTex(res)}`} />
        </p>
        <p className="small muted" style={{ margin: 0 }}>
          ● punto relleno: el extremo pertenece · ○ punto vacío: no pertenece. La barra verde es el resultado.
        </p>
      </div>
      <Editor name="I" iv={I} set={setI} />
      <Editor name="J" iv={J} set={setJ} />
    </div>
  );
}
