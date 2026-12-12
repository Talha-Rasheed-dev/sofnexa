import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Loading, PageHero } from '../components/ui.jsx';
import { ProductCard } from '../components/cards.jsx';
import { useSite } from '../context.jsx';
import { useApi } from '../hooks.js';
import { useSeo } from '../seo.jsx';

export default function Products() {
  const { s } = useSite();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const category = params.get('category') || '';
  const sort = params.get('sort') || '';
  const [term, setTerm] = useState(q);
  const [picked, setPicked] = useState([]);
  const { data, loading } = useApi('/products', { q, category, sort });

  useEffect(() => setTerm(q), [q]);
  useSeo({
    title: 'Ready-Made Software for Business in Pakistan',
    description: `School management, POS, clinic and admin panel software with flexible license plans, free demos and installation support from ${s('site_name', 'Sofnexa')}.`,
    crumb: 'Software Products',
  });

  const update = (patch) => {
    const n = new URLSearchParams(params);
    Object.entries(patch).forEach(([k, v]) => (v ? n.set(k, v) : n.delete(k)));
    setParams(n);
  };
  const toggle = (id) => setPicked((cur) => {
    if (cur.includes(id)) return cur.filter((x) => x !== id);
    if (cur.length >= 4) { window.alert('You can compare up to 4 products.'); return cur; }
    return [...cur, id];
  });

  return (
    <>
      <PageHero title="Software Products" lead="Ready-to-deploy systems with license plans, demos and free installation guidance." />
      <section className="section">
        <div className="container">
          <h2 className="visually-hidden">All products</h2>
          <form className="row g-3 mb-4" onSubmit={(e) => { e.preventDefault(); update({ q: term }); }}>
            <div className="col-md-5"><input value={term} onChange={(e) => setTerm(e.target.value)} className="form-control" placeholder="Search products..." aria-label="Search products" /></div>
            <div className="col-md-3"><select className="form-select" value={category} onChange={(e) => update({ category: e.target.value })} aria-label="Category"><option value="">All categories</option>{data && data.categories.map((c) => <option key={c}>{c}</option>)}</select></div>
            <div className="col-md-2"><select className="form-select" value={sort} onChange={(e) => update({ sort: e.target.value })} aria-label="Sort"><option value="">Newest</option><option value="price_asc">Price: low to high</option><option value="price_desc">Price: high to low</option></select></div>
            <div className="col-md-2"><button className="btn btn-gold w-100"><i className="bi bi-search" /> Search</button></div>
          </form>
          {loading && !data ? <Loading /> : (
            <div className="row g-4">
              {data && data.products.length ? data.products.map((p) => (
                <div className="col-md-6 col-lg-4" key={p.id}><ProductCard p={p} compare checked={picked.includes(p.id)} onToggle={toggle} /></div>
              )) : <p className="muted">No products match your search.</p>}
            </div>
          )}
        </div>
      </section>
      <div className={`compare-bar ${picked.length ? 'show' : ''}`}>
        <span><b>{picked.length}</b> selected (select 2-4)</span>
        <Link to={`/products/compare?${picked.map((i) => `ids[]=${i}`).join('&')}`} className={`btn btn-gold btn-sm ${picked.length < 2 ? 'disabled' : ''}`}>Compare</Link>
      </div>
    </>
  );
}
