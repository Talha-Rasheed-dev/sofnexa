import { useEffect, useState } from 'react';
import { Alert, Loading } from '../components/ui.jsx';
import { adm } from './adminApi.js';

export default function SitemapPage() {
  const [d, setD] = useState(null);
  const [flash, setFlash] = useState('');
  const load = () => adm('/sitemap').then(setD);
  useEffect(() => { load(); }, []);
  if (!d) return <Loading />;

  const act = async (method) => {
    if (method === 'DELETE' && !window.confirm('Remove the generated file?')) return;
    const r = await adm('/sitemap', { method });
    setFlash(r.message);
    load();
  };

  return (
    <>
      <h1 className="h4 mb-3">Sitemap / SEO</h1>
      <Alert ok={flash} />
      <div className="row g-4">
        <div className="col-xl-7">
          <div className="card p-4">
            <h2 className="h5 mb-1"><i className="bi bi-diagram-2 me-2" />XML Sitemap</h2>
            <p className="text-secondary small">Creates <code>public/sitemap.xml</code> with all pages, services, projects, products, blog posts and legal pages. Once generated it is kept up to date automatically when you save a project, product, article, service or legal page.</p>
            <div className="adm-kv"><span className="text-secondary">Status</span>{d.exists ? <b className="text-success"><i className="bi bi-check-circle-fill" /> Generated</b> : <b className="text-warning">Not generated (live sitemap in use)</b>}</div>
            {d.exists && <div className="adm-kv"><span className="text-secondary">Last generated</span><b>{new Date(d.updated).toLocaleString()}</b></div>}
            {d.exists && <div className="adm-kv"><span className="text-secondary">URLs in file</span><b>{d.count}</b></div>}
            <div className="adm-kv"><span className="text-secondary">Sitemap URL</span><a href="/sitemap.xml" target="_blank" rel="noopener noreferrer">{d.url}</a></div>
            <div className="d-flex flex-wrap gap-2 mt-4">
              <button className="btn btn-gold" onClick={() => act('POST')}><i className="bi bi-arrow-repeat" /> {d.exists ? 'Regenerate' : 'Generate'} sitemap</button>
              <a className="btn btn-outline-secondary" href="/sitemap.xml" target="_blank" rel="noopener noreferrer"><i className="bi bi-eye" /> View</a>
              {d.exists && <button className="btn btn-outline-danger" onClick={() => act('DELETE')}><i className="bi bi-trash" /> Remove file</button>}
            </div>
            <div className="alert alert-warning small mt-4 mb-0"><i className="bi bi-exclamation-triangle me-1" /> URLs are written using the address you are using right now (<b>{d.base}</b>). Generate the sitemap from your <b>live domain</b> admin panel, otherwise Google will see localhost links.</div>
          </div>
        </div>
        <div className="col-xl-5">
          <div className="card p-4 mb-4"><h2 className="h6">Included content</h2>
            {Object.entries(d.counts).map(([l, n]) => <div className="d-flex justify-content-between py-1" key={l}><span className="text-secondary">{l}</span><b>{n}</b></div>)}
          </div>
          <div className="card p-4"><h2 className="h6">After generating</h2>
            <ol className="small text-secondary ps-3 mb-0"><li>Open Google Search Console &rarr; Sitemaps</li><li>Submit <code>sitemap.xml</code></li><li>Also submit it in Bing Webmaster Tools</li></ol></div>
        </div>
      </div>
    </>
  );
}
