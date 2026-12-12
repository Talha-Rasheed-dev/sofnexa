import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Alert, Loading, Modal, PageHero } from '../components/ui.jsx';
import { ProductCard } from '../components/cards.jsx';
import NotFound from './NotFound.jsx';
import { useSite } from '../context.jsx';
import { useApi, useForm } from '../hooks.js';
import { api, img, lines, money } from '../lib.js';
import { useSeo } from '../seo.jsx';

function DemoModal({ show, onClose, slug }) {
  const f = useForm({ name: '', email: '', phone: '', message: '' });
  const [done, setDone] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    f.setBusy(true); f.setErrors({});
    try { const r = await api(`/products/${slug}/demo`, { method: 'POST', body: f.values }); setDone(r.message); f.reset(); }
    catch (err) { f.setErrors(err.errors || { error: [err.message] }); }
    f.setBusy(false);
  };
  return (
    <Modal show={show} onClose={() => { setDone(''); onClose(); }} title="Request a demo">
      <form onSubmit={submit}>
        <Alert ok={done} errors={f.errors} />
        <div className="row g-3">
          <div className="col-12"><input className="form-control" placeholder="Name *" required {...f.bind('name')} /></div>
          <div className="col-md-6"><input type="email" className="form-control" placeholder="Email *" required {...f.bind('email')} /></div>
          <div className="col-md-6"><input className="form-control" placeholder="Phone" {...f.bind('phone')} /></div>
          <div className="col-12"><textarea rows="3" className="form-control" placeholder="Anything we should know?" {...f.bind('message')} /></div>
        </div>
        <div className="text-end mt-3"><button className="btn btn-gold" disabled={f.busy}>{f.busy ? 'Sending...' : 'Request demo'}</button></div>
      </form>
    </Modal>
  );
}

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { s } = useSite();
  const { data, loading, error } = useApi(`/products/${slug}`);
  const p = data && data.product;
  const f = useForm({ name: '', email: '', phone: '', payment_method: '', notes: '' });
  const [plan, setPlan] = useState('');
  const [demo, setDemo] = useState(false);

  useEffect(() => { if (p && p.plans.length) setPlan(p.plans[0].name); }, [p]);
  useSeo(p ? {
    title: p.title, description: p.short_desc, crumb: `Products / ${p.title}`,
    ld: [{ '@type': 'Product', name: p.title, description: p.short_desc, image: `${window.location.origin}${img(p.image)}`, category: p.category, brand: { '@type': 'Brand', name: s('site_name', 'Sofnexa') }, offers: { '@type': 'Offer', priceCurrency: 'PKR', price: p.price, availability: 'https://schema.org/InStock', url: window.location.href } }],
  } : { title: 'Product', robots: 'noindex,follow' });

  if (error && error.status === 404) return <NotFound />;
  if (loading || !p) return <Loading />;

  const chosen = p.plans.find((x) => x.name === plan);
  const total = chosen ? chosen.price : p.price;

  const buy = async (e) => {
    e.preventDefault();
    f.setBusy(true); f.setErrors({});
    try {
      const r = await api(`/products/${slug}/purchase`, { method: 'POST', body: { ...f.values, license_plan: plan } });
      navigate(`/order/${r.order_no}`);
    } catch (err) { f.setErrors(err.errors || { error: [err.message] }); f.setBusy(false); }
  };

  return (
    <>
      <PageHero title={p.title} crumb={`Products / ${p.title}`} lead={p.short_desc} />
      <section className="section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-7">
              <div className="thumb mb-4 reveal" style={{ aspectRatio: '16/10' }}>
                {p.image ? <img src={img(p.image)} alt={p.title} width="800" height="500" fetchpriority="high" /> : <i className="bi bi-box-seam ph" style={{ fontSize: '5rem' }} />}
              </div>
              {p.gallery && <div className="gallery row g-3 mb-4">{lines(p.gallery).map((g) => <div className="col-6 col-md-4" key={g}><img src={img(g)} alt="Screenshot" loading="lazy" /></div>)}</div>}
              <h2>Overview</h2><p className="muted">{p.description}</p>
              <h2 className="mt-4">Features</h2>
              <div className="row"><div className="col-md-6"><ul className="check-list">{lines(p.features).map((x) => <li key={x}>{x}</li>)}</ul></div></div>
            </div>
            <div className="col-lg-5">
              <form className="form-panel" onSubmit={buy} style={{ position: 'sticky', top: 100 }}>
                <span className="tag gold-t">{p.category}</span>
                <h2 className="h4 mt-2">Choose your license</h2>
                <Alert errors={f.errors} />
                {p.plans.length ? p.plans.map((pl) => (
                  <label className="license-opt" key={pl.name}>
                    <div className="d-flex justify-content-between"><span><input type="radio" name="license_plan" className="me-2" checked={plan === pl.name} onChange={() => setPlan(pl.name)} required /><b>{pl.name}</b></span><b className="text-warning">{money(pl.price)}</b></div>
                    <small className="muted ms-4">{pl.description}</small>
                  </label>
                )) : <p className="price">{money(p.price)}</p>}
                <div className="d-flex justify-content-between my-3"><span className="muted">Total</span><b className="price">{money(total)}</b></div>
                <div className="row g-2">
                  <div className="col-12"><input className="form-control" placeholder="Full name *" required {...f.bind('name')} /></div>
                  <div className="col-md-6"><input type="email" className="form-control" placeholder="Email *" required {...f.bind('email')} /></div>
                  <div className="col-md-6"><input className="form-control" placeholder="Phone / WhatsApp *" required {...f.bind('phone')} /></div>
                  <div className="col-12">
                    <select className="form-select" required {...f.bind('payment_method')}><option value="">Payment method *</option><option>Bank Transfer</option><option>JazzCash</option><option>Easypaisa</option><option>Cash (Sahiwal office)</option></select>
                  </div>
                  <div className="col-12"><textarea rows="2" className="form-control" placeholder="Notes (optional)" {...f.bind('notes')} /></div>
                </div>
                <button className="btn btn-gold w-100 mt-3" disabled={f.busy}><i className="bi bi-bag-check me-1" /> {f.busy ? 'Placing order...' : 'Purchase now'}</button>
                {p.demo_enabled && (
                  <>
                    <button type="button" className="btn btn-ghost w-100 mt-2" onClick={() => setDemo(true)}><i className="bi bi-play-circle me-1" /> Request a demo</button>
                    {p.demo_url && p.demo_url !== '#' && <a href={p.demo_url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-100 mt-2">Open live demo</a>}
                  </>
                )}
                <small className="muted d-block mt-3"><i className="bi bi-shield-lock me-1" /> Order is confirmed after payment verification. See <Link to="/legal/license-terms">License Terms</Link>.</small>
              </form>
            </div>
          </div>
        </div>
      </section>
      {data.related.length > 0 && (
        <section className="section section-alt"><div className="container"><h2 className="section-title mb-4">Other products</h2>
          <div className="row g-4">{data.related.map((r) => <div className="col-md-6 col-lg-4" key={r.id}><ProductCard p={r} /></div>)}</div></div></section>
      )}
      <DemoModal show={demo} onClose={() => setDemo(false)} slug={slug} />
    </>
  );
}
