import { useMemo, useState } from 'react';
import { Tex } from '../components/Rich';
import { Segmented, Slider } from '../components/UI';
import { fmt, fmtTex } from '../lib/format';
import type { LabProps } from './registry';

export default function SequenceLab(_: LabProps) {
  const [kind, setKind] = useState<'pa' | 'pg'>('pa');
  const [a1, setA1] = useState(2);
  const [d, setD] = useState(3);
  const [r, setR] = useState(2);
  const [n, setN] = useState(8);
  const terms = useMemo(() => Array.from({ length: n }, (_, k) => (kind === 'pa' ? a1 + k * d : a1 * Math.pow(r, k))), [kind, a1, d, r, n]);
  const direct = terms.reduce((s, v) => s + v, 0);
  const an = terms[n - 1];
  const formulaSum = kind === 'pa' ? (n * (a1 + an)) / 2 : r === 1 ? n * a1 : (a1 * (Math.pow(r, n) - 1)) / (r - 1);
  const maxAbs = Math.max(1, ...terms.map(Math.abs));
  const W = 360;
  const H = 200;
  const bw = W / n;
  const zero = H / 2;
  return (
    <div>
      <Segmented label="Tipo" value={kind} onChange={setKind} options={[{ value: 'pa', label: 'Aritmética' }, { value: 'pg', label: 'Geométrica' }]} />
      <div className="card">
        <svg className="plot" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Términos de la progresión como barras">
          <line className="axis" x1={0} x2={W} y1={zero} y2={zero} />
          {terms.map((v, k) => {
            const h = (Math.abs(v) / maxAbs) * (H / 2 - 18);
            return (
              <g key={k}>
                <rect x={k * bw + bw * 0.15} width={bw * 0.7} y={v >= 0 ? zero - h : zero} height={Math.max(1, h)} rx={4} className={kind === 'pa' ? 'c1' : 'c4'} style={{ strokeWidth: 0, opacity: 0.85 }} />
                {n <= 14 && (
                  <text x={k * bw + bw / 2} y={v >= 0 ? zero - h - 4 : zero + h + 12} textAnchor="middle" className="tick">
                    {fmt(v, 2)}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <Slider label={<Tex tex="a_1" />} value={a1} min={-10} max={10} step={1} onChange={setA1} />
        {kind === 'pa' ? <Slider label="d" value={d} min={-5} max={5} step={0.5} onChange={setD} /> : <Slider label="r" value={r} min={-3} max={3} step={0.25} onChange={setR} />}
        <Slider label="n" value={n} min={2} max={20} step={1} onChange={setN} />
      </div>
      <div className="card">
        <p>
          <Tex tex={kind === 'pa' ? `a_n = a_1 + (n-1)d = ${a1} + (n-1)(${d})` : `a_n = a_1 r^{n-1} = ${a1}\\cdot(${r})^{n-1}`} />
        </p>
        <p data-testid="seq-an">
          <Tex tex={`a_{${n}} = ${fmtTex(an)}`} />
        </p>
        <p>
          <Tex tex={kind === 'pa' ? `S_{${n}} = \\dfrac{n(a_1 + a_n)}{2} = \\dfrac{${n}(${a1} + ${fmtTex(an)})}{2} = ${fmtTex(formulaSum)}` : r === 1 ? `S_{${n}} = n a_1 = ${fmtTex(formulaSum)}` : `S_{${n}} = a_1\\dfrac{r^n - 1}{r - 1} = ${fmtTex(formulaSum)}`} />
        </p>
        <p className="small muted" style={{ margin: 0 }} data-testid="seq-check">
          Comprobación (suma directa de los {n} términos): {fmt(direct, 4)} {Math.abs(direct - formulaSum) < 1e-6 * Math.max(1, Math.abs(direct)) ? '✓ coincide con la fórmula' : '✗'}
        </p>
        {kind === 'pg' && Math.abs(r) < 1 && r !== 0 && (
          <p className="small" style={{ marginTop: 8 }}>
            Como <Tex tex="|r| < 1" />, la suma infinita converge: <Tex tex={`S_\\infty = \\dfrac{a_1}{1 - r} = ${fmtTex(a1 / (1 - r))}`} />
          </p>
        )}
        <p className="small" style={{ marginTop: 8, marginBottom: 0 }}>
          Términos: {terms.map((v) => fmt(v, 3)).join(', ')}
        </p>
      </div>
    </div>
  );
}
