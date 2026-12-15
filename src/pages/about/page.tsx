import Navigation from '../../components/feature/Navigation';
import Footer from '../../components/feature/Footer';
import StickyActionBar from '../../components/feature/StickyActionBar';
import AboutHero from './components/AboutHero';
import HistoryVision from './components/HistoryVision';
import FounderSection from './components/FounderSection';
import CommunityServiceSection from './components/CommunityServiceSection';
import GovernanceSection from './components/GovernanceSection';
import BeliefsSection from './components/BeliefsSection';
import CoreValues from './components/CoreValues';
import LeadershipSection from './components/LeadershipSection';
import MinistryImpact from './components/MinistryImpact';

const SHOW_BOARD = false;

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <AboutHero />
      <HistoryVision />
      <FounderSection />
      <CommunityServiceSection />
      {/* Board of directors: hidden until the board, pastors and elders are confirmed (Dec 2026). The list is kept in GovernanceSection.tsx. */}
      {SHOW_BOARD && <GovernanceSection />}
      <BeliefsSection />
      <CoreValues />
      <LeadershipSection />
      <MinistryImpact />
      <Footer />
      <StickyActionBar />
    </div>
  );
}