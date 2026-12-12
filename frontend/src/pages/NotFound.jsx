import { Link } from 'react-router-dom';
import { useSeo } from '../seo.jsx';

export default function NotFound() {
  useSeo({ title: 'Page not found', robots: 'noindex,follow' });
  return (
    <section className="section text-center" style={{ paddingTop: '10rem' }}>
      <div className="container">
        <div className="step-no" style={{ fontSize: '7rem' }}>404</div>
        <h1 className="h2 mt-2">Page not found</h1>
        <p className="muted mb-4">The page you are looking for does not exist or has moved.</p>
        <Link to="/" className="btn btn-gold">Back to home</Link>
        <Link to="/contact" className="btn btn-ghost ms-2">Contact us</Link>
      </div>
    </section>
  );
}
