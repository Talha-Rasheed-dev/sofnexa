import { Link, useParams } from 'react-router-dom';
import { Loading, PageHero } from '../components/ui.jsx';
import { ProjectCard } from '../components/cards.jsx';
import NotFound from './NotFound.jsx';
import { useApi } from '../hooks.js';
import { csv, img, limit, lines } from '../lib.js';
import { useSeo } from '../seo.jsx';

export default function ProjectDetail() {
  const { slug } = useParams();
  const { data, loading, error } = useApi(`/projects/${slug}`);
  const p = data && data.project;

  useSeo(p ? {
    title: p.title,
    description: limit(`${p.short_desc || ''} ${p.solution || ''}`.trim(), 158),
    crumb: `Portfolio / ${p.title}`,
    ld: [{ '@type': 'CreativeWork', name: p.title, description: p.short_desc, image: `${window.location.origin}${img(p.image)}`, genre: p.category, url: window.location.href, creator: { '@id': `${window.location.origin}/#org` } }],
  } : { title: 'Project', robots: 'noindex,follow' });

  if (error && error.status === 404) return <NotFound />;
  if (loading || !p) return <Loading />;

  return (
    <>
      <PageHero title={p.title} crumb={`Portfolio / ${p.title}`} lead={p.short_desc} />
      <section className="section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-8">
              <div className="thumb mb-5 reveal" style={{ aspectRatio: '16/9' }}>
                {p.image ? <img src={img(p.image)} alt={`${p.title} - ${p.category} project`} width="800" height="500" fetchpriority="high" /> : <i className="bi bi-window-stack ph" style={{ fontSize: '5rem' }} />}
              </div>
              {[['challenge', 'The challenge', 'bi-exclamation-diamond'], ['solution', 'What we built', 'bi-lightbulb']].map(([k, h, ic]) => p[k] && (
                <div className="mb-5 reveal" key={k}><h2><i className={`bi ${ic} text-warning me-2`} />{h}</h2><p className="muted">{p[k]}</p></div>
              ))}
              {p.features && <div className="mb-5 reveal"><h2><i className="bi bi-stars text-warning me-2" />Key features</h2><ul className="check-list">{lines(p.features).map((f) => <li key={f}>{f}</li>)}</ul></div>}
              {p.results && (
                <div className="mb-5 reveal"><h2><i className="bi bi-graph-up-arrow text-warning me-2" />Results</h2>
                  <div className="row g-3">{lines(p.results).map((r) => <div className="col-md-4" key={r}><div className="card-x text-center"><b className="gold" style={{ fontSize: '1.15rem' }}>{r}</b></div></div>)}</div>
                </div>
              )}
              {p.gallery && <div className="gallery row g-3 reveal">{lines(p.gallery).map((g) => <div className="col-md-6" key={g}><img src={img(g)} alt="" loading="lazy" /></div>)}</div>}
            </div>
            <div className="col-lg-4">
              <div className="sidebar-box" style={{ position: 'sticky', top: 100 }}>
                <h2 className="h5 mb-3">Project info</h2>
                {p.client && <div className="kv"><span>Client</span><b>{p.client}</b></div>}
                <div className="kv"><span>Category</span><b>{p.category}</b></div>
                {csv(p.tech).length > 0 && <div className="py-3"><span className="muted d-block mb-2">Technology stack</span>{csv(p.tech).map((t) => <span className="tag gold-t" key={t}>{t}</span>)}</div>}
                {p.demo_url && p.demo_url !== '#' && <a href={p.demo_url} target="_blank" rel="noopener noreferrer" className="btn btn-gold w-100 mb-2"><i className="bi bi-box-arrow-up-right me-1" /> Live demo</a>}
                <Link to="/start-project" className="btn btn-ghost w-100">Start a similar project</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {data.related.length > 0 && (
        <section className="section section-alt"><div className="container"><h2 className="section-title mb-4">More projects</h2>
          <div className="row g-4">{data.related.map((r) => <div className="col-md-6 col-lg-4" key={r.id}><ProjectCard p={r} /></div>)}</div></div></section>
      )}
    </>
  );
}
