import { lazy, Suspense, useState, type ComponentType } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import SeoSync from './components/SeoSync';
import Footer from './components/layout/Footer';
import Header from './components/layout/Header';
import ScrollToTop from './components/layout/ScrollToTop';

type Load = () => Promise<{ default: ComponentType }>;

/** A page loaded on demand. Once its code is here it shows at once, without an empty moment. */
function page(load: Load) {
  let Ready: ComponentType | undefined;
  const get: Load = () => load().then((m) => ((Ready = m.default), m));
  const Later = lazy(get);
  const Page = () => {
    // Chosen once, so the page is never rebuilt while someone is using it.
    const [Chosen] = useState<ComponentType>(() => Ready ?? Later);
    return <Chosen />;
  };
  return Object.assign(Page, { get });
}

const Home = page(() => import('./pages/Home'));
const About = page(() => import('./pages/About'));
const Team = page(() => import('./pages/Team'));
const Ministries = page(() => import('./pages/Ministries'));
const Services = page(() => import('./pages/Services'));
const Media = page(() => import('./pages/Media'));
const GalleryPage = page(() => import('./pages/GalleryPage'));
const Giving = page(() => import('./pages/Giving'));
const Items = page(() => import('./pages/Items'));
const Volunteer = page(() => import('./pages/Volunteer'));
const Contact = page(() => import('./pages/Contact'));
const FounderStory = page(() => import('./pages/FounderStory'));
const NotFound = page(() => import('./pages/NotFound'));

const PAGES: Record<string, { get: Load }> = {
  '/': Home,
  '/about': About,
  '/team': Team,
  '/ministries': Ministries,
  '/events': Services,
  '/media': Media,
  '/gallery': GalleryPage,
  '/giving': Giving,
  '/giving/items-donation': Items,
  '/giving/volunteer': Volunteer,
  '/contact': Contact,
  '/founder-story': FounderStory,
};

/** Fetches the code of the address being opened, before the ready-made page is replaced. */
export const prepare = () => {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  return (PAGES[path] ?? (path.startsWith('/gallery/') ? GalleryPage : NotFound)).get().catch(() => undefined);
};

export default function App() {
  return (
    <BrowserRouter>
      <a href="#main" className="btn-iris sr-only z-[60] focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
        Skip to content
      </a>
      <SeoSync />
      <ScrollToTop />
      <Header />
      <main id="main" tabIndex={-1} className="min-h-[70vh] outline-none">
        <Suspense fallback={<div className="min-h-screen" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/team" element={<Team />} />
            <Route path="/ministries" element={<Ministries />} />
            <Route path="/events" element={<Services />} />
            <Route path="/media" element={<Media />} />
            <Route path="/gallery/:id?" element={<GalleryPage />} />
            <Route path="/giving" element={<Giving />} />
            <Route path="/giving/items-donation" element={<Items />} />
            <Route path="/giving/volunteer" element={<Volunteer />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/founder-story" element={<FounderStory />} />
            <Route path="/leadership/:slug" element={<Navigate to="/founder-story" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
