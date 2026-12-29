import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ServiceIcon from '../components/ServiceIcon';
import RouteDivider from '../components/RouteDivider';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';
import { services, resolveServiceStatus } from '../data/services';

export default function ComingSoon() {
  const upcomingServices = services.filter(
    (s) => s.status === 'COMING_SOON'
  );

  return (
    <section
      id="coming-soon"
      className="deep-green-surface relative overflow-hidden py-20 text-[#F5EBD5] sm:py-24 lg:py-28"
    >
      {/* Subtle track lines */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.09]"
        viewBox="0 0 1440 560"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-60 440C280 340 560 510 980 330C1210 230 1350 205 1500 245"
          stroke="#D5A84B"
          strokeWidth="1.6"
        />
        <path
          d="M-40 485C320 385 640 545 1060 375C1270 290 1385 265 1500 300"
          stroke="#F5EBD5"
          strokeWidth="1.1"
          strokeDasharray="6 9"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          theme="dark"
          hindiLabel="जल्द आ रहा है"
          eyebrow="Coming Soon"
          title="More Convenience Is Coming Your Way."
          description="We are working towards bringing more useful services closer to railway passengers."
        />

        <StaggerGroup
          stagger={0.1}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {upcomingServices.map((service) => {
            const statusInfo = resolveServiceStatus(service);
            return (
              <StaggerItem key={service.id} className="h-full">
                <article className="group flex h-full flex-col rounded-[20px] border border-[#D5A84B]/32 bg-[#0B2C22]/72 p-6 backdrop-blur-sm transition-all duration-300 ease-premium hover:-translate-y-1.5 hover:border-[#D5A84B]/80 hover:bg-[#145A43]/72">
                  {/* Status header row */}
                  <div className="flex items-center justify-end gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D5A84B]/45 bg-[#D5A84B]/14 px-2.5 py-1 text-[0.68rem] font-semibold text-[#F5EBD5]">
                      <Clock className="h-3 w-3 text-[#D5A84B]" aria-hidden="true" />
                      {statusInfo.shortLabel}
                    </span>
                  </div>

                  <div className="mt-5 flex h-12 w-12 items-center justify-center rounded-[13px] border border-[#F5EBD5]/15 bg-[#145A43] text-[#F5EBD5] transition-colors group-hover:bg-[#D5A84B] group-hover:text-[#103D30]">
                    <ServiceIcon name={service.icon} className="h-5 w-5" strokeWidth={1.75} />
                  </div>

                  <p className="font-hindi mt-4 text-[0.76rem] font-medium text-[#D5A84B]">
                    {service.hindiLabel}
                  </p>
                  <h3 className="mt-1 font-display text-[1.18rem] leading-[1.3] font-semibold text-[#F5EBD5]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[0.9rem] leading-[1.65] text-[#F5EBD5]/76">
                    {service.description}
                  </p>

                  <div className="mt-6 border-t border-[#F5EBD5]/12 pt-4">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-[0.86rem] font-semibold text-[#D5A84B] transition-colors hover:text-[#F5EBD5]"
                    >
                      View Overview
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        <Reveal delay={0.18} className="mt-12 text-center">
          <RouteDivider tone="dark" className="mb-4" />
          <p className="text-[0.82rem] text-[#F5EBD5]/70">
            Launch timelines will be announced only after official confirmation.
            Booking is not yet open for Coming Soon services.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
