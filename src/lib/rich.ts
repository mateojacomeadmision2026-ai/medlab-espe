// Divide texto enriquecido en partes: texto, **negrita**, $fórmula$ y $$fórmula en bloque$$.
export type RichPart = { k: 'text'; v: string } | { k: 'bold'; v: string } | { k: 'math'; v: string; display: boolean };

export function splitRich(src: string): RichPart[] {
  const out: RichPart[] = [];
  let i = 0;
  let buf = '';
  const flush = () => {
    if (!buf) return;
    const parts = buf.split(/\*\*(.+?)\*\*/g);
    parts.forEach((p, idx) => {
      if (!p) return;
      out.push(idx % 2 === 1 ? { k: 'bold', v: p } : { k: 'text', v: p });
    });
    buf = '';
  };
  while (i < src.length) {
    if (src[i] === '\\' && src[i + 1] === '$') {
      buf += '$';
      i += 2;
      continue;
    }
    if (src[i] === '$') {
      const display = src[i + 1] === '$';
      const open = display ? 2 : 1;
      const close = src.indexOf(display ? '$$' : '$', i + open);
      if (close < 0) {
        buf += src.slice(i);
        break;
      }
      flush();
      out.push({ k: 'math', v: src.slice(i + open, close), display });
      i = close + open;
      continue;
    }
    buf += src[i++];
  }
  flush();
  return out;
}

export const KATEX_MACROS: Record<string, string> = {
  '\\arcsen': '\\operatorname{arcsen}',
  '\\sen': '\\operatorname{sen}',
  '\\arccot': '\\operatorname{arccot}'
};
