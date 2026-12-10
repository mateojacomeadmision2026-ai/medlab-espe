import { useMemo, useRef, useState } from 'react';
import { parseLogic, truthTable, classify, CLASS_NAME, equivalent, LAWS, toText, OP_NAME, type LogicOp } from '../lib/logic';
import { Tex } from '../components/Rich';
import { Segmented } from '../components/UI';
import { Keypad, insertAt } from './common';
import type { LabProps } from './registry';

const KEYS = ['p', 'q', 'r', 's', '¬', '∧', '∨', '→', '↔', '↓', '⊻', '(', ')'];
const vf = (b: boolean) => (b ? 'V' : 'F');

function TableView({ src }: { src: string }) {
  const res = useMemo(() => {
    try {
      const tree = parseLogic(src);
      const tt = truthTable(tree);
      if (tt.vars.length > 5) return { error: 'Usa como máximo 5 variables (32 filas).' };
      return { tree, tt };
    } catch (e) {
      return { error: (e as Error).message };
    }
  }, [src]);
  if ('error' in res) return <p className="err">{res.error}</p>;
  const { tree, tt } = res;
  const cls = classify(tt.result);
  return (
    <>
      <p style={{ margin: '6px 0' }}>
        Interpretación: <Tex tex={toText(tree, true)} /> · {tt.vars.length} variables → {tt.rows} filas
      </p>
      <div className="table-scroll">
        <table className="tt" data-testid="truth-table">
          <thead>
            <tr>
              {tt.vars.map((v) => (
                <th key={v}>{v}</th>
              ))}
              {tt.columns.map((c, i) => (
                <th key={i} className={i === tt.columns.length - 1 ? 'main' : ''}>
                  <Tex tex={c.latex} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: tt.rows }, (_, r) => (
              <tr key={r}>
                {tt.vars.map((v, j) => {
                  const val = ((r >> (tt.vars.length - 1 - j)) & 1) === 0;
                  return (
                    <td key={v} className={val ? 'v' : 'f'}>
                      {vf(val)}
                    </td>
                  );
                })}
                {tt.columns.map((c, i) => (
                  <td key={i} className={`${c.values[r] ? 'v' : 'f'} ${i === tt.columns.length - 1 ? 'main' : ''}`}>
                    {vf(c.values[r])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ marginTop: 10 }} data-testid="classification">
        Resultado: <strong>{CLASS_NAME[cls]}</strong>{' '}
        <span className="muted small">
          ({tt.result.filter(Boolean).length} V y {tt.result.filter((v) => !v).length} F en la columna principal)
        </span>
      </p>
    </>
  );
}

export default function LogicLab({ preset }: LabProps) {
  const [mode, setMode] = useState<'tabla' | 'equivalencia' | 'leyes'>(preset === 'equivalencia' || preset === 'leyes' ? preset : 'tabla');
  const [src, setSrc] = useState('(p → q) ∧ p → q');
  const [a, setA] = useState('¬(p ∧ q)');
  const [b, setB] = useState('¬p ∨ ¬q');
  const [focus, setFocus] = useState<'src' | 'a' | 'b'>('src');
  const refSrc = useRef<HTMLInputElement>(null);
  const refA = useRef<HTMLInputElement>(null);
  const refB = useRef<HTMLInputElement>(null);

  const eq = useMemo(() => {
    try {
      return equivalent(parseLogic(a), parseLogic(b));
    } catch (e) {
      return { error: (e as Error).message };
    }
  }, [a, b]);

  const onKey = (k: string) => {
    if (focus === 'src') insertAt(refSrc.current, src, k, setSrc);
    if (focus === 'a') insertAt(refA.current, a, k, setA);
    if (focus === 'b') insertAt(refB.current, b, k, setB);
  };

  return (
    <div>
      <Segmented
        label="Modo"
        value={mode}
        onChange={setMode}
        options={[
          { value: 'tabla', label: 'Tabla de verdad' },
          { value: 'equivalencia', label: 'Equivalencia' },
          { value: 'leyes', label: 'Leyes' }
        ]}
      />
      {mode === 'tabla' && (
        <div className="card">
          <label className="field">
            <span>Proposición (también admite ~ & | -&gt; &lt;-&gt; xor nor)</span>
            <input ref={refSrc} className="input mono" value={src} onChange={(e) => setSrc(e.target.value)} onFocus={() => setFocus('src')} data-testid="logic-input" autoCapitalize="off" autoCorrect="off" spellCheck={false} />
          </label>
          <Keypad keys={KEYS} onKey={onKey} />
          <TableView src={src} />
          <div className="chips" style={{ marginTop: 10 }}>
            {['p ∨ ¬p', 'p ∧ ¬p', 'p → q', 'p ↓ q', 'p ⊻ q', '(p → q) ↔ (¬q → ¬p)', '(p ∧ q) → r'].map((x) => (
              <button key={x} className="chip" onClick={() => setSrc(x)}>
                {x}
              </button>
            ))}
          </div>
        </div>
      )}
      {mode === 'equivalencia' && (
        <div className="card">
          <label className="field">
            <span>Proposición A</span>
            <input ref={refA} className="input mono" value={a} onChange={(e) => setA(e.target.value)} onFocus={() => setFocus('a')} autoCapitalize="off" spellCheck={false} />
          </label>
          <label className="field">
            <span>Proposición B</span>
            <input ref={refB} className="input mono" value={b} onChange={(e) => setB(e.target.value)} onFocus={() => setFocus('b')} autoCapitalize="off" spellCheck={false} />
          </label>
          <Keypad keys={KEYS} onKey={onKey} />
          {'error' in eq ? (
            <p className="err">{eq.error}</p>
          ) : eq.equivalent ? (
            <div className="feedback ok" data-testid="equiv-result">
              <strong>Son equivalentes:</strong> <Tex tex="A \equiv B" />. Su bicondicional es una tautología: tienen la misma columna en las {1 << eq.vars.length} filas.
            </div>
          ) : (
            <div className="feedback bad" data-testid="equiv-result">
              <strong>No son equivalentes.</strong> Contraejemplo: {Object.entries(eq.counterexample!).map(([k, v]) => `${k} = ${vf(v)}`).join(', ')}.
            </div>
          )}
          <h3 style={{ marginTop: 12 }}>Tabla de A ↔ B</h3>
          {!('error' in eq) && <TableView src={`(${a}) ↔ (${b})`} />}
        </div>
      )}
      {mode === 'leyes' && (
        <div className="card">
          <p className="small muted">Cada ley se comprueba aquí mismo con su tabla de verdad. Toca una para verla.</p>
          <div className="table-scroll">
            <table className="tt">
              <thead>
                <tr>
                  <th style={{ textAlign: 'left' }}>Ley</th>
                  <th>Equivalencia</th>
                  <th>¿Se cumple?</th>
                </tr>
              </thead>
              <tbody>
                {LAWS.map((l) => {
                  const ok = equivalent(parseLogic(l.left), parseLogic(l.right)).equivalent;
                  return (
                    <tr
                      key={l.name}
                      style={{ cursor: 'pointer' }}
                      onClick={() => {
                        setA(l.left);
                        setB(l.right);
                        setMode('equivalencia');
                      }}
                    >
                      <td style={{ textAlign: 'left', whiteSpace: 'normal' }}>{l.name}</td>
                      <td>
                        <Tex tex={`${toText(parseLogic(l.left), true)} \\equiv ${toText(parseLogic(l.right), true)}`} />
                      </td>
                      <td className={ok ? 'v' : 'f'}>{ok ? 'Sí ✓' : 'No'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <h3 style={{ marginTop: 14 }}>Conectivos</h3>
          <div className="table-scroll">
            <table className="tt">
              <thead>
                <tr>
                  <th>p</th>
                  <th>q</th>
                  {(['and', 'or', 'imp', 'iff', 'nor', 'xor'] as LogicOp[]).map((op) => (
                    <th key={op} title={OP_NAME[op]}>
                      <Tex tex={toText(parseLogic(`p ${{ and: '∧', or: '∨', imp: '→', iff: '↔', nor: '↓', xor: '⊻' }[op as 'and']} q`), true)} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[0, 1, 2, 3].map((r) => {
                  const p = r < 2;
                  const q = r % 2 === 0;
                  const vals = [p && q, p || q, !p || q, p === q, !p && !q, p !== q];
                  return (
                    <tr key={r}>
                      <td className={p ? 'v' : 'f'}>{vf(p)}</td>
                      <td className={q ? 'v' : 'f'}>{vf(q)}</td>
                      {vals.map((v, i) => (
                        <td key={i} className={v ? 'v' : 'f'}>
                          {vf(v)}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
