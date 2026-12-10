import { useEffect, useState, type ReactNode } from 'react';
import { IconBack, IconChevron, IconHome, IconBook, IconFlask, IconChart } from './Icons';
import { back, go } from '../lib/router';

export function tap() {
  // Respuesta táctil donde el navegador la admite (Android); en iOS Safari no existe y se usa solo la animación.
  try {
    if (document.documentElement.dataset.motion !== 'reduce') navigator.vibrate?.(8);
  } catch {
    /* sin vibración */
  }
}

export function TopBar({ title, backTo, backLabel, always }: { title: string; backTo?: string; backLabel?: string; always?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`topbar${scrolled ? ' scrolled' : ''}${always ? ' always' : ''}`}>
      <div className="topbar-inner">
        {backTo ? (
          <button className="back-btn" onClick={() => back(backTo)} aria-label={`Volver a ${backLabel ?? 'la pantalla anterior'}`}>
            <IconBack size={22} />
            <span>{backLabel ?? 'Atrás'}</span>
          </button>
        ) : (
          <span className="topbar-spacer" />
        )}
        <div className="topbar-title" aria-hidden={!scrolled && !always}>
          {title}
        </div>
        <span className="topbar-spacer" />
      </div>
    </header>
  );
}

const TABS = [
  { id: 'inicio', label: 'Inicio', href: '/', Icon: IconHome },
  { id: 'aprender', label: 'Aprender', href: '/aprender', Icon: IconBook },
  { id: 'labs', label: 'Laboratorios', href: '/labs', Icon: IconFlask },
  { id: 'progreso', label: 'Progreso', href: '/progreso', Icon: IconChart }
] as const;

export function TabBar({ active }: { active: string }) {
  return (
    <nav className="tabbar" aria-label="Navegación principal">
      <div className="tabbar-inner">
        {TABS.map(({ id, label, href, Icon }) => (
          <button
            key={id}
            className="tab"
            aria-current={active === id ? 'page' : undefined}
            onClick={() => {
              tap();
              if (active === id) window.scrollTo({ top: 0, behavior: 'smooth' });
              go(href);
            }}
          >
            <Icon />
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}

export function Row({ icon, title, sub, onClick, right, testId }: { icon?: ReactNode; title: ReactNode; sub?: ReactNode; onClick?: () => void; right?: ReactNode; testId?: string }) {
  return (
    <button
      className="row"
      data-testid={testId}
      onClick={() => {
        tap();
        onClick?.();
      }}
    >
      {icon}
      <span className="grow">
        <span className="title">{title}</span>
        {sub && <span className="sub">{sub}</span>}
      </span>
      {right}
      <IconChevron className="chev" />
    </button>
  );
}

export function Segmented<T extends string>({ value, options, onChange, label }: { value: T; options: { value: T; label: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.value}
          aria-pressed={o.value === value}
          onClick={() => {
            tap();
            onChange(o.value);
          }}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Slider({ label, value, min, max, step, onChange, format }: { label: ReactNode; value: number; min: number; max: number; step: number; onChange: (v: number) => void; format?: (v: number) => string }) {
  const id = `s-${String(label).replace(/\W/g, '')}-${min}-${max}`;
  return (
    <div className="slider">
      <label htmlFor={id}>{label}</label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
      <output htmlFor={id}>{format ? format(value) : Number(value.toFixed(3))}</output>
    </div>
  );
}

export function Toast({ text, onDone }: { text: string; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2600);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div className="toast" role="status">
      {text}
    </div>
  );
}

export function Empty({ icon, title, children }: { icon: string; title: string; children?: ReactNode }) {
  return (
    <div className="empty">
      <span className="big" aria-hidden>
        {icon}
      </span>
      <strong>{title}</strong>
      {children && <div className="small" style={{ marginTop: 6 }}>{children}</div>}
    </div>
  );
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100);
  return (
    <div className="progress-bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <i style={{ width: `${pct}%` }} />
    </div>
  );
}
