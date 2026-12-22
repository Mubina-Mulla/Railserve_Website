import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mail, Phone, Globe, ArrowUpRight } from 'lucide-react';
import RailEaseLogo from './RailEaseLogo';
import { COMPANY_INFO, services } from '../data/services';

const QUICK_LINKS = [
  { label: 'Home', hash: 'home' },
  { label: 'Our Services', hash: 'services' },
  { label: 'How It Works', hash: 'how-it-works' },
  { label: 'About RailEase', hash: 'about' },
  { label: 'Contact Us', hash: 'contact' },
];

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (hash) => {
    if (location.pathname === '/') {
      const target = document.getElementById(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate(`/#${hash}`);
  };

  return (
    <footer className="footer-surface relative overflow-hidden text-white">
      {/* Subtle decorative railway-route curves */}
      <svg
        className="pointer-events-none absolute inset-x-0 top-0 h-full w-full opacity-[0.06]"
        viewBox="0 0 1440 420"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-60 320C280 220 560 390 980 240C1210 158 1350 140 1500 185"
          stroke="#DCEBE1"
          strokeWidth="2"
        />
        <path
          d="M-40 365C320 265 640 415 1060 280C1270 212 1385 190 1500 225"
          stroke="#DCEBE1"
          strokeWidth="1.25"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-8 lg:px-10 lg:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex rounded-lg" aria-label="RailEase Home">
              <RailEaseLogo variant="light" size={62} showTagline />
            </Link>
            <p className="mt-5 max-w-sm text-[0.94rem] leading-[1.7] text-[#DCEBE1]/80">
              A connected platform being developed to simplify access to passenger
              convenience and railway support services.
            </p>
            {/* <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/6 px-3.5 py-1.5 text-[0.75rem] font-medium text-[#DCEBE1]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#DCEBE1]" aria-hidden="true" />
              Informational Release • v1.0
            </p> */}
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-[0.82rem] font-semibold uppercase tracking-[0.14em] text-[#DCEBE1]">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {QUICK_LINKS.map((item) => (
                <li key={item.hash}>
                  <button
                    type="button"
                    onClick={() => handleSectionLink(item.hash)}
                    className="cursor-pointer text-[0.93rem] text-white/80 transition-colors duration-200 hover:text-white"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-[0.82rem] font-semibold uppercase tracking-[0.14em] text-[#DCEBE1]">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="group inline-flex items-center gap-1.5 text-[0.93rem] text-white/80 transition-colors duration-200 hover:text-white"
                  >
                    <span>{service.title}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-80"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-[0.82rem] font-semibold uppercase tracking-[0.14em] text-[#DCEBE1]">
              Contact
            </h3>
            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="group flex items-start gap-3 text-[0.93rem] text-white/85 transition-colors hover:text-white"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/8 text-[#DCEBE1] transition-colors group-hover:bg-[#145A43]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[0.72rem] uppercase tracking-[0.1em] text-[#DCEBE1]/65">
                      Email
                    </span>
                    {COMPANY_INFO.email}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${COMPANY_INFO.phoneHref}`}
                  className="group flex items-start gap-3 text-[0.93rem] text-white/85 transition-colors hover:text-white"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/8 text-[#DCEBE1] transition-colors group-hover:bg-[#145A43]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[0.72rem] uppercase tracking-[0.1em] text-[#DCEBE1]/65">
                      Phone
                    </span>
                    {COMPANY_INFO.phoneDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.websiteUrl}
                  className="group flex items-start gap-3 text-[0.93rem] text-white/85 transition-colors hover:text-white"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/8 text-[#DCEBE1] transition-colors group-hover:bg-[#145A43]">
                    <Globe className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[0.72rem] uppercase tracking-[0.1em] text-[#DCEBE1]/65">
                      Website
                    </span>
                    {COMPANY_INFO.website}
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex items-center justify-center border-t border-white/12 pt-7 text-center text-[0.84rem] text-[#DCEBE1]/72">
          <p>
            © {COMPANY_INFO.copyrightYear} {COMPANY_INFO.legalName}. All rights reserved.
          </p>
          {/* <p className="text-[0.78rem] text-[#DCEBE1]/60">
            All service statuses remain subject to official company confirmation.
          </p> */}
        </div>
      </div>
    </footer>
  );
}
