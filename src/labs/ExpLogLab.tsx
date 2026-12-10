import { useMemo, useState } from 'react';
import { Tex } from '../components/Rich';
import { Segmented, Slider } from '../components/UI';
import { Plot, Curve, Dot, VLine, HLine } from './common';
import { fmt, fmtTex } from '../lib/format';
import type { LabProps } from './registry';

function Graphs() {
  const [b, setB] = useState(2);
  const [h, setH] = useState(0);
  const [k, setK] = useState(0);
  const [x0, setX0] = useState(1);
  const valid = b > 0 && b !== 1;
  const exp = (x: number) => Math.pow(b, x - h) + k;
  const log = (x: number) => (x - h > 0 ? Math.log(x - h) / Math.log(b) + k : NaN);
  const bTex = fmtTex(b, 2);
  return (
    <div className="card">
      <Plot initial={{ xmin: -6, xmax: 6, ymin: -5, ymax: 6 }} label="Exponencial (azul), logaritmo (verde) y recta y = x">
        {(t) => (
          <>
            <line className="guide" x1={t.sx(-50)} y1={t.sy(-50)} x2={t.sx(50)} y2={t.sy(50)} />
            {valid && (
              <>
                <HLine t={t} y={k} />
                <VLine t={t} x={h} />
                <Curve f={exp} t={t} cls="c1" />
                <Curve f={log} t={t} cls="c3" />
                <Dot t={t} x={x0} y={exp(x0)} cls="c1" r={6} />
                <Dot t={t} x={exp(x0)} y={x0} cls="c3" r={6} />
              </>
            )}
          </>
        )}
      </Plot>
      <Slider label="b" value={b} min={0.1} max={5} step={0.1} onChange={(v) => setB(Number(v.toFixed(1)))} />
      <Slider label="h" value={h} min={-3} max={3} step={0.5} onChange={setH} />
      <Slider label="k" value={k} min={-3} max={3} step={0.5} onChange={setK} />
      <Slider label="x" value={x0} min={-3} max={3} step={0.1} onChange={setX0} />
      {!valid ? (
        <p className="err">La base debe cumplir b &gt; 0 y b ≠ 1 (con b = 1 la función sería constante y no tendría inversa).</p>
      ) : (
        <>
          <p data-testid="explog-formulas">
            <Tex tex={`f(x) = ${bTex}^{x${h ? (h > 0 ? ` - ${h}` : ` + ${-h}`) : ''}}${k ? (k > 0 ? ` + ${k}` : ` - ${-k}`) : ''}`} /> ·{' '}
            <Tex tex={`g(x) = \\log_{${bTex}}(x${h ? (h > 0 ? ` - ${h}` : ` + ${-h}`) : ''})${k ? (k > 0 ? ` + ${k}` : ` - ${-k}`) : ''}`} />
          </p>
          <p className="small">
            <b>Exponencial:</b> Dom ℝ, Rg ({fmt(k)}, +∞), asíntota y = {fmt(k)}, {b > 1 ? 'creciente' : 'decreciente'}. <b>Logarítmica:</b> Dom ({fmt(h)}, +∞), Rg ℝ, asíntota x = {fmt(h)}, {b > 1 ? 'creciente' : 'decreciente'}.
          </p>
          <p className="small" style={{ margin: 0 }}>
            {h === 0 && k === 0 ? (
              <>
                Son inversas: <Tex tex={`f(${fmtTex(x0, 2)}) = ${fmtTex(exp(x0), 4)}`} /> y <Tex tex={`\\log_{${bTex}}(${fmtTex(exp(x0), 4)}) = ${fmtTex(log(exp(x0)), 4)}`} />. Los puntos son simétricos respecto de y = x.
              </>
            ) : (
              'Con desplazamientos h y k, f y g ya no son exactamente inversas entre sí; pon h = k = 0 para ver la simetría respecto de y = x.'
            )}
          </p>
        </>
      )}
    </div>
  );
}

function Equations() {
  const [kind, setKind] = useState<'exp' | 'log'>('exp');
  const [b, setB] = useState(3);
  const [m, setM] = useState(1);
  const [c, setC] = useState(20);
  // exp: b^(x + m) = c → x = log_b c − m (c > 0)
  // log: log_b(x + m) = c' → x = b^c' − m, con x + m > 0
  const res = useMemo(() => {
    if (kind === 'exp') {
      if (c <= 0) return { ok: false, steps: [`b^{x+m} > 0 \\text{ siempre: } ${b}^{x ${m >= 0 ? '+' : '-'} ${Math.abs(m)}} = ${c} \\text{ no tiene solución real}`] };
      const L = Math.log(c) / Math.log(b);
      const x = L - m;
      return {
        ok: true,
        x,
        steps: [
          `${b}^{x ${m >= 0 ? '+' : '-'} ${Math.abs(m)}} = ${c}`,
          `\\text{Tomando logaritmo en base } ${b}: \\; x ${m >= 0 ? '+' : '-'} ${Math.abs(m)} = \\log_{${b}} ${c} = \\dfrac{\\ln ${c}}{\\ln ${b}} = ${fmtTex(L, 5)}`,
          `x = ${fmtTex(L, 5)} ${m >= 0 ? '-' : '+'} ${Math.abs(m)} = ${fmtTex(x, 5)}`
        ],
        check: `${b}^{${fmtTex(x, 5)} ${m >= 0 ? '+' : '-'} ${Math.abs(m)}} = ${fmtTex(Math.pow(b, x + m), 5)}`
      };
    }
    const cc = Math.round(c / 5);
    const x = Math.pow(b, cc) - m;
    return {
      ok: true,
      x,
      steps: [
        `\\log_{${b}}(x ${m >= 0 ? '+' : '-'} ${Math.abs(m)}) = ${cc}`,
        `\\text{Dominio: } x ${m >= 0 ? '+' : '-'} ${Math.abs(m)} > 0 \\Rightarrow x > ${-m}`,
        `\\text{Forma exponencial: } x ${m >= 0 ? '+' : '-'} ${Math.abs(m)} = ${b}^{${cc}} = ${fmtTex(Math.pow(b, cc), 5)}`,
        `x = ${fmtTex(x, 5)} \\quad (${x > -m ? '\\text{cumple el dominio}\\ \\checkmark' : '\\text{no cumple el dominio}'})`
      ],
      check: `\\log_{${b}}(${fmtTex(x + m, 5)}) = ${fmtTex(Math.log(x + m) / Math.log(b), 5)}`
    };
  }, [kind, b, m, c]);
  return (
    <div className="card">
      <Segmented label="Tipo de ecuación" value={kind} onChange={setKind} options={[{ value: 'exp', label: 'Exponencial' }, { value: 'log', label: 'Logarítmica' }]} />
      <Slider label="b" value={b} min={2} max={10} step={1} onChange={setB} />
      <Slider label="m" value={m} min={-5} max={5} step={1} onChange={setM} />
      <Slider label={kind === 'exp' ? 'c' : 'k'} value={c} min={-10} max={kind === 'exp' ? 100 : 25} step={kind === 'exp' ? 1 : 5} onChange={setC} format={(v) => (kind === 'exp' ? String(v) : String(Math.round(v / 5)))} />
      <ol className="ex-steps" data-testid="explog-steps">
        {res.steps.map((s, i) => (
          <li key={i}>
            <Tex tex={s} />
          </li>
        ))}
      </ol>
      {res.ok && 'check' in res && (
        <p className="small" style={{ margin: 0 }}>
          Comprobación: <Tex tex={res.check as string} /> ✓
        </p>
      )}
    </div>
  );
}

export default function ExpLogLab({ preset }: LabProps) {
  const [mode, setMode] = useState<'graf' | 'ec'>(preset === 'ecuaciones' ? 'ec' : 'graf');
  return (
    <div>
      <Segmented label="Modo" value={mode} onChange={setMode} options={[{ value: 'graf', label: 'Gráficas' }, { value: 'ec', label: 'Ecuaciones' }]} />
      {mode === 'graf' ? <Graphs /> : <Equations />}
    </div>
  );
}
