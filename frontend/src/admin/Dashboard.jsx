import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Loading } from '../components/ui.jsx';
import { fmtDate, money } from '../lib.js';
import { adm } from './adminApi.js';

export default function Dashboard() {
  const [d, setD] = useState(null);
  useEffect(() => { adm('/dashboard').then(setD); }, []);
  if (!d) return <Loading />;

  return (
    <>
      <h1 className="h4 mb-4">Dashboard</h1>
      <div className="row g-3 mb-4">
        {d.stats.map((x) => (
          <div className="col-6 col-xl-2" key={x.label}>
            <Link to={`/admin/${x.res}`} className="text-decoration-none">
              <div className="card adm-stat p-3 h-100"><i className={`bi ${x.icon}`} /><div className="fs-3 fw-bold mt-2">{x.value}</div><small className="text-secondary">{x.label}</small></div>
            </Link>
          </div>
        ))}
      </div>
      <div className="row g-4">
        <div className="col-xl-6"><div className="card"><div className="card-header bg-transparent d-flex justify-content-between"><b>Recent leads</b><Link to="/admin/leads">View all</Link></div>
          <div className="table-responsive"><table className="table table-sm align-middle mb-0"><tbody>
            {d.leads.length ? d.leads.map((l) => (
              <tr key={l.id}><td><Link to={`/admin/leads/${l.id}/edit`}>{l.name}</Link><br /><small className="text-secondary">{l.service} &middot; {l.type}</small></td><td><span className="badge text-bg-secondary">{l.status}</span></td><td className="text-secondary small text-end">{fmtDate(l.created_at)}</td></tr>
            )) : <tr><td className="text-secondary p-3">No leads yet.</td></tr>}
          </tbody></table></div></div></div>
        <div className="col-xl-6"><div className="card"><div className="card-header bg-transparent d-flex justify-content-between"><b>Recent orders</b><Link to="/admin/orders">View all</Link></div>
          <div className="table-responsive"><table className="table table-sm align-middle mb-0"><tbody>
            {d.orders.length ? d.orders.map((o) => (
              <tr key={o.id}><td><Link to={`/admin/orders/${o.id}/edit`}>{o.order_no}</Link><br /><small className="text-secondary">{o.customer_name} &middot; {o.item}</small></td><td>{money(o.amount)}</td>
                <td><span className="badge text-bg-secondary">{o.status}</span> <span className={`badge text-bg-${o.payment_status === 'paid' ? 'success' : 'warning'}`}>{o.payment_status}</span></td></tr>
            )) : <tr><td className="text-secondary p-3">No orders yet.</td></tr>}
          </tbody></table></div></div></div>
      </div>
    </>
  );
}
