
import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import HomePage from './pages/HomePage';
import ScrollToTop from './components/ScrollToTop';
import { CursorProvider } from './context/CursorContext';
import { ScheduleModalProvider, useScheduleModal } from './context/ScheduleModalContext';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const WebDevelopmentPage = lazy(() => import('./pages/WebDevelopmentPage'));
const AppDevelopmentPage = lazy(() => import('./pages/AppDevelopmentPage'));
const SecurityServicesPage = lazy(() => import('./pages/SecurityServicesPage'));
const ProcessPage = lazy(() => import('./pages/ProcessPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const TermsOfServicePage = lazy(() => import('./pages/TermsOfServicePage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const ScheduleCallModal = lazy(() => import('./components/ScheduleModal/ScheduleCallModal'));

const LazyScheduleCallModal = () => {
  const { isOpen } = useScheduleModal();
  if (!isOpen) return null;
  return (
    <Suspense fallback={null}>
      <ScheduleCallModal />
    </Suspense>
  );
};

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <CursorProvider>
      <ScheduleModalProvider>
        <BrowserRouter>
          <ScrollToTop />
          <motion.div
            className="fixed top-0 left-0 right-0 h-1 origin-left z-100"
            style={{ scaleX, background: 'linear-gradient(90deg, var(--primary), var(--secondary))' }}
          />
          <div className="app flex flex-col min-h-screen bg-(--bg) text-(--text) font-sans relative overflow-x-hidden">
            <Navbar />
            <main className="grow pt-20">
              <Suspense fallback={<div className="min-h-[60vh]" />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/services" element={<ServicesPage />} />
                  <Route path="/services/web-development" element={<WebDevelopmentPage />} />
                  <Route path="/services/app-development" element={<AppDevelopmentPage />} />
                  <Route path="/services/security" element={<SecurityServicesPage />} />
                  <Route path="/process" element={<ProcessPage />} />
                  <Route path="/projects" element={<ProjectsPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                  <Route path="/terms-of-service" element={<TermsOfServicePage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
          </div>
          <LazyScheduleCallModal />
        </BrowserRouter>
      </ScheduleModalProvider>
    </CursorProvider>
  );
}

export default App;
