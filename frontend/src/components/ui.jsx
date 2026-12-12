import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { img } from '../lib.js';
import { useTheme } from '../context.jsx';

export function ThemeToggle({ className = 'theme-toggle' }) {
  const [, toggle] = useTheme();
  return (
    <button type="button" className={className} onClick={toggle} aria-label="Toggle dark / light mode" title="Dark / Light mode">
      <i className="bi bi-sun-fill i-sun" /><i className="bi bi-moon-stars-fill i-moon" />
    </button>
  );
}

export function Loading({ label = 'Loading...' }) {
  return (
    <div className="text-center py-5 muted" role="status">
      <div className="spinner-border spinner-border-sm me-2" aria-hidden="true" />{label}
    </div>
  );
}

export function Alert({ ok, errors, error }) {
  const list = [];
  if (errors) Object.values(errors).forEach((v) => (Array.isArray(v) ? v : [v]).forEach((m) => list.push(m)));
  if (error) list.push(error);
  return (
    <>
      {ok && <div className="alert-ok mb-4"><i className="bi bi-check-circle me-2" />{ok}</div>}
      {list.length > 0 && <div className="alert alert-danger mb-4">{list.map((m, i) => <div key={i}>{m}</div>)}</div>}
    </>
  );
}

export function Thumb({ src, alt = '', icon = 'bi-window-stack' }) {
  return (
    <div className="thumb">
      {src ? <img src={img(src)} alt={alt} width="800" height="500" loading="lazy" decoding="async" /> : <i className={`bi ${icon} ph`} aria-hidden="true" />}
    </div>
  );
}

export function Modal({ show, onClose, title, children, footer }) {
  useEffect(() => {
    if (!show) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [show, onClose]);
  if (!show) return null;
  return (
    <>
      <div className="modal fade show d-block" tabIndex="-1" role="dialog" aria-modal="true" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header"><div className="modal-title h5">{title}</div><button type="button" className="btn-close" aria-label="Close" onClick={onClose} /></div>
            <div className="modal-body">{children}</div>
            {footer && <div className="modal-footer">{footer}</div>}
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show" />
    </>
  );
}

export function Accordion({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="accordion">
      {items.map(([q, a], i) => (
        <div className="accordion-item" key={q} style={{ background: 'var(--card)', borderColor: 'var(--line)' }}>
          <h3 className="accordion-header">
            <button className={`accordion-button ${open === i ? '' : 'collapsed'}`} style={{ background: 'transparent', color: 'var(--fg)', fontFamily: 'Inter, sans-serif', fontSize: '1rem' }}
              type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>{q}</button>
          </h3>
          <div className={`accordion-collapse collapse ${open === i ? 'show' : ''}`}><div className="accordion-body muted">{a}</div></div>
        </div>
      ))}
    </div>
  );
}

export function PageHero({ title, lead, crumb }) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="breadcrumbs mb-3"><Link to="/">Home</Link> / {crumb || title}</div>
        <h1>{title}</h1>
        {lead && <p className="section-lead mt-3 mb-0">{lead}</p>}
      </div>
    </section>
  );
}

/** Counts up from 0 when scrolled into view. The real number is rendered first so crawlers read it. */
export function Counter({ value, suffix = '' }) {
  const ref = useRef(null);
  const [text, setText] = useState(`${value}${suffix}`);
  useEffect(() => {
    setText(`${value}${suffix}`);
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    let raf;
    const io = new IntersectionObserver((en) => {
      if (!en[0].isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t) => {
        const p = Math.min((t - t0) / 1400, 1);
        setText(`${Math.floor(Number(value) * p)}${suffix}`);
        if (p < 1) raf = requestAnimationFrame(step); else setText(`${value}${suffix}`);
      };
      raf = requestAnimationFrame(step);
    });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value, suffix]);
  return <span ref={ref}>{text}</span>;
}

/**
 * Endless slow loop (portfolio slider, tech marquee). Children are rendered once for the real content;
 * the extra copies needed to fill the width are marked aria-hidden + inert so crawlers and screen readers ignore them.
 */
export function Loop({ className, speed = 40, children }) {
  const box = useRef(null);
  const first = useRef(null);
  const [cfg, setCfg] = useState({ copies: 0, w: 0 });
  const [live, setLive] = useState(false);

  useLayoutEffect(() => {
    const measure = () => {
      if (!box.current || !first.current) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setLive(false); return; }
      const w = first.current.offsetWidth;
      if (!w) return;
      setCfg({ copies: Math.ceil(box.current.clientWidth / w), w });
      setLive(true);
    };
    measure();
    const ro = 'ResizeObserver' in window ? new ResizeObserver(measure) : null;
    if (ro) ro.observe(box.current);
    window.addEventListener('load', measure);
    return () => { if (ro) ro.disconnect(); window.removeEventListener('load', measure); };
  }, [children]);

  const trackClass = className.includes('slider') ? 'slider-track' : 'marquee-track';
  return (
    <div ref={box} className={`${className} ${live ? 'is-live' : ''}`} aria-label={className.includes('slider') ? 'Portfolio projects' : undefined}>
      <div className={trackClass} style={live ? { '--loop': `${cfg.w}px`, '--dur': `${cfg.w / speed}s` } : undefined}>
        <div className="loop-set" ref={first}>{children}</div>
        {Array.from({ length: live ? cfg.copies : 0 }).map((_, i) => (
          <div className="loop-set" key={i} aria-hidden="true" inert="">{children}</div>
        ))}
      </div>
    </div>
  );
}

export function Pagination({ page, last, onPage }) {
  if (last <= 1) return null;
  const pages = Array.from({ length: last }, (_, i) => i + 1);
  return (
    <nav aria-label="Pagination"><ul className="pagination">
      {pages.map((p) => <li key={p} className={`page-item ${p === page ? 'active' : ''}`}><button className="page-link" onClick={() => onPage(p)}>{p}</button></li>)}
    </ul></nav>
  );
}
