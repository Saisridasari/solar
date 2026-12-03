import { CinematicHero } from '../components/home/CinematicHero';
import { TrustMarquee } from '../components/home/TrustMarquee';
import { LivePowerFlowSection } from '../components/home/LivePowerFlowSection';
import { HowItWorksSection } from '../components/home/HowItWorksSection';
import { CapabilitiesBento } from '../components/home/CapabilitiesBento';
import { TwoYearsComparison } from '../components/home/TwoYearsComparison';
import { GalleryAndVideoSection } from '../components/home/GalleryAndVideoSection';
import { CustomerTrustSection } from '../components/home/CustomerTrustSection';
import { ExploreDirectory } from '../components/home/ExploreDirectory';

export function HomePage() {
  return (
    <>
      <CinematicHero />
      <TrustMarquee />
      <LivePowerFlowSection />
      <HowItWorksSection />
      <CapabilitiesBento />
      <TwoYearsComparison />
      <GalleryAndVideoSection />
      <CustomerTrustSection />
      <ExploreDirectory />
    </>
  );
}
