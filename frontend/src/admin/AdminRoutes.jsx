import { Route, Routes } from 'react-router-dom';
import AdminLayout from './AdminLayout.jsx';
import Dashboard from './Dashboard.jsx';
import Invoice from './Invoice.jsx';
import Login from './Login.jsx';
import Password from './Password.jsx';
import ResourceForm from './ResourceForm.jsx';
import ResourceList from './ResourceList.jsx';
import Settings from './Settings.jsx';
import SitemapPage from './SitemapPage.jsx';
import NotFound from '../pages/NotFound.jsx';

export default function AdminRoutes() {
  return (
    <Routes>
      <Route path="login" element={<Login />} />
      <Route path="orders/:id/invoice" element={<Invoice />} />
      <Route element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="settings" element={<Settings />} />
        <Route path="sitemap" element={<SitemapPage />} />
        <Route path="password" element={<Password />} />
        <Route path=":res" element={<ResourceList />} />
        <Route path=":res/create" element={<ResourceForm />} />
        <Route path=":res/:id/edit" element={<ResourceForm />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
