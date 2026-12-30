import { motion } from 'framer-motion';
import {
  Compass,
  Megaphone,
  TrainFront,
  Ticket,
  BadgeCheck,
  Route,
} from 'lucide-react';
import { PREMIUM_EASE, Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';

const TICKET_STEPS = [
  {
    number: '01',
    stepPill: 'STEP 1',
    headerLabel: 'STEP 01 • DISCOVERY',
    title: 'Explore a Service',
    description:
      'Browse porter assistance, food on seat, travel essentials, wheelchair support, medicine care, and parcel pickup & drop.',
    stageLabel: 'STAGE 01 / 03',
    stubText: 'Service Preview',
    headerIcon: Compass,
    stubIcon: Ticket,
    accent: 'green',
    comingSoonBadge: false,
  },
  {
    number: '02',
    stepPill: 'STEP 2',
    headerLabel: 'STEP 02 • READINESS',
    title: 'Service Launch Announcement',
    description:
      'Official updates will be shared once applicable permissions and operational readiness are confirmed.',
    stageLabel: 'STAGE 02 / 03',
    stubText: 'Official Updates',
    headerIcon: Megaphone,
    stubIcon: BadgeCheck,
    accent: 'green',
    comingSoonBadge: false,
  },
  {
    number: '03',
    stepPill: 'STEP 3',
    headerLabel: 'STEP 03 • LAUNCH',
    title: 'Use After Launch',
    description:
      'Once launched, eligible services will become available smoothly through approved RailEase channels.',
    stageLabel: 'STAGE 03 / 03',
    stubText: 'Approved Channels',
    headerIcon: TrainFront,
    stubIcon: null,
    accent: 'red',
    comingSoonBadge: true,
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="flex min-h-[calc(100svh-73px)] items-center bg-white py-14 md:py-20"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6">
        {/* Top Header Row */}
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-1.5">
            <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.6px] text-[#0E5A1E]">
              <span className="h-2 w-2 rounded-full bg-[#0E5A1E]" aria-hidden="true" />
              Future Concept • Under Development
            </span>
            <h2 className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.2px] text-[#1A1C19] text-balance md:text-[38px] md:leading-[46px]">
              How RailEase Will Work
            </h2>
            <p className="mt-0.5 text-[15px] leading-[24px] text-[#4B524A] text-pretty md:text-[16px]">
              An illustrative three-step concept of how services may work after
              official launch. Active booking is not yet enabled.
            </p>
          </div>

          <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#DEDAD0] bg-[#FAF7F0] px-4 py-2 text-[13px] font-semibold text-[#1A1C19] md:self-auto">
            <Route className="h-4 w-4 text-[#0E5A1E]" aria-hidden="true" />
            <span>3-Stage Passenger Journey</span>
          </div>
        </Reveal>

        {/* Desktop Railway Route-Track Stepper */}
        <div className="hidden md:grid md:grid-cols-3 md:gap-6" aria-hidden="true">
          {TICKET_STEPS.map((step, idx) => {
            const isRed = step.accent === 'red';
            return (
              <div key={step.number} className="flex items-center">
                <span
                  className={`tabular-nums inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[13px] font-bold text-white shadow-sm ${
                    isRed ? 'bg-[#C81E1E]' : 'bg-[#0E5A1E]'
                  }`}
                >
                  {step.number}
                </span>
                <span
                  className={`ml-2.5 shrink-0 rounded-full border bg-white px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.4px] ${
                    isRed
                      ? 'border-[#FEE2E2] bg-[#FEE2E2]/45 text-[#991B1B]'
                      : 'border-[#DEDAD0] text-[#0E5A1E]'
                  }`}
                >
                  {step.stepPill}
                </span>
                <div className="ml-3 h-[3px] flex-1 overflow-hidden rounded-full bg-[#DEDAD0]">
                  {idx < TICKET_STEPS.length - 1 && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.75, delay: idx * 0.2, ease: PREMIUM_EASE }}
                      className="h-full w-full origin-left bg-[#0E5A1E]"
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Perforated Railway Ticket-Style Cards (Responsive 1-col mobile / 3-col desktop) */}
        <StaggerGroup
          stagger={0.09}
          className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3"
        >
          {TICKET_STEPS.map((step, idx) => {
            const HeaderIcon = step.headerIcon;
            const StubIcon = step.stubIcon;
            const isRed = step.accent === 'red';

            return (
              <StaggerItem key={step.number} className="relative flex flex-col">
                {/* Mobile Stepper Node */}
                <div className="mb-3 flex items-center gap-2.5 md:hidden">
                  <span
                    className={`tabular-nums inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[12px] font-bold text-white ${
                      isRed ? 'bg-[#C81E1E]' : 'bg-[#0E5A1E]'
                    }`}
                  >
                    {step.number}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.4px] ${
                      isRed
                        ? 'border-[#FEE2E2] bg-[#FEE2E2]/55 text-[#991B1B]'
                        : 'border-[#DEDAD0] bg-[#FAF7F0] text-[#0E5A1E]'
                    }`}
                  >
                    {step.stepPill}
                  </span>
                  <span
                    className={`h-[2px] flex-1 ${
                      isRed ? 'bg-[#DEDAD0]' : 'bg-[#0E5A1E]/45'
                    }`}
                    aria-hidden="true"
                  />
                </div>

                {/* Ticket Card */}
                <article className="group flex h-full flex-col overflow-hidden rounded-[14px] border border-[#DEDAD0] bg-white shadow-sm transition-all duration-200 ease-premium hover:-translate-y-1 hover:shadow-md">
                  {/* Colored Ticket Header Band */}
                  <div
                    className={`flex items-center justify-between gap-3 px-6 py-4 text-white ${
                      isRed ? 'bg-[#C81E1E]' : 'bg-[#0E5A1E]'
                    }`}
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-[0.7px] text-white/95">
                      {step.headerLabel}
                    </span>
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white ${
                        isRed ? 'text-[#C81E1E]' : 'text-[#0E5A1E]'
                      }`}
                    >
                      <HeaderIcon className="h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />
                    </span>
                  </div>

                  {/* Ticket Main Body */}
                  <div className="flex flex-1 flex-col px-6 pt-7 pb-6">
                    <h3 className="font-display text-[21px] leading-[28px] font-semibold text-[#1A1C19]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[22px] text-[#4B524A] text-pretty">
                      {step.description}
                    </p>
                  </div>

                  {/* Perforated Tear Line with Side Punch-Hole Cutouts */}
                  <div className="relative flex items-center" aria-hidden="true">
                    <span className="absolute -left-2.5 h-5 w-5 rounded-full border border-[#DEDAD0] bg-white" />
                    <div className="mx-3 w-full border-t border-dashed border-[#DEDAD0]" />
                    <span className="absolute -right-2.5 h-5 w-5 rounded-full border border-[#DEDAD0] bg-white" />
                  </div>

                  {/* Warm Cream Ticket Stub Footer */}
                  <div className="flex items-center justify-between gap-3 bg-[#FAF7F0] px-6 py-4">
                    <div className="flex flex-col">
                      <span className="tabular-nums text-[11px] font-semibold uppercase tracking-[0.5px] text-[#6E736C]">
                        {step.stageLabel}
                      </span>
                      <span
                        className={`text-[13px] font-semibold ${
                          isRed ? 'text-[#991B1B]' : 'text-[#0E5A1E]'
                        }`}
                      >
                        {step.stubText}
                      </span>
                    </div>

                    {step.comingSoonBadge ? (
                      <span className="inline-flex shrink-0 items-center rounded-full bg-[#FEE2E2] px-2.5 py-0.5 text-[11px] font-semibold text-[#991B1B]">
                        Coming Soon
                      </span>
                    ) : (
                      StubIcon && (
                        <StubIcon
                          className="h-5 w-5 shrink-0 text-[#0E5A1E]"
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                      )
                    )}
                  </div>
                </article>

                {/* Mobile vertical connector between cards */}
                {idx < TICKET_STEPS.length - 1 && (
                  <div
                    className="mx-auto my-1 h-4 w-[2px] border-l-2 border-dashed border-[#DEDAD0] md:hidden"
                    aria-hidden="true"
                  />
                )}
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
