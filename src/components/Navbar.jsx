import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Phone, Mail, Globe, Clock } from 'lucide-react';
import { COMPANY_INFO } from '../data/services';
import { PREMIUM_EASE } from './Reveal';

const NAV_LINKS = [
  { label: 'Home', hash: 'home' },
  { label: 'About Us', hash: 'about' },
  { label: 'Our Services', hash: 'services' },
  { label: 'Contact Us', hash: 'contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    if (!isHome) {
      setActiveSection(location.pathname.startsWith('/services/') ? 'services' : '');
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
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.08, 0.25, 0.55] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHome, location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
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
    <>
      {/* Top Information Bar */}
      <div className="border-b border-[#0A4215] bg-[#0E5A1E] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1.5 px-6 py-2">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-[#FEE2E2]" aria-hidden="true" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.4px]">
              {COMPANY_INFO.legalName}
            </span>
          </div>
          <div className="tabular-nums flex flex-wrap items-center gap-x-5 gap-y-1 text-[12px] font-semibold">
            <a
              href={`tel:${COMPANY_INFO.phoneHref}`}
              className="inline-flex items-center gap-1.5 hover:underline"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="inline-flex items-center gap-1.5 hover:underline"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{COMPANY_INFO.email}</span>
            </a>
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{COMPANY_INFO.website}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Clean White Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-[#DEDAD0] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3">
          <Link
            to="/"
            onClick={() => {
              setMobileOpen(false);
              if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex min-w-0 items-center gap-3.5"
            aria-label="RailEase Home"
          >
            <img
              src="/logo.png"
              alt="RailEase Logo"
              width={48}
              height={48}
              className="h-12 w-12 shrink-0 rounded-full border border-[#DEDAD0] bg-white object-contain"
            />
            <div className="flex min-w-0 flex-col">
              <span className="font-display text-[20px] leading-tight font-semibold text-[#0E5A1E]">
                {COMPANY_INFO.brandName}
              </span>
              <span className="truncate text-[12px] font-semibold tracking-[0.2px] text-[#4B524A]">
                {COMPANY_INFO.tagline}
              </span>
            </div>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.hash;
              return (
                <button
                  key={item.hash}
                  type="button"
                  onClick={() => handleNavClick(item.hash)}
                  className={`cursor-pointer text-[14px] font-semibold tracking-[0.2px] transition-colors duration-150 ${
                    isActive
                      ? 'text-[#0E5A1E]'
                      : 'text-[#1A1C19] hover:text-[#0E5A1E]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <span
              role="status"
              className="hidden items-center gap-1.5 rounded-full bg-[#FEE2E2] px-3 py-1 text-[12px] font-semibold tracking-[0.3px] text-[#991B1B] sm:inline-flex"
            >
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Coming Soon</span>
            </span>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[8px] border border-[#DEDAD0] bg-[#FAF7F0] text-[#0E5A1E] transition-colors hover:bg-[#FEE2E2] hover:text-[#991B1B] md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: PREMIUM_EASE }}
              className="overflow-hidden border-t border-[#DEDAD0] bg-white md:hidden"
            >
              <nav aria-label="Mobile Navigation" className="flex flex-col px-6 py-4">
                <span className="mb-3 inline-flex items-center gap-1.5 self-start rounded-full bg-[#FEE2E2] px-3 py-1 text-[12px] font-semibold text-[#991B1B]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  Coming Soon
                </span>
                {NAV_LINKS.map((item, idx) => (
                  <button
                    key={item.hash}
                    type="button"
                    onClick={() => handleNavClick(item.hash)}
                    className={`cursor-pointer py-2.5 text-left text-[15px] font-semibold transition-colors ${
                      idx < NAV_LINKS.length - 1 ? 'border-b border-[#DEDAD0]' : ''
                    } ${activeSection === item.hash ? 'text-[#0E5A1E]' : 'text-[#1A1C19]'}`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
