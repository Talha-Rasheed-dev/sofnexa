import { Link, useParams } from 'react-router-dom';
import { Loading, PageHero } from '../components/ui.jsx';
import Html from '../components/Html.jsx';
import NotFound from './NotFound.jsx';
import { useSite } from '../context.jsx';
import { useApi } from '../hooks.js';
import { useSeo } from '../seo.jsx';

export default function Legal() {
  const { slug } = useParams();
  const { legal } = useSite();
  const { data, loading, error } = useApi(`/pages/${slug}`);
  const page = data && data.page;
  useSeo(page ? { title: page.title, crumb: page.title } : { title: 'Legal', robots: 'noindex,follow' });

  if (error && error.status === 404) return <NotFound />;
  if (loading || !page) return <Loading />;

  return (
    <>
      <PageHero title={page.title} />
      <section className="section"><div className="container"><div className="row g-5">
        <div className="col-lg-8"><Html html={page.content} /></div>
        <div className="col-lg-4"><div className="sidebar-box"><h2 className="h5">Legal</h2>
          {legal.map((l) => <Link key={l.slug} className={`d-block py-2 ${l.slug === slug ? 'text-white fw-bold' : ''}`} to={`/legal/${l.slug}`}>{l.title}</Link>)}
        </div></div>
      </div></div></section>
    </>
  );
}
