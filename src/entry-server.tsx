import { renderToString } from 'react-dom/server';
import { StaticRouter, Routes, Route } from 'react-router-dom';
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
import { getRouteSchemas, getRouteSeo, ROUTE_SEO, SITE_URL } from './data/seoConfig';

export const PRERENDER_ROUTES = Object.keys(ROUTE_SEO);

export function renderRoute(url: string) {
  const html = renderToString(
    <StaticRouter location={url}>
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
    </StaticRouter>
  );

  return {
    html,
    seo: getRouteSeo(url),
    schema: getRouteSchemas(url),
    siteUrl: SITE_URL,
  };
}
