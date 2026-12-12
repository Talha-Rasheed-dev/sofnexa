import { Link, useParams } from 'react-router-dom';
import { Loading, PageHero } from '../components/ui.jsx';
import Html from '../components/Html.jsx';
import NotFound from './NotFound.jsx';
import { useSite } from '../context.jsx';
import { useApi } from '../hooks.js';
import { csv, fmtDate, img, limit } from '../lib.js';
import { useSeo } from '../seo.jsx';

export default function Post() {
  const { slug } = useParams();
  const { s } = useSite();
  const { data, loading, error } = useApi(`/posts/${slug}`);
  const p = data && data.post;

  useSeo(p ? {
    title: p.meta_title || p.title, description: p.meta_description || p.excerpt, image: p.image, type: 'article',
    crumb: `Blog / ${limit(p.title, 40)}`,
    ld: [{ '@type': 'BlogPosting', headline: p.title, datePublished: new Date(p.created_at).toISOString(), dateModified: new Date(p.updated_at).toISOString(), description: p.meta_description || p.excerpt, author: { '@type': 'Organization', name: s('site_name', 'Sofnexa') }, image: `${window.location.origin}${img(p.image)}` }],
  } : { title: 'Article', robots: 'noindex,follow' });

  if (error && error.status === 404) return <NotFound />;
  if (loading || !p) return <Loading />;
  const url = encodeURIComponent(window.location.href);

  return (
    <>
      <PageHero title={p.title} crumb={`Blog / ${limit(p.title, 40)}`} />
      <section className="section"><div className="container"><div className="row g-5">
        <div className="col-lg-8">
          <div className="muted mb-3"><i className="bi bi-calendar3 me-1" />{fmtDate(p.created_at, { year: 'numeric', month: 'long', day: '2-digit' })} &middot; <Link to={`/blog?category=${encodeURIComponent(p.category)}`}>{p.category}</Link></div>
          {p.image && <img src={img(p.image)} className="w-100 rounded-4 mb-4" alt={p.title} width="1200" height="630" />}
          <Html html={p.content} />
          <div className="mt-4">{csv(p.tags).map((t) => <Link className="tag" key={t} to={`/blog?tag=${encodeURIComponent(t)}`}>#{t}</Link>)}</div>
          <div className="mt-4 d-flex gap-2 align-items-center"><span className="muted">Share:</span>
            <a className="btn btn-ghost btn-sm" target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp" href={`https://wa.me/?text=${encodeURIComponent(p.title + ' ')}${url}`}><i className="bi bi-whatsapp" /></a>
            <a className="btn btn-ghost btn-sm" target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook" href={`https://www.facebook.com/sharer/sharer.php?u=${url}`}><i className="bi bi-facebook" /></a>
            <a className="btn btn-ghost btn-sm" target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn" href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`}><i className="bi bi-linkedin" /></a>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="sidebar-box"><h2 className="h5">Need a software partner?</h2><p className="muted">Get a free consultation from the {s('site_name', 'Sofnexa')} team.</p><Link to="/start-project" className="btn btn-gold w-100">Start a project</Link></div>
          <div className="sidebar-box"><h2 className="h5">Related articles</h2>
            {data.related.map((r) => <Link key={r.id} to={`/blog/${r.slug}`} className="d-block py-2 border-bottom" style={{ borderColor: 'var(--line)' }}>{r.title}</Link>)}
          </div>
        </div>
      </div></div></section>
    </>
  );
}
