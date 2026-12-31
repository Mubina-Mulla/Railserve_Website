import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ServiceIcon from './ServiceIcon';
import { resolveServiceStatus, isServiceBookable } from '../data/services';
import { SERVICE_IMAGES } from '../data/serviceImages';

/**
 * Reusable Indian Railway-inspired Service Card driven by src/data/services.js.
 * Coming Soon & Pending services never display booking controls.
 */
export default function ServiceCard({ service }) {
  const statusInfo = resolveServiceStatus(service);
  const bookable = isServiceBookable(service);
  const isFeatured = service.featured;
  const image = SERVICE_IMAGES[service.slug];

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[20px] border bg-white transition-all duration-300 ease-premium hover:-translate-y-1.5 ${
        isFeatured
          ? 'border-[#D5A84B]/70 shadow-[0_14px_36px_-18px_rgba(16,61,48,0.24)] hover:border-[#D5A84B] hover:shadow-[0_26px_52px_-20px_rgba(16,61,48,0.3)]'
          : 'border-[#E5DAC1] shadow-[var(--shadow-card)] hover:border-[#D5A84B]/75 hover:shadow-[var(--shadow-card-hover)]'
      }`}
    >
      {/* Top Railway-Inspired Editorial Photograph */}
      {image && (
        <div className="relative aspect-square w-full overflow-hidden bg-[#103D30]">
          <img
            src={image.src}
            alt={image.alt}
            width={image.width || 500}
            height={image.height || 500}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-premium group-hover:scale-[1.05]"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#103D30]/65 via-[#103D30]/12 to-transparent"
            aria-hidden="true"
          />

          {/* Crisp floating Lucide icon */}
          <div
            className={`absolute bottom-3.5 left-3.5 flex h-11 w-11 items-center justify-center rounded-[12px] border shadow-[0_8px_20px_-6px_rgba(0,0,0,0.4)] transition-transform duration-300 ease-premium group-hover:scale-105 ${
              isFeatured
                ? 'border-[#D5A84B] bg-[#D5A84B] text-[#103D30]'
                : 'border-[#D5A84B]/45 bg-[#145A43]/95 text-[#F5EBD5]'
            }`}
          >
            <ServiceIcon name={service.icon} className="h-5 w-5" strokeWidth={1.8} />
          </div>
        </div>
      )}

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        {/* Status Pill */}
        <div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[0.71rem] font-semibold leading-snug tracking-[0.01em] ${statusInfo.badgeClass}`}
          >
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${statusInfo.dotClass}`}
              aria-hidden="true"
            />
            {statusInfo.label}
          </span>
        </div>

        {/* Hindi + English Title */}
        <p className="font-hindi mt-4 text-[0.76rem] font-medium text-[#8F6B20]">
          {service.hindiLabel}
        </p>
        <h3 className="mt-1 font-display text-[1.24rem] leading-[1.25] font-semibold tracking-[-0.02em] text-[#103D30]">
          {service.title}
        </h3>
        <p className="mt-2.5 flex-1 text-[0.94rem] leading-[1.65] text-[#586960]">
          {service.description}
        </p>

        {/* Footer Action */}
        <div className="mt-6 flex items-center justify-between border-t border-[#EFE8D6] pt-4">
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 text-[0.88rem] font-semibold text-[#145A43] transition-colors duration-200 hover:text-[#103D30]"
            aria-label={`${service.ctaLabel} about ${service.title}`}
          >
            <span className="link-underline">{service.ctaLabel}</span>
            <ArrowRight
              className="h-4 w-4 text-[#D5A84B] transition-transform duration-300 ease-premium group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>

          {!bookable && (
            <span className="text-[0.72rem] font-medium text-[#7C8D84]">
              Info only
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
