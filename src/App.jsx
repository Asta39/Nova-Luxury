import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Service from './pages/Service';
import Services from './pages/Services';
import { Project, Work } from './pages/Work';
import { Journal, Post } from './pages/Journal';
import About from './pages/About';
import Contact from './pages/Contact';
import { Legal, NotFound } from './pages/Plain';
import { services } from './content/services';
import { bySlug } from './content/work';
import { postBySlug } from './content/journal';
import { privacy, terms } from './content/legal';
import { oldPath } from './redirects';

function ProjectRoute() { const w = bySlug(useParams().slug); return w ? <Project key={w.slug} w={w} /> : <NotFound />; }
function PostRoute() { const p = postBySlug(useParams().slug); return p ? <Post key={p.slug} p={p} /> : <NotFound />; }
function Fallback() { const l = useLocation(); const to = oldPath(l.pathname, l.search); return to ? <Navigate to={to} replace /> : <NotFound />; }

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        {services.map((s) => <Route key={s.path} path={s.path} element={<Service key={s.path} s={s} />} />)}
        <Route path="work" element={<Work />} />
        <Route path="work/:slug" element={<ProjectRoute />} />
        <Route path="journal" element={<Journal />} />
        <Route path="journal/:slug" element={<PostRoute />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<Legal title="Privacy" items={privacy} />} />
        <Route path="terms" element={<Legal title="Terms of service" items={terms} />} />
        <Route path="*" element={<Fallback />} />
      </Route>
    </Routes>
  );
}
