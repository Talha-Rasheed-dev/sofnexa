import { Link, useSearchParams } from 'react-router-dom';
import { Loading, PageHero } from '../components/ui.jsx';
import { ProjectCard } from '../components/cards.jsx';
import { useSite } from '../context.jsx';
import { useApi } from '../hooks.js';
import { useSeo } from '../seo.jsx';

export default function Portfolio() {
  const { s } = useSite();
  const [params] = useSearchParams();
  const category = params.get('category') || '';
  const { data, loading } = useApi('/projects', { category });

  useSeo({
    title: 'Portfolio: Websites & Mobile Apps We Built',
    description: `Browse websites, e-commerce stores, POS systems and mobile apps delivered by ${s('site_name', 'Sofnexa')} for clients in Pakistan, the UAE and abroad.`,
    crumb: 'Portfolio',
  });

  return (
    <>
      <PageHero title="Portfolio" lead="Real projects, real results. Explore what we have built." />
      <section className="section">
        <div className="container">
          <h2 className="visually-hidden">All projects</h2>
          <div className="filter-bar">
            <Link className={`chip ${!category ? 'on' : ''}`} to="/portfolio">All</Link>
            {data && data.categories.map((c) => <Link key={c} className={`chip ${category === c ? 'on' : ''}`} to={`/portfolio?category=${encodeURIComponent(c)}`}>{c}</Link>)}
          </div>
          {loading && !data ? <Loading /> : (
            <div className="row g-4">
              {data && data.projects.length ? data.projects.map((p) => <div className="col-md-6 col-lg-4" key={p.id}><ProjectCard p={p} /></div>) : <p className="muted">No projects found.</p>}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
