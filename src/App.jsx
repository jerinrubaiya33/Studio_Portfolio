import { Component, Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import HeaderNav from './components/HeaderNav';
import Hero from './pages/Hero';
import Landing from './pages/Landing';
import Project from './pages/Project';
import About from './pages/About';
import Contact from './pages/Contact';
import LoadingScreen from './components/LoadingScreen';
import CTASection from './pages/CTA';
import Clients from './pages/Clients';
import Philosophy from './pages/Philoshopy';
import { Helmet } from 'react-helmet-async';
import SeoHead from './seo/SeoHead';
import { pageSeo } from './seo/pages';

// Pages other than the home page load their code when first visited, so the first visit
// downloads less. Each loader is also called once the browser is idle (see prefetchPages),
// so by the time a visitor clicks, the code is usually already there.
const loaders = {
  FullProject: () => import('./pages/FullProject'),
  ProjectDetails: () => import('./components/ProjectDetails'),
  News: () => import('./pages/News'),
  Studio: () => import('./pages/Studio'),
  Services: () => import('./pages/Services'),
  ServiceDetail: () => import('./pages/ServiceDetail'),
  ContactPage: () => import('./pages/ContactPage'),
  CTA_Full: () => import('./pages/CTA_Full'),
  NotFound: () => import('./pages/NotFound'),
};
const FullProject = lazy(loaders.FullProject);
const ProjectDetails = lazy(loaders.ProjectDetails);
const News = lazy(loaders.News);
const Studio = lazy(loaders.Studio);
const Services = lazy(loaders.Services);
const ServiceDetail = lazy(loaders.ServiceDetail);
const ContactPage = lazy(loaders.ContactPage);
const CTA_Full = lazy(loaders.CTA_Full);
const NotFound = lazy(loaders.NotFound);

function prefetchPages() {
  const run = () => Object.values(loaders).forEach((load) => load().catch(() => {}));
  if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(run, { timeout: 6000 });
  else setTimeout(run, 3000);
}

// Dark screen (the site's background) while a page's code arrives, so nothing flashes white
const PageFallback = () => <div className="min-h-screen w-full bg-[#1c1c1c]" aria-hidden="true" />;

// Catches any runtime error in the app so the user never sees a blank page
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('App crashed:', error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            textAlign: 'center',
            fontFamily: "'Manrope', ui-sans-serif, system-ui, sans-serif",
            backgroundColor: '#1c1c1c',
            color: '#e0e0e0',
          }}
        >
          <h1 style={{ fontSize: 28, margin: 0 }}>Something went wrong</h1>
          <p style={{ marginTop: 12, maxWidth: 640, lineHeight: 1.6 }}>
            {String(this.state.error?.message || this.state.error)}
          </p>
          <button
            onClick={() => {
              this.setState({ error: null });
              window.location.href = '/';
            }}
            style={{
              marginTop: 24,
              padding: '12px 28px',
              background: '#5b7fc7',
              color: '#fff',
              border: 0,
              borderRadius: 6,
              cursor: 'pointer',
              fontSize: 14,
            }}
          >
            Back to Home
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

// Helper component to handle scrolling to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

const ExteriorPortfolio = () => (
  <div className="pt-32 text-center text-2xl">
    <Helmet>
      <title>Exterior Design Portfolio | Studio DNA</title>
      <meta
        name="description"
        content="A curated portfolio of exterior design, landscape and architectural projects by Studio DNA across Bangladesh."
      />
      <link rel="canonical" href="https://sdnabd.com/exterior-portfolio" />
      <meta property="og:title" content="Exterior Design Portfolio | Studio DNA" />
      <meta
        property="og:description"
        content="A curated portfolio of exterior design, landscape and architectural projects by Studio DNA across Bangladesh."
      />
      <meta property="og:url" content="https://sdnabd.com/exterior-portfolio" />
      <meta property="og:type" content="website" />
    </Helmet>
    Exterior Portfolio Page Content Under Construction
  </div>
);

const InteriorPortfolio = () => (
  <div className="pt-32 text-center text-2xl">
    <Helmet>
      <title>Interior Design Portfolio | Studio DNA</title>
      <meta
        name="description"
        content="A curated portfolio of interior design, fit-out and furnishing projects by Studio DNA across Bangladesh."
      />
      <link rel="canonical" href="https://sdnabd.com/interior-portfolio" />
      <meta property="og:title" content="Interior Design Portfolio | Studio DNA" />
      <meta
        property="og:description"
        content="A curated portfolio of interior design, fit-out and furnishing projects by Studio DNA across Bangladesh."
      />
      <meta property="og:url" content="https://sdnabd.com/interior-portfolio" />
      <meta property="og:type" content="website" />
    </Helmet>
    Interior Portfolio Page Content Under Construction
  </div>
);

const MainLandingPage = () => (
  <>
    <h1 className="sr-only">Studio DNA — Architecture &amp; Interior Design Studio in Dhaka, Bangladesh</h1>
    <div id="top" />
    <div id="about" className="scroll-mt-0">
      <About />
    </div>
    <div id="project" className="scroll-mt-0">
      <Project />
    </div>
    <Philosophy />
    <Clients />
    <CTASection />
    <div id="contact" className="scroll-mt-0">
      <Contact />
    </div>
    <SeoHead seo={pageSeo('/')} />
  </>
);

function AppContent() {
  const location = useLocation();
  useEffect(prefetchPages, []);
  const isProjectDetailsPage = location.pathname.startsWith('/projects/');
  // The home-page slider shows on the home page and the two placeholder portfolio pages only
  const showHeroSlider = ['/', '/exterior-portfolio', '/interior-portfolio'].includes(location.pathname);

  return (
    <ErrorBoundary>
      <ScrollToTop />
      {!isProjectDetailsPage && <HeaderNav />}
      {showHeroSlider && <Navbar />}

      <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route path="/" element={<MainLandingPage />} />
        <Route path="/projects" element={<FullProject />} />
        <Route path="/projects/:id" element={<ProjectDetails />} />
        <Route path="/studio" element={<Studio />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/news" element={<News />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/exterior-portfolio" element={<ExteriorPortfolio />} />
        <Route path="/interior-portfolio" element={<InteriorPortfolio />} />
        <Route path="/cta" element={<CTA_Full />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;