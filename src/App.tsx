import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Security } from './pages/Security';
import { Contact } from './pages/Contact';
import { ApplyToday } from './pages/ApplyToday';
import { Resources } from './pages/Resources';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TrackLoad } from './pages/TrackLoad';
import { BookLoad } from './pages/BookLoad';
import { QuotePage } from './pages/QuotePage';
import { CarrierPage } from './pages/CarrierPage';
import { NotFound } from './pages/NotFound';

function RouteAnalyticsTracker() {
  const location = useLocation();

  useEffect(() => {
    const w = window as unknown as { dataLayer?: unknown[] };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({
      event: 'page_view',
      page_path: `${location.pathname}${location.search}`,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [location.pathname, location.search]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <RouteAnalyticsTracker />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="security" element={<Security />} />
          <Route path="contact" element={<Contact />} />
          <Route path="apply" element={<ApplyToday />} />
          <Route path="resources" element={<Resources />} />
          <Route path="privacy" element={<PrivacyPolicy />} />
          <Route path="track" element={<TrackLoad />} />
          <Route path="book-load" element={<BookLoad />} />
          <Route path="quote" element={<QuotePage />} />
          <Route path="carrier" element={<CarrierPage />} />
          <Route path="carriers" element={<CarrierPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
