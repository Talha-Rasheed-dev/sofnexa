import { Link } from 'react-router-dom';
import { Thumb } from './ui.jsx';
import { csv, fmtDate, limit, money } from '../lib.js';

export function ProjectCard({ p, slide }) {
  return (
    <Link to={`/portfolio/${p.slug}`} className={`card-x d-block text-decoration-none ${slide ? '' : 'reveal'}`}>
      <Thumb src={p.image} alt={`${p.title} - ${p.category || ''} project`} icon="bi-window-stack" />
      <div className="mt-3">
        <span className="tag gold-t">{p.category}</span>
        <h3 className="mt-1 mb-2">{p.title}</h3>
        <p className="mb-3">{p.short_desc}</p>
        {csv(p.tech).slice(0, 3).map((t) => <span className="tag" key={t}>{t}</span>)}
      </div>
    </Link>
  );
}

export function ProductCard({ p, compare, checked, onToggle }) {
  return (
    <div className="card-x reveal d-flex flex-column">
      {compare && (
        <label className="cmp-check"><input type="checkbox" className="cmp-input" checked={checked} onChange={() => onToggle(p.id)} /> Compare</label>
      )}
      <Link to={`/products/${p.slug}`} aria-label={p.title} tabIndex={-1}><Thumb src={p.image} alt={p.title} icon="bi-box-seam" /></Link>
      <div className="mt-3 flex-grow-1">
        <span className="tag gold-t">{p.category}</span>
        <h3 className="mt-1"><Link to={`/products/${p.slug}`} className="text-white">{p.title}</Link></h3>
        <p>{p.short_desc}</p>
      </div>
      <div className="d-flex justify-content-between align-items-center mt-2">
        <div><small className="muted d-block">Starting from</small><span className="price">{money(p.price)}</span></div>
        <Link to={`/products/${p.slug}`} className="btn btn-ghost btn-sm">Details</Link>
      </div>
    </div>
  );
}

export function PostCard({ p }) {
  return (
    <Link to={`/blog/${p.slug}`} className="card-x d-block text-decoration-none reveal">
      <Thumb src={p.image} alt={p.title} icon="bi-journal-richtext" />
      <div className="mt-3">
        <small className="muted">{fmtDate(p.created_at, { year: 'numeric', month: 'short', day: '2-digit' })} &middot; <span className="text-warning">{p.category}</span></small>
        <h3 className="mt-2">{p.title}</h3>
        <p className="mb-0">{limit(p.excerpt, 110)}</p>
      </div>
    </Link>
  );
}
