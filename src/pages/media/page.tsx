import Navigation from '../../components/feature/Navigation';
import Footer from '../../components/feature/Footer';
import StickyActionBar from '../../components/feature/StickyActionBar';
import MediaHero from './components/MediaHero';
import LiveStreamSection from './components/LiveStreamSection';
import MediaGallery from './components/MediaGallery';
import DailyDevotion from './components/DailyDevotion';
import BibleReadingPlan from './components/BibleReadingPlan';
import ChurchAffirmation from './components/ChurchAffirmation';

export default function MediaPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <StickyActionBar />
      <MediaHero />
      <DailyDevotion />
      <LiveStreamSection />
      <BibleReadingPlan />
      <MediaGallery />
      <ChurchAffirmation />
      <Footer />
    </div>
  );
}