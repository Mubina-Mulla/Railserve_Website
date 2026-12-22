import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Info,
  Mail,
  Phone,
} from 'lucide-react';
import ServiceIcon from '../components/ServiceIcon';
import Button from '../components/Button';
import { PREMIUM_EASE, Reveal } from '../components/Reveal';
import {
  COMPANY_INFO,
  getServiceBySlug,
  isServiceBookable,
  resolveServiceStatus,
  services,
} from '../data/services';

export default function ServiceDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const service = getServiceBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (service) {
      document.title = `${service.title} — ${COMPANY_INFO.brandName}`;
    } else {
      document.title = `Service Not Found — ${COMPANY_INFO.brandName}`;
    }
  }, [service]);

  if (!service) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-5 py-24 text-center">
        <span className="rounded-full border border-[#DCEBE1] bg-[#F1F6F2] px-4 py-1.5 text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-[#145A43]">
          Service Overview
        </span>
        <h1 className="mt-5 font-display text-[2.1rem] font-bold tracking-[-0.03em] text-[#103D30]">
          We couldn’t find that service page
        </h1>
        <p className="mt-3 max-w-md text-[1rem] leading-[1.68] text-[#66756C]">
          Explore all five planned RailEase services from our main portfolio page.
        </p>
        <Button to="/#services" className="mt-8">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Services
        </Button>
      </main>
    );
  }

  const statusInfo = resolveServiceStatus(service);
  const bookable = isServiceBookable(service);
  const otherServices = services.filter((item) => item.id !== service.id);

  const handleEnquire = () => {
    navigate('/#contact', { state: { serviceInterest: service.title } });
  };

  return (
    <main id="main-content">
      {/* Top Hero Banner */}
      <section className="hero-surface relative overflow-hidden border-b border-[#E3EDE6]">
        <div className="mx-auto max-w-7xl px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-20 lg:px-10">
          <Link
            to="/#services"
            className="inline-flex items-center gap-2 text-[0.88rem] font-semibold text-[#145A43] transition-colors hover:text-[#103D30]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Services
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: PREMIUM_EASE }}
            className="mt-8 grid items-start gap-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex h-14 w-14 items-center justify-center rounded-[16px] bg-[#145A43] text-white shadow-[0_12px_26px_-10px_rgba(20,90,67,0.48)]">
                  <ServiceIcon name={service.icon} className="h-7 w-7" strokeWidth={1.75} />
                </span>
                <span
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.76rem] font-semibold ${statusInfo.badgeClass}`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${statusInfo.dotClass}`}
                    aria-hidden="true"
                  />
                  {statusInfo.label}
                </span>
              </div>

              <p className="mt-6 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-[#145A43]">
                {service.shortLabel}
              </p>
              <h1 className="mt-2 font-display text-[2.2rem] leading-[1.1] font-extrabold tracking-[-0.03em] text-[#103D30] sm:text-[2.95rem]">
                {service.title}
              </h1>
              <p className="mt-5 max-w-2xl text-[1.06rem] leading-[1.75] text-[#4E5F55]">
                {service.longDescription}
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Button size="lg" onClick={handleEnquire}>
                  Enquire About This Service
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button variant="secondary" size="lg" to="/#services">
                  View All 5 Services
                </Button>
              </div>
            </div>

            {/* Status Info Card */}
            <aside className="rounded-[20px] border border-[#DCEBE1] bg-white p-6 shadow-[var(--shadow-card)] lg:col-span-4">
              <div className="flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.13em] text-[#145A43]">
                <Info className="h-4 w-4" aria-hidden="true" />
                Current Status
              </div>
              <p className="mt-3 font-display text-[1.18rem] font-bold text-[#103D30]">
                {statusInfo.label}
              </p>
              <p className="mt-2 text-[0.9rem] leading-[1.65] text-[#66756C]">
                {statusInfo.description}
              </p>
              {!bookable && (
                <div className="mt-4 rounded-[12px] border border-[#DCEBE1] bg-[#F1F6F2] px-3.5 py-2.5 text-[0.8rem] font-medium text-[#4E5F55]">
                  Live booking is disabled in this informational release.
                </div>
              )}

              <div className="mt-6 space-y-2.5 border-t border-[#EDF3EF] pt-5 text-[0.88rem]">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-center gap-2.5 font-medium text-[#145A43] hover:text-[#103D30]"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {COMPANY_INFO.email}
                </a>
                <a
                  href={`tel:${COMPANY_INFO.phoneHref}`}
                  className="flex items-center gap-2.5 font-medium text-[#145A43] hover:text-[#103D30]"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
            </aside>
          </motion.div>
        </div>
      </section>

      {/* Planned Scope & Highlights */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <h2 className="font-display text-[1.75rem] font-bold tracking-[-0.025em] text-[#103D30]">
              Planned Service Highlights
            </h2>
            <p className="mt-2 max-w-2xl text-[0.98rem] text-[#66756C]">
              Key details outlined for this service category prior to official launch
              confirmation.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-8 grid gap-4 sm:grid-cols-2">
            {service.plannedHighlights.map((point) => (
              <div
                key={point}
                className="flex items-start gap-3.5 rounded-[16px] border border-[#DCEBE1] bg-[#F8FBF9] p-5"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#145A43]"
                  aria-hidden="true"
                />
                <p className="text-[0.95rem] leading-[1.6] text-[#1E3128]">{point}</p>
              </div>
            ))}
          </Reveal>

          {/* Other Planned Services */}
          <div className="mt-16 border-t border-[#EDF3EF] pt-14">
            <h3 className="font-display text-[1.3rem] font-bold tracking-[-0.02em] text-[#103D30]">
              Explore Other Services
            </h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {otherServices.map((other) => {
                const otherStatus = resolveServiceStatus(other);
                return (
                  <Link
                    key={other.id}
                    to={`/services/${other.slug}`}
                    className="group flex flex-col justify-between rounded-[16px] border border-[#DCEBE1] bg-white p-5 transition-all duration-300 ease-premium hover:-translate-y-1 hover:border-[#145A43]/35 hover:shadow-[var(--shadow-card)]"
                  >
                    <div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#F1F6F2] text-[#145A43] transition-colors group-hover:bg-[#145A43] group-hover:text-white">
                        <ServiceIcon name={other.icon} className="h-5 w-5" />
                      </div>
                      <h4 className="mt-4 font-display text-[1rem] font-bold text-[#103D30]">
                        {other.title}
                      </h4>
                    </div>
                    <div className="mt-4 flex items-center justify-between text-[0.74rem] font-semibold text-[#66756C]">
                      <span>{otherStatus.shortLabel}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 text-[#145A43] transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
