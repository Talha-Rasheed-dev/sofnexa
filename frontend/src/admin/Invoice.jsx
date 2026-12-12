import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Loading } from '../components/ui.jsx';
import { fmtDate, money } from '../lib.js';
import { adm, getToken } from './adminApi.js';

export default function Invoice() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [d, setD] = useState(null);

  useEffect(() => {
    if (!getToken()) { navigate('/admin/login', { replace: true }); return; }
    document.title = 'Invoice';
    adm(`/orders/${id}/invoice`).then(setD);
  }, [id, navigate]);
  if (!d) return <Loading />;
  const { order: o, company: c } = d;

  return (
    <div className="invoice-page" data-bs-theme="light">
      <div className="inv shadow-sm">
        <div className="d-flex justify-content-between mb-4">
          <div><h2 className="mb-0">{c.site_name}</h2><small className="text-muted">{c.address}<br />{c.phone} &middot; {c.email}</small></div>
          <div className="text-end"><h3 className="text-uppercase text-muted">Invoice</h3><b>{o.order_no}</b><br /><small>{fmtDate(o.created_at)}</small></div>
        </div>
        <div className="mb-4"><small className="text-muted">Billed to</small><div className="fw-semibold">{o.customer_name}</div><div>{o.customer_email}</div><div>{o.customer_phone}</div></div>
        <table className="table">
          <thead><tr><th>Item</th><th>License</th><th className="text-end">Amount</th></tr></thead>
          <tbody><tr><td>{o.item}</td><td>{o.license_plan || '—'}</td><td className="text-end">{money(o.amount)}</td></tr></tbody>
          <tfoot><tr><th colSpan="2" className="text-end">Total</th><th className="text-end">{money(o.amount)}</th></tr></tfoot>
        </table>
        <p>Payment status: <b className="text-uppercase">{o.payment_status}</b> {o.payment_method && <>via {o.payment_method}</>}</p>
        <p className="text-muted small mt-5 mb-0">Thank you for choosing {c.site_name}.</p>
        <button className="btn btn-dark mt-4 no-print" onClick={() => window.print()}>Print / Save PDF</button>
      </div>
    </div>
  );
}
