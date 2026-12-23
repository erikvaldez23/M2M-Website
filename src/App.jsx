import { Routes, Route, useLocation } from 'react-router-dom';
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { IconContext } from "react-icons";

// Every react-icons icon on the site is decorative: icon-only buttons and links
// carry their own aria-label, and star ratings have screen-reader text.
const iconContext = { attr: { "aria-hidden": "true", focusable: "false" } };
import './App.css';
import Topbar from './components/Topbar';
import Hero from './components/Hero';
import Testimonials from './components/Testimonials';
import Services from './components/Services';
import Contact from './components/Contact';
import Vision from './components/Vision';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ScrollLockGuard from './components/ScrollLockGuard';
import PrivacyPolicy from './components/PrivacyPolicy';
import FrameworkCarousel from './components/FrameworkCarousel';
import MeetTheTeam from './components/Team';
import ErrorPage from "./components/ErrorPage";
import About from './components/About';
import Booking from './components/Booking';
import Map from './components/Map';
import CTA from './components/cta';
import CTA2 from './components/cta2';
import FAQ from './components/FAQ';
import ServiceDetails from './components/ServiceDetails';
import SEO from './components/SEO';
import { getRoute, NOT_FOUND } from './seo/routes';

const theme = createTheme({
  palette: {
    primary: {
      main: "#007bff",
    },
  },
});

const ScrollHandler = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollTo) {
      const sectionId = location.state.scrollTo;
      setTimeout(() => {
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
          const offset = 100;
          const targetPosition =
            targetSection.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top: targetPosition, behavior: "smooth" });
        }
      }, 100);
    }
  }, [location]);

  return null;
};

const homepageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://m2mdfw.com/#webpage",
  "url": "https://m2mdfw.com/",
  "name": "Made 2 Move | Sports Medicine & Physical Therapy in Dallas-Fort Worth",
  "description": getRoute("/").description,
  "isPartOf": { "@id": "https://m2mdfw.com/#website" },
  "about": { "@id": "https://m2mdfw.com/#business" },
  "breadcrumb": {
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://m2mdfw.com/" }
    ]
  }
};

// Wraps a page with its <head> tags (from src/seo/routes.js) and a <main> landmark.
const Page = ({ path, schema, children }) => (
  <>
    <SEO route={getRoute(path)} schemaMarkup={schema} />
    <main id="main-content" tabIndex={-1}>{children}</main>
  </>
);

// Router is provided by the entry point: BrowserRouter in main.jsx,
// StaticRouter in entry-server.jsx (build-time prerendering).
function App() {
  return (
    <ThemeProvider theme={theme}>
      <MotionConfig reducedMotion="user">
      <IconContext.Provider value={iconContext}>
      <CssBaseline />
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <ScrollToTop />
      <ScrollLockGuard />
      <ScrollHandler />
      <Topbar />
      <Routes>
        <Route
          path="/"
          element={
            <Page path="/" schema={homepageSchema}>
              <Hero />
              <CTA />
              <MeetTheTeam />
              <Services />
              <CTA2 />
              <FrameworkCarousel />
              <Testimonials />
              <Contact />
            </Page>
          }
        />
        <Route path="/services" element={<Page path="/services"><ServiceDetails /></Page>} />
        <Route path="/about" element={<Page path="/about"><About /></Page>} />
        <Route path="/faq" element={<Page path="/faq"><FAQ /></Page>} />
        <Route path="/privacy-policy" element={<Page path="/privacy-policy"><PrivacyPolicy /></Page>} />
        <Route
          path="*"
          element={
            <>
              <SEO route={NOT_FOUND} />
              <main id="main-content" tabIndex={-1}>
                <ErrorPage />
              </main>
            </>
          }
        />
      </Routes>
      <Footer />
      </IconContext.Provider>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
