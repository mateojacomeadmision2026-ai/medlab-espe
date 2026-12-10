// Renderizado de texto enriquecido con fórmulas KaTeX (empaquetado localmente, sin CDN).
import { memo, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { splitRich, KATEX_MACROS } from '../lib/rich';

const cache = new Map<string, string>();

export function texToHtml(tex: string, display = false): string {
  const key = `${display ? 'D' : 'I'}${tex}`;
  const hit = cache.get(key);
  if (hit) return hit;
  let html: string;
  try {
    html = katex.renderToString(tex, { displayMode: display, throwOnError: false, macros: { ...KATEX_MACROS }, strict: 'ignore', output: 'htmlAndMathml' });
  } catch {
    html = tex;
  }
  cache.set(key, html);
  return html;
}

export const Tex = memo(function Tex({ tex, display = false }: { tex: string; display?: boolean }) {
  const html = useMemo(() => texToHtml(tex, display), [tex, display]);
  return display ? <div className="math-scroll" dangerouslySetInnerHTML={{ __html: html }} /> : <span dangerouslySetInnerHTML={{ __html: html }} />;
});

export const Rich = memo(function Rich({ text, as = 'span' }: { text: string; as?: 'span' | 'p' | 'div' }) {
  const parts = useMemo(() => splitRich(text), [text]);
  const children = parts.map((p, i) =>
    p.k === 'math' ? <Tex key={i} tex={p.v} display={p.display} /> : p.k === 'bold' ? <strong key={i}>{p.v}</strong> : <span key={i}>{p.v}</span>
  );
  const Tag = as;
  return <Tag>{children}</Tag>;
});
