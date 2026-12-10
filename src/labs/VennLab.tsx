import type { ReactElement } from 'react';
import { useMemo, useState } from 'react';
import { parseSetExpr, regionsOf, evalWithElements, setExprToLatex, regionLabel, parseElements } from '../lib/sets';
import { Tex } from '../components/Rich';
import { Segmented } from '../components/UI';
import type { LabProps } from './registry';

// Geometría de los diagramas (viewBox 360×260). Las regiones se determinan con lógica exacta de conjuntos (lib/sets)
// y se dibujan con recortes y máscaras SVG: cada región = dentro de unos círculos y fuera de los demás.
const C2 = [
  { cx: 140, cy: 130, r: 80 },
  { cx: 220, cy: 130, r: 80 }
];
const C3 = [
  { cx: 145, cy: 110, r: 72 },
  { cx: 215, cy: 110, r: 72 },
  { cx: 180, cy: 170, r: 72 }
];
const NAMES = ['A', 'B', 'C'];

function Region({ mask, circles, id }: { mask: number; circles: typeof C2; id: string }) {
  // Se dibuja el universo, se recorta por los círculos «dentro» y se tapa con máscara por los «fuera».
  const inside = circles.filter((_, i) => (mask >> i) & 1);
  const outside = circles.filter((_, i) => !((mask >> i) & 1));
  return (
    <g>
      <defs>
        <mask id={`m-${id}`}>
          <rect x={0} y={0} width={360} height={260} fill="white" />
          {outside.map((c, i) => (
            <circle key={i} cx={c.cx} cy={c.cy} r={c.r} fill="black" />
          ))}
        </mask>
        {inside.map((c, i) => (
          <clipPath key={i} id={`c-${id}-${i}`}>
            <circle cx={c.cx} cy={c.cy} r={c.r} />
          </clipPath>
        ))}
      </defs>
      {inside.reduceRight<ReactElement>(
        (child, _c, i) => <g clipPath={`url(#c-${id}-${i})`}>{child}</g>,
        <rect x={10} y={10} width={340} height={240} rx={14} className="venn-fill" mask={`url(#m-${id})`} />
      )}
    </g>
  );
}

export default function VennLab({ preset }: LabProps) {
  const [n, setN] = useState<'2' | '3'>('2');
  const [expr, setExpr] = useState(preset === 'inclusion' ? 'A ∩ B' : '(A ∪ B) − (A ∩ B)');
  const [U, setU] = useState('1 2 3 4 5 6 7 8 9 10');
  const [A, setA] = useState(preset === 'inclusion' ? '2 4' : '1 2 3 4 5');
  const [B, setB] = useState(preset === 'inclusion' ? '1 2 3 4 5 6' : '4 5 6 7');
  const [C, setC] = useState('1 5 7 9');
  const nn = Number(n) as 2 | 3;
  const circles = nn === 2 ? C2 : C3;

  const res = useMemo(() => {
    try {
      const node = parseSetExpr(expr);
      const regs = regionsOf(node, nn);
      const u = parseElements(U);
      const sets = { U: u, A: parseElements(A).filter((x) => u.includes(x)), B: parseElements(B).filter((x) => u.includes(x)), C: nn === 3 ? parseElements(C).filter((x) => u.includes(x)) : undefined };
      const elems = evalWithElements(node, sets);
      const outsideU = [...parseElements(A), ...parseElements(B), ...(nn === 3 ? parseElements(C) : [])].filter((x) => !u.includes(x));
      return { node, regs, elems, sets, outsideU };
    } catch (e) {
      return { error: (e as Error).message };
    }
  }, [expr, nn, U, A, B, C]);

  // Elementos por región para escribirlos dentro del diagrama
  const byRegion = useMemo(() => {
    if ('error' in res) return {} as Record<number, string[]>;
    const out: Record<number, string[]> = {};
    for (const e of res.sets.U) {
      let m = 0;
      if (res.sets.A.includes(e)) m |= 1;
      if (res.sets.B.includes(e)) m |= 2;
      if (res.sets.C?.includes(e)) m |= 4;
      (out[m] ||= []).push(e);
    }
    return out;
  }, [res]);

  // Puntos de anclaje para escribir los elementos de cada región
  const anchors: Record<number, [number, number]> =
    nn === 2
      ? { 0: [36, 240], 1: [105, 130], 2: [255, 130], 3: [180, 130] }
      : { 0: [36, 245], 1: [112, 88], 2: [248, 88], 4: [180, 215], 3: [180, 72], 5: [138, 160], 6: [222, 160], 7: [180, 128] };

  const ops = ['A ∪ B', 'A ∩ B', 'A − B', 'B − A', 'A Δ B', "A'", "(A ∪ B)'", "A' ∩ B'"];
  const ops3 = ['A ∩ B ∩ C', '(A ∪ B) ∩ C', 'A − (B ∪ C)', '(A ∩ B) − C', "(A ∪ B ∪ C)'"];

  return (
    <div>
      <Segmented label="Número de conjuntos" value={n} onChange={setN} options={[{ value: '2', label: 'Dos conjuntos' }, { value: '3', label: 'Tres conjuntos' }]} />
      <div className="card">
        <label className="field">
          <span>Operación (usa ∪ ∩ − Δ y ' para complemento; también u, n, -)</span>
          <input className="input mono" value={expr} onChange={(e) => setExpr(e.target.value)} data-testid="venn-input" autoCapitalize="characters" spellCheck={false} />
        </label>
        <div className="chips" style={{ marginBottom: 10 }}>
          {(nn === 2 ? ops : [...ops, ...ops3]).map((o) => (
            <button key={o} className="chip" aria-pressed={o === expr} onClick={() => setExpr(o)}>
              {o}
            </button>
          ))}
        </div>
        <svg className="plot" viewBox="0 0 360 260" role="img" aria-label="Diagrama de Venn con la región sombreada">
          <style>{`.venn-fill{fill:var(--accent);opacity:.32}`}</style>
          <rect x={10} y={10} width={340} height={240} rx={14} fill="none" className="axis" />
          <text x={22} y={30} className="tick" style={{ fontSize: 14, fontWeight: 700 }}>
            U
          </text>
          {!('error' in res) && [...res.regs].map((m) => <Region key={`${nn}-${m}`} id={`${nn}-${m}`} mask={m} circles={circles} />)}
          {circles.map((c, i) => (
            <g key={i}>
              <circle cx={c.cx} cy={c.cy} r={c.r} fill="none" className="axis" style={{ strokeWidth: 2 }} />
              <text x={c.cx + (i === 0 ? -c.r + 6 : i === 1 ? c.r - 18 : -5)} y={i === 2 ? c.cy + c.r - 8 : c.cy - c.r + 18} className="tick" style={{ fontSize: 15, fontWeight: 700, fill: 'var(--text)' }}>
                {NAMES[i]}
              </text>
            </g>
          ))}
          {Object.entries(byRegion).map(([m, els]) => {
            const [x, y] = anchors[Number(m)] ?? [0, 0];
            return (
              <text key={m} x={x} y={y} textAnchor="middle" className="tick" style={{ fontSize: 12, fill: 'var(--text)' }}>
                {els.slice(0, 6).join(', ')}
                {els.length > 6 ? '…' : ''}
              </text>
            );
          })}
        </svg>
        {'error' in res ? (
          <p className="err">{res.error}</p>
        ) : (
          <>
            <p style={{ marginTop: 10 }} data-testid="venn-result" data-elements={res.elems.join(',')}>
              <Tex tex={`${setExprToLatex(res.node)} = \\{${res.elems.join(',\\ ')}\\}`} />
              <span className="muted small"> (cardinal {res.elems.length})</span>
            </p>
            <p className="small muted" style={{ margin: 0 }}>
              Regiones sombreadas: {[...res.regs].sort().map((m) => regionLabel(m, nn)).join(' · ') || 'ninguna (conjunto vacío)'}
            </p>
            {res.outsideU.length > 0 && <p className="err small">Ojo: {res.outsideU.join(', ')} no están en U y se ignoran.</p>}
          </>
        )}
      </div>
      <div className="card">
        <h3>Elementos</h3>
        <label className="field">
          <span>U (universo)</span>
          <input className="input" value={U} onChange={(e) => setU(e.target.value)} />
        </label>
        <label className="field">
          <span>A</span>
          <input className="input" value={A} onChange={(e) => setA(e.target.value)} />
        </label>
        <label className="field">
          <span>B</span>
          <input className="input" value={B} onChange={(e) => setB(e.target.value)} />
        </label>
        {nn === 3 && (
          <label className="field">
            <span>C</span>
            <input className="input" value={C} onChange={(e) => setC(e.target.value)} />
          </label>
        )}
        {!('error' in res) && (
          <p className="small" style={{ margin: 0 }}>
            {res.sets.A.every((x) => res.sets.B.includes(x)) ? <>✓ <Tex tex="A \subseteq B" /> (todo elemento de A está en B). </> : <><Tex tex="A \not\subseteq B" />. </>}
            {res.sets.A.length === res.sets.B.length ? 'A y B son equivalentes (mismo cardinal). ' : ''}
            {res.sets.A.length === res.sets.B.length && res.sets.A.every((x) => res.sets.B.includes(x)) ? 'Además A = B.' : ''}
          </p>
        )}
      </div>
    </div>
  );
}
