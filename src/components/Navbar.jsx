import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import RailEaseLogo from './RailEaseLogo';
import Button from './Button';
import { PREMIUM_EASE } from './Reveal';

const NAV_LINKS = [
  { label: 'Home', hash: 'home' },
  { label: 'Services', hash: 'services' },
  { label: 'How It Works', hash: 'how-it-works' },
  { label: 'About Us', hash: 'about' },
  { label: 'Contact', hash: 'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy for active link highlight on home page
  useEffect(() => {
    if (!isHome) {
      setActiveSection('services');
      return;
    }

    const sectionIds = NAV_LINKS.map((l) => l.hash);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHome]);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  // Lock body scroll while mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (hash) => {
    setMobileOpen(false);
    if (isHome) {
      const target = document.getElementById(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveSection(hash);
      }
    } else {
      navigate(`/#${hash}`);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ease-premium ${
        scrolled || mobileOpen
          ? 'border-b border-[#DCEBE1] bg-white/95 shadow-[0_8px_30px_-18px_rgba(16,61,48,0.22)] backdrop-blur-md'
          : 'border-b border-[#E7EFEA] bg-white/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => {
            setMobileOpen(false);
            if (isHome) {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="rounded-lg focus-visible:outline-offset-4"
          aria-label="RailEase Home"
        >
          <RailEaseLogo variant="dark" size={50} />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.hash;
            return (
              <button
                key={item.hash}
                type="button"
                onClick={() => handleNavClick(item.hash)}
                className={`relative cursor-pointer rounded-lg px-3.5 py-2 text-[0.92rem] font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-[#145A43]'
                    : 'text-[#4B5B52] hover:bg-[#F1F6F2] hover:text-[#103D30]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-[#145A43]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Button
            size="sm"
            onClick={() => handleNavClick('contact')}
            className="px-5 py-2.5"
          >
            Contact Us
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-premium group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[10px] border border-[#DCEBE1] bg-[#F1F6F2] text-[#103D30] transition-colors hover:bg-[#DCEBE1] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: PREMIUM_EASE }}
            className="overflow-hidden border-t border-[#DCEBE1] bg-white md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-5"
            >
              {NAV_LINKS.map((item, idx) => {
                const isActive = activeSection === item.hash;
                return (
                  <motion.button
                    key={item.hash}
                    type="button"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.25 }}
                    onClick={() => handleNavClick(item.hash)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-[12px] px-4 py-3 text-left text-[0.98rem] font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#F1F6F2] text-[#145A43]'
                        : 'text-[#2D3E35] hover:bg-[#F1F6F2]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-[#145A43]" aria-hidden="true" />
                    )}
                  </motion.button>
                );
              })}

              <div className="mt-4 border-t border-[#EDF3EF] pt-4">
                <Button
                  className="w-full"
                  onClick={() => handleNavClick('contact')}
                >
                  Contact Us
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
