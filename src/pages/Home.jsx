import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../sections/Hero';
import Services from '../sections/Services';
import HowItWorks from '../sections/HowItWorks';
import About from '../sections/About';
import Contact from '../sections/Contact';
import { COMPANY_INFO } from '../data/services';

export default function Home() {
  const location = useLocation();
  const preselectedService = location.state?.serviceInterest || '';

  useEffect(() => {
    document.title = `${COMPANY_INFO.brandName} — ${COMPANY_INFO.tagline}`;
  }, []);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [location.hash]);

  return (
    <main id="main-content">
      <Hero />
      <Services />
      <HowItWorks />
      <About />
      <Contact preselectedService={preselectedService} />
    </main>
  );
}
