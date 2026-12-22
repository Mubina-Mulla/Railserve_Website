import { motion } from 'framer-motion';
import { Compass, Send, BellRing } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { PREMIUM_EASE, StaggerGroup, StaggerItem } from '../components/Reveal';

const STEPS = [
  {
    number: '01',
    title: 'Choose a Service',
    description:
      'Explore the planned railway convenience and support services offered by RailEase and review each service’s current status.',
    icon: Compass,
  },
  {
    number: '02',
    title: 'Submit a Request',
    description:
      'Submit an enquiry today—or a service request when a specific service is officially confirmed and enabled.',
    icon: Send,
  },
  {
    number: '03',
    title: 'Receive Updates',
    description:
      'Get relevant updates, responses, and status notifications through approved RailEase communication channels.',
    icon: BellRing,
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden border-y border-[#E3EDE6] bg-[#F1F6F2] py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle radial dot pattern */}
      <div
        className="route-grid-pattern pointer-events-none absolute inset-0 opacity-55"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="How It Works"
          title="Simple, Transparent & Easy to Follow"
          description="Accessing information and submitting enquiries with RailEase is designed around three straightforward steps."
        />

        <div className="relative mt-16">
          {/* Desktop animated connecting track line */}
          <div
            className="pointer-events-none absolute top-[54px] right-[16%] left-[16%] hidden h-[2px] overflow-hidden rounded-full bg-[#DCEBE1] md:block"
            aria-hidden="true"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.05, delay: 0.15, ease: PREMIUM_EASE }}
              className="h-full w-full origin-left bg-gradient-to-r from-[#145A43]/35 via-[#145A43] to-[#145A43]/35"
            />
          </div>

          <StaggerGroup
            stagger={0.14}
            className="relative grid gap-7 md:grid-cols-3 md:gap-8"
          >
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <StaggerItem key={step.number} className="relative">
                  {/* Mobile vertical connector */}
                  {index < STEPS.length - 1 && (
                    <div
                      className="pointer-events-none absolute -bottom-7 left-1/2 h-7 w-[2px] -translate-x-1/2 bg-[#CFE2D5] md:hidden"
                      aria-hidden="true"
                    />
                  )}

                  <div className="group flex h-full flex-col items-center rounded-[20px] border border-[#DCEBE1] bg-white px-7 py-8 text-center shadow-[var(--shadow-card)] transition-all duration-300 ease-premium hover:-translate-y-1 hover:border-[#145A43]/35 hover:shadow-[var(--shadow-card-hover)]">
                    {/* Numbered circular icon node */}
                    <div className="relative flex h-[74px] w-[74px] items-center justify-center rounded-full border-4 border-[#F1F6F2] bg-[#145A43] text-white shadow-[0_12px_28px_-10px_rgba(20,90,67,0.52)] transition-transform duration-300 ease-premium group-hover:scale-105">
                      <Icon className="h-7 w-7" strokeWidth={1.7} aria-hidden="true" />
                      <span className="absolute -top-1.5 -right-1.5 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#103D30] font-display text-[0.7rem] font-bold text-[#DCEBE1]">
                        {step.number}
                      </span>
                    </div>

                    <p className="mt-6 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#145A43]">
                      Step {step.number}
                    </p>
                    <h3 className="mt-1.5 font-display text-[1.28rem] font-bold tracking-[-0.02em] text-[#103D30]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[0.95rem] leading-[1.68] text-[#66756C]">
                      {step.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
