import { ArrowRight, Info, MessageSquare } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';
import { COMPANY_INFO, services } from '../data/services';

export default function Services() {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="services"
      className="relative bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Our Services"
          title="Planned Services on One Connected Platform"
          description="Explore the five railway convenience and support services being prepared under RailEase. Clear status labels indicate what is pending confirmation and what is coming soon."
        />

        {/* Responsive 3x2 grid — all 5 service cards + 1 balanced enquiry card */}
        <StaggerGroup
          stagger={0.11}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          {services.map((service) => (
            <StaggerItem key={service.id} className="h-full">
              <ServiceCard service={service} />
            </StaggerItem>
          ))}

          {/* Balanced 6th companion card for enquiries (not a booking card) */}
          <StaggerItem className="h-full">
            <aside className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[20px] border border-[#145A43] bg-[#103D30] p-7 text-white shadow-[0_18px_42px_-20px_rgba(16,61,48,0.45)] transition-all duration-300 ease-premium hover:-translate-y-1.5 hover:shadow-[0_26px_52px_-20px_rgba(16,61,48,0.55)]">
              <div
                className="pointer-events-none absolute -top-14 -right-14 h-40 w-40 rounded-full bg-[#145A43]/70 transition-transform duration-500 ease-premium group-hover:scale-110"
                aria-hidden="true"
              />
              <div className="relative">
                <div className="flex h-13 w-13 items-center justify-center rounded-[14px] border border-white/15 bg-white/10 text-[#DCEBE1]">
                  <MessageSquare className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <p className="mt-6 text-[0.74rem] font-semibold uppercase tracking-[0.12em] text-[#DCEBE1]/80">
                  General Enquiries
                </p>
                <h3 className="mt-1.5 font-display text-[1.28rem] leading-[1.25] font-bold tracking-[-0.02em] text-white">
                  Interested in RailEase?
                </h3>
                <p className="mt-3 text-[0.95rem] leading-[1.65] text-[#DCEBE1]/82">
                  Have a question about our upcoming railway services or want to
                  register your interest? Send our team an enquiry directly.
                </p>
              </div>

              <div className="relative mt-7 border-t border-white/15 pt-4">
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="inline-flex cursor-pointer items-center gap-2 text-[0.9rem] font-semibold text-white transition-colors hover:text-[#DCEBE1]"
                >
                  Submit an Enquiry
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 ease-premium group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </aside>
          </StaggerItem>
        </StaggerGroup>

        {/* Transparent governance note */}
        <Reveal delay={0.18} className="mt-10">
          <div className="mx-auto flex max-w-3xl items-start gap-3 rounded-[16px] border border-[#DCEBE1] bg-[#F1F6F2] px-5 py-4 text-[0.86rem] leading-[1.6] text-[#4E5F55] sm:items-center sm:justify-center">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#145A43] sm:mt-0" aria-hidden="true" />
            <p>{COMPANY_INFO.statusDisclaimer}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
