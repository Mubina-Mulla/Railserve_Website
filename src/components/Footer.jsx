import { Link, useLocation, useNavigate } from 'react-router-dom';
import { COMPANY_INFO, services } from '../data/services';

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
    <footer className="border-t border-[#DEDAD0] bg-[#0B3D15] text-[#F3F7F2]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-12 md:grid-cols-12">
        <div className="flex flex-col gap-4 md:col-span-4">
          <div className="flex items-center gap-3.5">
            <img
              src="/logo.png"
              alt="RailEase Logo"
              width={48}
              height={48}
              className="h-12 w-12 shrink-0 rounded-full bg-white object-contain"
            />
            <div>
              <span className="font-display block text-[20px] leading-[28px] font-semibold text-white">
                {COMPANY_INFO.brandName}
              </span>
              <span className="text-[14px] leading-[20px] text-[#F3F7F2]">
                {COMPANY_INFO.tagline}
              </span>
            </div>
          </div>
          <p className="max-w-prose text-[14px] leading-[20px] text-[#F3F7F2]/90">
            Operated by {COMPANY_INFO.legalName}. Independent passenger-service
            platform — not officially affiliated with Indian Railways or IRCTC.
          </p>
        </div>

        <div className="flex flex-col gap-2 md:col-span-2">
          <h3 className="text-[12px] font-semibold uppercase tracking-[0.6px] text-white">
            Quick Links
          </h3>
          <button
            type="button"
            onClick={() => handleSectionLink('home')}
            className="cursor-pointer text-left text-[14px] leading-[20px] hover:underline"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('about')}
            className="cursor-pointer text-left text-[14px] leading-[20px] hover:underline"
          >
            About Us
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('services')}
            className="cursor-pointer text-left text-[14px] leading-[20px] hover:underline"
          >
            Our Services
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('contact')}
            className="cursor-pointer text-left text-[14px] leading-[20px] hover:underline"
          >
            Contact Us
          </button>
        </div>

        <div className="flex flex-col gap-2 md:col-span-3">
          <h3 className="text-[12px] font-semibold uppercase tracking-[0.6px] text-white">
            Services (Coming Soon)
          </h3>
          {services.map((service) => (
            <Link
              key={service.id}
              to={`/services/${service.slug}`}
              className="text-[14px] leading-[20px] hover:underline"
            >
              {service.title}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-2 md:col-span-3">
          <h3 className="text-[12px] font-semibold uppercase tracking-[0.6px] text-white">
            Contact &amp; Legal
          </h3>
          <a href={`tel:${COMPANY_INFO.phoneHref}`} className="tabular-nums text-[14px] leading-[20px] hover:underline">
            Phone: {COMPANY_INFO.phoneDisplay}
          </a>
          <a href={`mailto:${COMPANY_INFO.email}`} className="text-[14px] leading-[20px] hover:underline">
            Email: {COMPANY_INFO.email}
          </a>
          <span className="text-[14px] leading-[20px]">Website: {COMPANY_INFO.website}</span>
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link to="/privacy-policy" className="text-[14px] leading-[20px] underline hover:text-[#8ED88C]">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-[14px] leading-[20px] underline hover:text-[#8ED88C]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-[#6E736C]/30">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-1 px-6 py-4 text-center">
          <span className="text-[14px] leading-[20px] text-[#F3F7F2]">
            © {COMPANY_INFO.copyrightYear} {COMPANY_INFO.legalName}. All rights reserved.
          </span>
          <span className="max-w-3xl text-[12px] leading-[18px] font-semibold text-[#8ED88C]">
            {COMPANY_INFO.preLaunchDisclaimer}
          </span>
        </div>
      </div>
    </footer>
  );
}
