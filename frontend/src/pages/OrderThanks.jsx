import { Link, useParams } from 'react-router-dom';
import { Loading } from '../components/ui.jsx';
import NotFound from './NotFound.jsx';
import { useSite } from '../context.jsx';
import { useApi } from '../hooks.js';
import { money, waLink } from '../lib.js';
import { useSeo } from '../seo.jsx';

export default function OrderThanks() {
  const { orderNo } = useParams();
  const { s } = useSite();
  const { data, loading, error } = useApi(`/orders/${orderNo}`);
  useSeo({ title: 'Order received', robots: 'noindex,nofollow' });

  if (error && error.status === 404) return <NotFound />;
  if (loading || !data) return <Loading />;
  const o = data.order;

  return (
    <section className="section" style={{ paddingTop: '9rem' }}>
      <div className="container" style={{ maxWidth: 720 }}>
        <div className="form-panel text-center">
          <div className="icon-box mx-auto" style={{ width: 80, height: 80, fontSize: '2.4rem' }}><i className="bi bi-check2-circle" /></div>
          <h1 className="h2">Thank you, {o.customer_name}!</h1>
          <p className="muted">Your order <b className="text-warning">{o.order_no}</b> has been received.</p>
          <div className="text-start my-4">
            <div className="kv"><span>Item</span><b>{o.item}</b></div>
            <div className="kv"><span>License</span><b>{o.license_plan || '—'}</b></div>
            <div className="kv"><span>Amount</span><b className="text-warning">{money(o.amount)}</b></div>
            <div className="kv"><span>Payment method</span><b>{o.payment_method}</b></div>
            <div className="kv"><span>Status</span><b>{o.payment_status.charAt(0).toUpperCase() + o.payment_status.slice(1)}</b></div>
          </div>
          {data.payment_info && <div className="text-start p-3 rounded-3 mb-4" style={{ background: 'rgba(var(--tint), .05)', border: '1px solid var(--line)' }}><b>Payment instructions</b><p className="muted mb-0 mt-1">{data.payment_info}</p></div>}
          <a href={waLink(s('whatsapp'), `Hello, my order number is ${o.order_no}. Sharing the payment receipt.`)} target="_blank" rel="noopener noreferrer" className="btn btn-gold"><i className="bi bi-whatsapp me-1" /> Send receipt on WhatsApp</a>
          <Link to="/" className="btn btn-ghost ms-2">Back home</Link>
        </div>
      </div>
    </section>
  );
}
