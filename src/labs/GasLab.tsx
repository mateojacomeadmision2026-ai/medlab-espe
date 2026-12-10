import { useEffect, useRef, useState } from 'react';
import { Tex } from '../components/Rich';
import { Segmented, Slider } from '../components/UI';
import { Plot, Curve, Dot } from './common';
import { R_ATM, toAtm, fromAtm, toL, fromL, toK, fromK, idealGas, combinedGas, type PUnit, type VUnit, type TUnit } from '../lib/chem';
import { fmt, fmtTex } from '../lib/format';
import type { LabProps } from './registry';

function Piston({ V, T, n }: { V: number; T: number; n: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const st = useRef({ V, T, n });
  st.current = { V, T, n };
  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext('2d')!;
    const W = (cv.width = 360 * 2);
    const H = (cv.height = 240 * 2);
    const N = 60;
    const parts = Array.from({ length: N }, () => ({ x: Math.random(), y: Math.random(), a: Math.random() * Math.PI * 2 }));
    const reduced = document.documentElement.dataset.motion === 'reduce' || (document.documentElement.dataset.motion !== 'full' && matchMedia('(prefers-reduced-motion: reduce)').matches);
    let raf = 0;
    const css = getComputedStyle(document.documentElement);
    const accent = css.getPropertyValue('--accent').trim() || '#0a6cff';
    const text3 = css.getPropertyValue('--text-3').trim() || '#888';
    const draw = () => {
      const { V: v, T: t, n: nn } = st.current;
      const frac = Math.max(0.08, Math.min(1, v / 60));
      const left = 120;
      const right = W - 120;
      const bottom = H - 20;
      const top = bottom - frac * (H - 60);
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = text3;
      ctx.lineWidth = 4;
      ctx.strokeRect(left, 20, right - left, bottom - 20);
      // émbolo
      ctx.fillStyle = text3;
      ctx.fillRect(left + 4, top - 18, right - left - 8, 18);
      ctx.fillRect(W / 2 - 8, 0, 16, top - 18);
      const shown = Math.max(4, Math.min(N, Math.round(nn * 20)));
      const sp = reduced ? 0 : 0.002 + Math.sqrt(t / 300) * 0.006;
      ctx.fillStyle = accent;
      for (let i = 0; i < shown; i++) {
        const p = parts[i];
        p.x += Math.cos(p.a) * sp;
        p.y += Math.sin(p.a) * sp;
        if (p.x < 0 || p.x > 1) p.a = Math.PI - p.a;
        if (p.y < 0 || p.y > 1) p.a = -p.a;
        p.x = Math.max(0, Math.min(1, p.x));
        p.y = Math.max(0, Math.min(1, p.y));
        ctx.beginPath();
        ctx.arc(left + 14 + p.x * (right - left - 28), top + 14 + p.y * (bottom - top - 28), 9, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    draw();
    const redraw = setInterval(() => reduced && draw(), 300);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(redraw);
    };
  }, []);
  return <canvas ref={ref} className="plot" style={{ aspectRatio: '360 / 240' }} role="img" aria-label={`Pistón con volumen ${fmt(V, 2)} litros`} />;
}

function Simulator() {
  const [n, setN] = useState(1);
  const [tC, setTC] = useState(25);
  const [P, setP] = useState(1);
  const T = tC + 273.15;
  const V = (n * R_ATM * T) / P;
  return (
    <>
      <div className="card">
        <Piston V={V} T={T} n={n} />
        <Slider label="n" value={n} min={0.2} max={3} step={0.1} onChange={setN} format={(v) => `${fmt(v, 1)} mol`} />
        <Slider label="T" value={tC} min={-100} max={300} step={5} onChange={setTC} format={(v) => `${v} °C`} />
        <Slider label="P" value={P} min={0.25} max={5} step={0.05} onChange={setP} format={(v) => `${fmt(v, 2)} atm`} />
        <p style={{ margin: '6px 0 0' }} data-testid="gas-volume">
          <Tex tex={`V = \\dfrac{nRT}{P} = \\dfrac{(${fmtTex(n, 2)})(0.08206)(${fmtTex(T, 2)}\\ \\text{K})}{${fmtTex(P, 2)}\\ \\text{atm}} = ${fmtTex(V, 3)}\\ \\text{L}`} />
        </p>
        <p className="small muted" style={{ margin: '6px 0 0' }}>
          Sube P y el émbolo baja (Boyle). Sube T y se expande (Charles) y las partículas se mueven más rápido. Más moles, más volumen (Avogadro).
        </p>
      </div>
      <div className="card">
        <strong>Isoterma de Boyle (n y T constantes)</strong>
        <Plot initial={{ xmin: -2, xmax: 60, ymin: -0.5, ymax: 6 }} label="Presión frente a volumen a temperatura constante">
          {(t) => (
            <>
              <Curve f={(v) => (v <= 0 ? NaN : (n * R_ATM * T) / v)} t={t} cls="c1" />
              <Dot t={t} x={V} y={P} cls="c2" r={6} />
            </>
          )}
        </Plot>
        <p className="small muted" style={{ margin: '4px 0 0' }}>Eje x: V (L). Eje y: P (atm). El producto P·V = {fmt(P * V, 3)} atm·L se mantiene constante al cambiar P.</p>
      </div>
    </>
  );
}

function Calculator() {
  const [unknown, setUnknown] = useState<'P' | 'V' | 'n' | 'T'>('V');
  const [P, setP] = useState('1');
  const [V, setV] = useState('22.4');
  const [n, setN] = useState('1');
  const [T, setT] = useState('0');
  const [pu, setPu] = useState<PUnit>('atm');
  const [vu, setVu] = useState<VUnit>('L');
  const [tu, setTu] = useState<TUnit>('°C');
  const num = (s: string) => Number(s.replace(',', '.'));
  const inp = {
    P: unknown === 'P' ? null : toAtm(num(P), pu),
    V: unknown === 'V' ? null : toL(num(V), vu),
    n: unknown === 'n' ? null : num(n),
    T: unknown === 'T' ? null : toK(num(T), tu)
  };
  const valid = Object.entries(inp).every(([, v]) => v === null || (Number.isFinite(v) && v > 0));
  const r = valid ? idealGas(inp) : null;
  const shown = r ? (r.key === 'P' ? fromAtm(r.value, pu) : r.key === 'V' ? fromL(r.value, vu) : r.key === 'T' ? fromK(r.value, tu) : r.value) : NaN;
  const unitOf = { P: pu, V: vu, n: 'mol', T: tu }[unknown];
  const setters = { P: setP, V: setV, n: setN, T: setT };
  const vals = { P, V, n, T };
  return (
    <div className="card">
      <span className="eyebrow">Incógnita</span>
      <Segmented label="Incógnita" value={unknown} onChange={setUnknown} options={[{ value: 'P', label: 'P' }, { value: 'V', label: 'V' }, { value: 'n', label: 'n' }, { value: 'T', label: 'T' }]} />
      {(['P', 'V', 'n', 'T'] as const)
        .filter((k) => k !== unknown)
        .map((k) => (
          <div key={k} style={{ display: 'grid', gridTemplateColumns: '1fr 110px', gap: 8 }}>
            <label className="field">
              <span>{{ P: 'Presión', V: 'Volumen', n: 'Moles', T: 'Temperatura' }[k]}</span>
              <input className="input" inputMode="decimal" value={vals[k]} onChange={(e) => setters[k](e.target.value)} data-testid={`gas-${k}`} />
            </label>
            {k === 'P' && (
              <label className="field">
                <span>Unidad</span>
                <select className="input" value={pu} onChange={(e) => setPu(e.target.value as PUnit)}>
                  <option>atm</option>
                  <option>kPa</option>
                  <option>mmHg</option>
                </select>
              </label>
            )}
            {k === 'V' && (
              <label className="field">
                <span>Unidad</span>
                <select className="input" value={vu} onChange={(e) => setVu(e.target.value as VUnit)}>
                  <option>L</option>
                  <option>mL</option>
                  <option value="m3">m³</option>
                </select>
              </label>
            )}
            {k === 'T' && (
              <label className="field">
                <span>Unidad</span>
                <select className="input" value={tu} onChange={(e) => setTu(e.target.value as TUnit)}>
                  <option>K</option>
                  <option>°C</option>
                </select>
              </label>
            )}
            {k === 'n' && <span />}
          </div>
        ))}
      {unknown !== 'n' && (
        <label className="field" style={{ maxWidth: 160 }}>
          <span>Unidad del resultado</span>
          {unknown === 'P' && (
            <select className="input" value={pu} onChange={(e) => setPu(e.target.value as PUnit)}>
              <option>atm</option>
              <option>kPa</option>
              <option>mmHg</option>
            </select>
          )}
          {unknown === 'V' && (
            <select className="input" value={vu} onChange={(e) => setVu(e.target.value as VUnit)}>
              <option>L</option>
              <option>mL</option>
              <option value="m3">m³</option>
            </select>
          )}
          {unknown === 'T' && (
            <select className="input" value={tu} onChange={(e) => setTu(e.target.value as TUnit)}>
              <option>K</option>
              <option>°C</option>
            </select>
          )}
        </label>
      )}
      {!valid ? (
        <p className="err">Todos los datos deben ser positivos (la temperatura en kelvin debe ser mayor que 0).</p>
      ) : (
        r && (
          <div className="ex-result" data-testid="gas-result">
            <Tex tex={`${unknown} = ${{ P: '\\dfrac{nRT}{V}', V: '\\dfrac{nRT}{P}', n: '\\dfrac{PV}{RT}', T: '\\dfrac{PV}{nR}' }[unknown]} = ${fmtTex(shown, 4)}\\ \\text{${unitOf === 'm3' ? 'm³' : unitOf}}`} />
          </div>
        )
      )}
      {valid && r && (
        <p className="small muted" style={{ marginTop: 8, marginBottom: 0 }}>
          Conversión interna a atm, L, mol y K con R = 0.08206 atm·L/(mol·K). Factores: 1 atm = 101.325 kPa = 760 mmHg; T(K) = t(°C) + 273.15.
        </p>
      )}
    </div>
  );
}

function Combined() {
  const [law, setLaw] = useState<'boyle' | 'charles' | 'gay' | 'comb'>('comb');
  const [P1, setP1] = useState(1);
  const [V1, setV1] = useState(2);
  const [t1, setT1] = useState(27);
  const [P2, setP2] = useState(0.5);
  const [t2, setT2] = useState(-23);
  const T1 = t1 + 273.15;
  const T2 = t2 + 273.15;
  let res: { key: string; value: number };
  let formula: string;
  if (law === 'boyle') {
    res = combinedGas({ P: P1, V: V1, T: 300 }, { P: P2, V: null, T: 300 });
    formula = `V_2 = \\dfrac{P_1V_1}{P_2} = \\dfrac{${P1}\\cdot ${V1}}{${P2}}`;
  } else if (law === 'charles') {
    res = combinedGas({ P: 1, V: V1, T: T1 }, { P: 1, V: null, T: T2 });
    formula = `V_2 = V_1\\dfrac{T_2}{T_1} = ${V1}\\cdot\\dfrac{${fmtTex(T2, 2)}}{${fmtTex(T1, 2)}}`;
  } else if (law === 'gay') {
    res = combinedGas({ P: P1, V: 1, T: T1 }, { P: null, V: 1, T: T2 });
    formula = `P_2 = P_1\\dfrac{T_2}{T_1} = ${P1}\\cdot\\dfrac{${fmtTex(T2, 2)}}{${fmtTex(T1, 2)}}`;
  } else {
    res = combinedGas({ P: P1, V: V1, T: T1 }, { P: P2, V: null, T: T2 });
    formula = `V_2 = V_1\\cdot\\dfrac{P_1}{P_2}\\cdot\\dfrac{T_2}{T_1} = ${V1}\\cdot\\dfrac{${P1}}{${P2}}\\cdot\\dfrac{${fmtTex(T2, 2)}}{${fmtTex(T1, 2)}}`;
  }
  const unit = res.key === 'P' ? 'atm' : 'L';
  return (
    <div className="card">
      <Segmented label="Ley" value={law} onChange={setLaw} options={[{ value: 'boyle', label: 'Boyle' }, { value: 'charles', label: 'Charles' }, { value: 'gay', label: 'Gay-Lussac' }, { value: 'comb', label: 'Combinada' }]} />
      <p className="small muted" style={{ marginTop: 0 }}>
        {{ boyle: 'T y n constantes: P₁V₁ = P₂V₂', charles: 'P y n constantes: V₁/T₁ = V₂/T₂', gay: 'V y n constantes: P₁/T₁ = P₂/T₂', comb: 'n constante: P₁V₁/T₁ = P₂V₂/T₂' }[law]}
      </p>
      {law !== 'charles' && <Slider label="P₁" value={P1} min={0.25} max={5} step={0.25} onChange={setP1} format={(v) => `${v} atm`} />}
      {law !== 'gay' && <Slider label="V₁" value={V1} min={0.5} max={20} step={0.5} onChange={setV1} format={(v) => `${v} L`} />}
      {law !== 'boyle' && <Slider label="t₁" value={t1} min={-100} max={300} step={1} onChange={setT1} format={(v) => `${v} °C`} />}
      {(law === 'boyle' || law === 'comb') && <Slider label="P₂" value={P2} min={0.25} max={5} step={0.25} onChange={setP2} format={(v) => `${v} atm`} />}
      {law !== 'boyle' && <Slider label="t₂" value={t2} min={-100} max={300} step={1} onChange={setT2} format={(v) => `${v} °C`} />}
      <div className="ex-result" style={{ marginTop: 8 }} data-testid="gas-combined">
        <Tex tex={`${formula} = ${fmtTex(res.value, 4)}\\ \\text{${unit}}`} />
      </div>
      {law !== 'boyle' && <p className="small muted" style={{ marginBottom: 0 }}>Temperaturas convertidas a kelvin: T₁ = {fmt(T1, 2)} K, T₂ = {fmt(T2, 2)} K.</p>}
    </div>
  );
}

export default function GasLab(_: LabProps) {
  const [mode, setMode] = useState<'sim' | 'calc' | 'comb'>('sim');
  return (
    <div>
      <Segmented label="Modo" value={mode} onChange={setMode} options={[{ value: 'sim', label: 'Simulador' }, { value: 'calc', label: 'PV = nRT' }, { value: 'comb', label: 'Leyes' }]} />
      {mode === 'sim' ? <Simulator /> : mode === 'calc' ? <Calculator /> : <Combined />}
    </div>
  );
}
