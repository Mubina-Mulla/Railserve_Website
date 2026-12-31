import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, Info, Mail, Phone } from 'lucide-react';
import ServiceIcon from '../components/ServiceIcon';
import Button from '../components/Button';
import { PREMIUM_EASE, Reveal } from '../components/Reveal';
import {
  COMPANY_INFO,
  getServiceBySlug,
  resolveServiceStatus,
  services,
} from '../data/services';
import { SERVICE_IMAGES } from '../data/serviceImages';

export default function ServiceDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const service = getServiceBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (service) {
      document.title = `${service.title} (Coming Soon) — ${COMPANY_INFO.brandName}`;
    } else {
      document.title = `Service Not Found — ${COMPANY_INFO.brandName}`;
    }
  }, [service]);

  if (!service) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-6 py-24 text-center">
        <span className="inline-flex items-center rounded-full bg-[#FEE2E2] px-3.5 py-1 text-[12px] font-semibold text-[#991B1B]">
          Service Overview
        </span>
        <h1 className="mt-5 font-display text-[32px] font-bold text-[#1A1C19]">
          We couldn’t find that service page
        </h1>
        <p className="mt-3 max-w-md text-[15px] text-[#4B524A]">
          Explore all six upcoming RailEase services from our homepage.
        </p>
        <Button to="/#services" className="mt-8">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Services
        </Button>
      </main>
    );
  }

  const statusInfo = resolveServiceStatus(service);
  const image = SERVICE_IMAGES[service.slug];
  const otherServices = services.filter((item) => item.id !== service.id);

  const handleEnquire = () => {
    navigate('/#contact', { state: { serviceInterest: service.title } });
  };

  return (
    <main id="main-content">
      <section className="border-b border-[#DEDAD0] bg-[#FAF7F0]">
        <div className="mx-auto max-w-7xl px-6 pt-10 pb-16 sm:pt-14 sm:pb-20">
          <Link
            to="/#services"
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0E5A1E] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All 6 Services
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: PREMIUM_EASE }}
            className="mt-8 grid items-start gap-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-[#0E5A1E] text-white">
                  <ServiceIcon name={service.icon} className="h-6 w-6" strokeWidth={1.8} />
                </span>
                <span
                  role="status"
                  className={`inline-flex items-center rounded-full px-3 py-1 text-[12px] font-semibold ${statusInfo.badgeClass}`}
                >
                  {statusInfo.label}
                </span>
              </div>

              <p className="font-hindi mt-5 text-[15px] font-semibold text-[#C81E1E]">
                {service.hindiLabel}
              </p>
              <h1 className="mt-1 font-display text-[32px] leading-[1.15] font-bold tracking-[-0.3px] text-[#1A1C19] sm:text-[44px]">
                {service.title}
              </h1>
              <p className="mt-4 max-w-2xl text-[17px] leading-[28px] text-[#4B524A]">
                {service.longDescription}
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Button variant="primary" size="lg" onClick={handleEnquire}>
                  Ask a General Question
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button variant="secondary" size="lg" to="/#services">
                  View All Services
                </Button>
              </div>
            </div>

            <aside className="mx-auto w-full max-w-[500px] space-y-4 lg:col-span-5 lg:ml-auto lg:mr-0">
              {image && (
                <div className="overflow-hidden rounded-[12px] border border-[#DEDAD0] bg-white shadow-sm">
                  <img
                    src={image.src}
                    alt={image.alt}
                    width={image.width || 500}
                    height={image.height || 500}
                    className={`block aspect-square w-full object-cover ${
                      image.position || 'object-center'
                    }`}
                  />
                </div>
              )}

              <div className="rounded-[12px] border border-[#DEDAD0] bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.6px] text-[#C81E1E]">
                  <Info className="h-4 w-4" aria-hidden="true" />
                  Pre-Launch Status
                </div>
                <p className="mt-2 font-display text-[20px] font-semibold text-[#1A1C19]">
                  {statusInfo.label}
                </p>
                <p className="mt-1.5 text-[14px] leading-[22px] text-[#4B524A]">
                  {statusInfo.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-[#DEDAD0] pt-4 text-[13px]">
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#0E5A1E] hover:underline"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    {COMPANY_INFO.email}
                  </a>
                  <a
                    href={`tel:${COMPANY_INFO.phoneHref}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#0E5A1E] hover:underline"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </aside>
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <h2 className="font-display text-[26px] font-bold text-[#1A1C19]">
              What to Know Right Now
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="mt-6 grid gap-4 sm:grid-cols-2">
            {service.plannedHighlights.map((point) => (
              <div
                key={point}
                className="flex items-start gap-3 rounded-[12px] border border-[#DEDAD0] bg-[#FAF7F0] p-5"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0E5A1E]" aria-hidden="true" />
                <p className="text-[14px] leading-[22px] text-[#1A1C19]">{point}</p>
              </div>
            ))}
          </Reveal>

          <div className="mt-14 border-t border-[#DEDAD0] pt-12">
            <h3 className="font-display text-[20px] font-semibold text-[#1A1C19]">
              Other Upcoming Services
            </h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {otherServices.map((other) => (
                <Link
                  key={other.id}
                  to={`/services/${other.slug}`}
                  className="group flex flex-col justify-between rounded-[12px] border border-[#DEDAD0] bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-[#0E5A1E]"
                >
                  <div>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] bg-[#0E5A1E] text-white">
                      <ServiceIcon name={other.icon} className="h-4 w-4" />
                    </span>
                    <h4 className="mt-3 font-display text-[16px] font-semibold text-[#1A1C19]">
                      {other.title}
                    </h4>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-[#991B1B]">
                    Coming Soon
                    <ArrowRight className="h-3 w-3 text-[#C81E1E]" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
