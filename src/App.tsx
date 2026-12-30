import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import SeoSync from './components/SeoSync';
import Footer from './components/layout/Footer';
import Header from './components/layout/Header';
import ScrollToTop from './components/layout/ScrollToTop';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Ministries = lazy(() => import('./pages/Ministries'));
const Services = lazy(() => import('./pages/Services'));
const Media = lazy(() => import('./pages/Media'));
const Giving = lazy(() => import('./pages/Giving'));
const Items = lazy(() => import('./pages/Items'));
const Volunteer = lazy(() => import('./pages/Volunteer'));
const Contact = lazy(() => import('./pages/Contact'));
const FounderStory = lazy(() => import('./pages/FounderStory'));
const NotFound = lazy(() => import('./pages/NotFound'));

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
            <Route path="/ministries" element={<Ministries />} />
            <Route path="/events" element={<Services />} />
            <Route path="/media" element={<Media />} />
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
