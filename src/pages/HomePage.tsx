import { CinematicHero } from '../components/home/CinematicHero';
import { TrustMarquee } from '../components/home/TrustMarquee';
import { AboutHomeSection } from '../components/home/AboutHomeSection';
import { HomeProductsSection } from '../components/home/HomeProductsSection';
import { HomeIndustriesSection } from '../components/home/HomeIndustriesSection';
import { CapabilitiesBento } from '../components/home/CapabilitiesBento';
import { ServicesAndBrandsSection } from '../components/home/ServicesAndBrandsSection';
import { GalleryAndVideoSection } from '../components/home/GalleryAndVideoSection';
import { CustomerTrustSection } from '../components/home/CustomerTrustSection';
import { HomeFaqAndCtaSection } from '../components/home/HomeFaqAndCtaSection';

export function HomePage() {
  return (
    <>
      <CinematicHero />
      <TrustMarquee />
      <AboutHomeSection />
      <HomeProductsSection />
      <HomeIndustriesSection />
      <CapabilitiesBento />
      <ServicesAndBrandsSection />
      <GalleryAndVideoSection />
      <CustomerTrustSection />
      <HomeFaqAndCtaSection />
    </>
  );
}
