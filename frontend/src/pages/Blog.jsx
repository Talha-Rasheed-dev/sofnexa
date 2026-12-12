import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Loading, PageHero, Pagination } from '../components/ui.jsx';
import { PostCard } from '../components/cards.jsx';
import { useSite } from '../context.jsx';
import { useApi } from '../hooks.js';
import { useSeo } from '../seo.jsx';

export default function Blog() {
  const { s } = useSite();
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || '';
  const tag = params.get('tag') || '';
  const q = params.get('q') || '';
  const page = parseInt(params.get('page') || '1', 10);
  const [term, setTerm] = useState(q);
  const { data, loading } = useApi('/posts', { category, tag, q, page });

  useEffect(() => setTerm(q), [q]);
  useSeo({
    title: 'Web, App & ERP Development Blog',
    description: `Practical guides on websites, mobile apps, ERP and business software for owners in Pakistan, written by the ${s('site_name', 'Sofnexa')} team in Sahiwal.`,
    crumb: 'Blog',
  });

  const goPage = (p) => { const n = new URLSearchParams(params); n.set('page', p); setParams(n); window.scrollTo(0, 0); };

  return (
    <>
      <PageHero title="Blog" lead="Insights, guides and news from our team." />
      <section className="section"><div className="container"><div className="row g-5">
        <div className="col-lg-8">
          <h2 className="visually-hidden">Latest articles</h2>
          {loading && !data ? <Loading /> : (
            <>
              <div className="row g-4">
                {data && data.posts.length ? data.posts.map((p) => <div className="col-md-6" key={p.id}><PostCard p={p} /></div>) : <p className="muted">No articles found.</p>}
              </div>
              {data && <div className="mt-5"><Pagination page={data.page} last={data.last_page} onPage={goPage} /></div>}
            </>
          )}
        </div>
        <div className="col-lg-4">
          <div className="sidebar-box">
            <form onSubmit={(e) => { e.preventDefault(); setParams(term ? { q: term } : {}); }}>
              <div className="input-group"><input value={term} onChange={(e) => setTerm(e.target.value)} className="form-control" placeholder="Search..." aria-label="Search articles" /><button className="btn btn-gold" aria-label="Search"><i className="bi bi-search" /></button></div>
            </form>
          </div>
          <div className="sidebar-box"><h2 className="h5">Categories</h2>
            {data && data.categories.map((c) => <Link key={c} className={`chip d-inline-block mb-2 me-1 ${category === c ? 'on' : ''}`} to={`/blog?category=${encodeURIComponent(c)}`}>{c}</Link>)}
          </div>
          <div className="sidebar-box"><h2 className="h5">Tags</h2>
            {data && data.tags.map((t) => <Link key={t} className="tag" to={`/blog?tag=${encodeURIComponent(t)}`}>#{t}</Link>)}
          </div>
        </div>
      </div></div></section>
    </>
  );
}
