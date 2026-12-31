import { Link } from 'react-router-dom';
import { Info, ArrowRight } from 'lucide-react';
import ServiceIcon from '../components/ServiceIcon';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';
import { resolveServiceStatus, services } from '../data/services';
import { SERVICE_IMAGES } from '../data/serviceImages';

export default function Services() {
  return (
    <section
      id="services"
      className="flex min-h-[calc(100svh-73px)] items-center bg-white py-12 md:py-14"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6">
        {/* Header Row with Bottom Hairline Rule */}
        <Reveal className="flex flex-col justify-between gap-4 border-b border-[#DEDAD0] pb-6 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-1">
            <span className="text-[12px] font-semibold uppercase tracking-[0.6px] text-[#C81E1E]">
              Passenger &amp; Parcel Portfolio
            </span>
            <h2 className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.2px] text-[#1A1C19] md:text-[36px] md:leading-[44px]">
              Our Planned Railway Services
            </h2>
            <p className="mt-1 text-[16px] leading-[24px] text-[#4B524A] text-pretty">
              Six essential journey services designed for Indian railway
              passengers. All services are currently in pre-launch preparation
              and not yet open for booking.
            </p>
          </div>

          <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-[12px] border border-[#DEDAD0] bg-white px-3.5 py-2 md:self-auto">
            <Info className="h-[18px] w-[18px] text-[#0E5A1E]" aria-hidden="true" />
            <span className="text-[12px] font-semibold tracking-[0.3px] text-[#1A1C19]">
              Informational Preview Only
            </span>
          </div>
        </Reveal>

        {/* Clean 3x2 Equal-Height Card Grid — ALL 6 Services Coming Soon */}
        <StaggerGroup
          stagger={0.07}
          className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => {
            const statusInfo = resolveServiceStatus(service);
            const image = SERVICE_IMAGES[service.slug];

            return (
              <StaggerItem key={service.id} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-[12px] border border-[#DEDAD0] bg-white shadow-sm transition-shadow duration-150 hover:shadow-md">
                  <div className="relative aspect-square w-full shrink-0 overflow-hidden bg-[#F1EFE9]">
                    {image && (
                      <img
                        src={image.src}
                        alt={image.alt}
                        width={image.width || 500}
                        height={image.height || 500}
                        loading="lazy"
                        decoding="async"
                        className={`block h-full w-full object-cover transition-transform duration-500 ease-premium group-hover:scale-[1.03] ${
                          image.position || 'object-center'
                        }`}
                      />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-3 p-5">
                    <div className="flex flex-col gap-2">
                      <header className="flex min-h-[32px] items-start justify-between gap-3">
                        <h3 className="font-display text-[20px] leading-[26px] font-semibold text-[#1A1C19]">
                          {service.title}
                        </h3>
                        <span
                          role="status"
                          className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${statusInfo.badgeClass}`}
                        >
                          {statusInfo.label}
                        </span>
                      </header>
                      <p className="text-[14px] leading-[20px] text-[#4B524A] text-pretty">
                        {service.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#DEDAD0] pt-3">
                      <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0E5A1E]">
                        <ServiceIcon name={service.icon} className="h-4 w-4" strokeWidth={1.8} />
                        <span>{service.shortLabel}</span>
                      </span>
                      <Link
                        to={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#4B524A] transition-colors hover:text-[#0E5A1E]"
                      >
                        <span>Details</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
