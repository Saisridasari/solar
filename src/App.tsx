import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingQuickBar } from './components/FloatingQuickBar';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { SafetyPage } from './pages/SafetyPage';
import { FaqPage } from './pages/FaqPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

const ROUTE_SEO: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'IPS — Online UPS, Servo Stabilizers, Solar Systems & Batteries Across Telangana',
    description:
      'Integrated Power Systems (IPS) delivers Online UPS, Servo Voltage Stabilizers, Solar Systems, Inverters, Batteries, Isolation Transformers & CVT across Hyderabad and all of Telangana.',
  },
  '/about': {
    title: 'About IPS | Complete Power Solutions Partner in Telangana',
    description:
      'Learn about Integrated Power Systems (IPS) — trusted supplier and service partner for UPS, Solar, Servo Stabilizers & Batteries across Hyderabad and Telangana.',
  },
  '/products': {
    title: 'Products | Online UPS, Servo Stabilizer, Solar, Isolation Transformer, CVT & Batteries — IPS Telangana',
    description:
      'Browse IPS products in Telangana: Online UPS (Elnova, Microtek, Fuji, Emerson, APC), Servo Stabilizers, Solar Systems, Isolation Transformers, CVT & Exide/Amaron/Quanta/Luminous Inverters & Batteries.',
  },
  '/solutions': {
    title: 'Industry Power Solutions & Services Across Telangana | IPS',
    description:
      'Tailored power protection, UPS installation, solar commissioning, repairs, preventive maintenance, AMC & rental services for hospitals, industries, offices & homes across Telangana.',
  },
  '/safety': {
    title: 'Electrical & Product Safety Standards | IPS Telangana',
    description:
      'Galvanic isolation, 0ms Online UPS protection, servo voltage regulation, SMF & tubular battery safety, and solar SPD compliance across Telangana.',
  },
  '/faq': {
    title: 'Frequently Asked Questions | IPS Telangana Power & Solar Solutions',
    description:
      'Answers to common questions about IPS Online UPS, Servo Stabilizers, Solar installations, Inverter & Batteries, AMC, and quotations across Telangana.',
  },
  '/contact': {
    title: 'Contact IPS Hyderabad & Telangana | Free Power Consultation',
    description:
      'Contact Integrated Power Systems (IPS) at +91 95336 47797 or sales@upsbatterymart.com for UPS, Solar, Servo Stabilizer & Battery quotes across Telangana.',
  },
  '/legal': {
    title: 'Service SLA & Warranties | IPS Integrated Power Systems',
    description:
      'IPS EPC service SLA, OEM warranty coverage, and data privacy policy.',
  },
};

function ScrollAndSeoManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const seo = ROUTE_SEO[pathname] ?? ROUTE_SEO['/'];
    document.title = seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', seo.description);
    }
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 80);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollAndSeoManager />
      <div className="flex min-h-screen flex-col overflow-x-clip bg-ips-paper text-ips-ink">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/safety" element={<SafetyPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/legal" element={<LegalPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
        <FloatingQuickBar />
      </div>
    </BrowserRouter>
  );
}

export default App;
