import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import { Loading } from './components/ui.jsx';
import { useSite } from './context.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import ServiceDetail from './pages/ServiceDetail.jsx';
import Portfolio from './pages/Portfolio.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import Products from './pages/Products.jsx';
import Compare from './pages/Compare.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import OrderThanks from './pages/OrderThanks.jsx';
import Blog from './pages/Blog.jsx';
import Post from './pages/Post.jsx';
import StartProject from './pages/StartProject.jsx';
import Contact from './pages/Contact.jsx';
import Legal from './pages/Legal.jsx';
import NotFound from './pages/NotFound.jsx';

// The admin panel is a separate chunk: visitors of the public website never download it.
const AdminRoutes = lazy(() => import('./admin/AdminRoutes.jsx'));

export default function App() {
  const { s } = useSite();
  // brand colours come from the admin settings
  const bg = s('primary_color', '#06231c');
  const accent = s('accent_color', '#10b981');

  return (
    <>
      <style>{`:root{--bg:${bg};--accent:${accent};}`}</style>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio/:slug" element={<ProjectDetail />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/compare" element={<Compare />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/order/:orderNo" element={<OrderThanks />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<Post />} />
          <Route path="/start-project" element={<StartProject />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/legal/:slug" element={<Legal />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="/admin/*" element={<Suspense fallback={<Loading />}><AdminRoutes /></Suspense>} />
      </Routes>
    </>
  );
}
