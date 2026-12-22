import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ServiceIcon from './ServiceIcon';
import { resolveServiceStatus, isServiceBookable } from '../data/services';

/**
 * Reusable Service Card driven by central configuration in src/data/services.js.
 * Coming Soon & Pending services never display booking controls.
 */
export default function ServiceCard({ service }) {
  const statusInfo = resolveServiceStatus(service);
  const bookable = isServiceBookable(service);
  const isFeatured = service.featured;

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[20px] border bg-white p-7 transition-all duration-300 ease-premium hover:-translate-y-1.5 ${
        isFeatured
          ? 'border-[#BDD6C6] shadow-[0_12px_34px_-18px_rgba(16,61,48,0.22)] hover:border-[#145A43]/45 hover:shadow-[0_24px_48px_-20px_rgba(16,61,48,0.28)]'
          : 'border-[#DCEBE1] shadow-[var(--shadow-card)] hover:border-[#145A43]/35 hover:shadow-[var(--shadow-card-hover)]'
      }`}
    >
      {/* Subtle top-right ambient radial hover accent */}
      <div
        className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#DCEBE1]/0 transition-all duration-500 ease-premium group-hover:bg-[#DCEBE1]/55"
        aria-hidden="true"
      />

      {/* Header row: Icon + Status Pill */}
      <div className="relative flex flex-wrap items-start justify-between gap-3">
        <div
          className={`flex h-13 w-13 items-center justify-center rounded-[14px] border transition-all duration-300 ease-premium group-hover:scale-[1.04] ${
            isFeatured
              ? 'border-[#145A43]/15 bg-[#145A43] text-white'
              : 'border-[#DCEBE1] bg-[#F1F6F2] text-[#145A43] group-hover:border-[#145A43]/20 group-hover:bg-[#145A43] group-hover:text-white'
          }`}
        >
          <ServiceIcon name={service.icon} className="h-6 w-6" strokeWidth={1.75} />
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[0.72rem] font-semibold leading-tight tracking-[0.01em] ${statusInfo.badgeClass}`}
        >
          <span
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${statusInfo.dotClass}`}
            aria-hidden="true"
          />
          {statusInfo.label}
        </span>
      </div>

      {/* Category & Title */}
      <div className="relative mt-6 flex-1">
        <p className="text-[0.74rem] font-semibold uppercase tracking-[0.11em] text-[#66756C]">
          {service.shortLabel}
        </p>
        <h3 className="mt-1.5 font-display text-[1.28rem] leading-[1.25] font-bold tracking-[-0.02em] text-[#103D30]">
          {service.title}
        </h3>
        <p className="mt-3 text-[0.95rem] leading-[1.65] text-[#66756C]">
          {service.description}
        </p>
      </div>

      {/* Footer action — informational Learn More only unless strictly approved */}
      <div className="relative mt-7 flex items-center justify-between border-t border-[#EDF3EF] pt-4">
        <Link
          to={`/services/${service.slug}`}
          className="inline-flex items-center gap-1.5 text-[0.88rem] font-semibold text-[#145A43] transition-colors duration-200 hover:text-[#103D30]"
          aria-label={`${service.ctaLabel} about ${service.title}`}
        >
          <span className="link-underline">{service.ctaLabel}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 ease-premium group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>

        {/* {!bookable && (
          <span className="text-[0.72rem] font-medium text-[#8A9990]">
            Info preview
          </span>
        )} */}
      </div>
    </article>
  );
}
