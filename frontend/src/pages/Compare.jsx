import { Link, useSearchParams } from 'react-router-dom';
import { Loading, PageHero } from '../components/ui.jsx';
import { useApi } from '../hooks.js';
import { lines, money } from '../lib.js';
import { useSeo } from '../seo.jsx';

export default function Compare() {
  const [params] = useSearchParams();
  const ids = params.getAll('ids[]');
  const { data, loading } = useApi('/products/compare', { ids });
  useSeo({ title: 'Compare Products', robots: 'noindex,follow', crumb: 'Compare Products' });
  const products = data ? data.products : [];

  return (
    <>
      <PageHero title="Compare Products" />
      <section className="section"><div className="container">
        {loading && !data ? <Loading /> : products.length < 2 ? (
          <p className="muted">Select at least two products from the <Link to="/products">products page</Link> to compare.</p>
        ) : (
          <div className="table-responsive form-panel p-0">
            <table className="table compare-table align-middle mb-0">
              <thead><tr><th />{products.map((p) => <th className="text-center py-4" style={{ minWidth: 210 }} key={p.id}><Link to={`/products/${p.slug}`} className="text-white fs-5 d-block">{p.title}</Link></th>)}</tr></thead>
              <tbody>
                <tr><th>Category</th>{products.map((p) => <td className="text-center" key={p.id}>{p.category}</td>)}</tr>
                <tr><th>Starting price</th>{products.map((p) => <td className="text-center price" key={p.id}>{money(p.price)}</td>)}</tr>
                <tr><th>Summary</th>{products.map((p) => <td className="text-center small" key={p.id}>{p.short_desc}</td>)}</tr>
                <tr><th>License plans</th>{products.map((p) => <td className="small" key={p.id}>{p.plans.map((pl) => <div key={pl.name}>{pl.name}: <b className="text-warning">{money(pl.price)}</b></div>)}</td>)}</tr>
                <tr><th>Features</th>{products.map((p) => <td key={p.id}><ul className="check-list small">{lines(p.features).map((f) => <li key={f}>{f}</li>)}</ul></td>)}</tr>
                <tr><th>Live demo</th>{products.map((p) => <td className="text-center" key={p.id}>{p.demo_enabled ? <i className="bi bi-check-circle-fill text-success" /> : <i className="bi bi-x-circle text-secondary" />}</td>)}</tr>
                <tr><th /> {products.map((p) => <td className="text-center" key={p.id}><Link to={`/products/${p.slug}`} className="btn btn-gold btn-sm">View / Buy</Link></td>)}</tr>
              </tbody>
            </table>
          </div>
        )}
      </div></section>
    </>
  );
}
