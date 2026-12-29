import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';

const STEPS = [
  {
    number: '01',
    label: 'STEP 1',
    title: 'Explore a Service',
    description:
      'Browse porter assistance, food on seat, travel essentials, wheelchair support, medicine care, and parcel pickup & drop.',
    isRed: false,
  },
  {
    number: '02',
    label: 'STEP 2',
    title: 'Service Launch Announcement',
    description:
      'Official updates will be shared once applicable permissions and operational readiness are confirmed.',
    isRed: false,
  },
  {
    number: '03',
    label: 'STEP 3',
    title: 'Use After Launch',
    description:
      'Once launched, eligible services will become available smoothly through approved RailEase channels.',
    isRed: true,
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="flex min-h-[calc(100svh-73px)] items-center bg-white py-12 md:py-16"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6">
        <Reveal className="flex max-w-2xl flex-col gap-1">
          <span className="text-[12px] font-semibold uppercase tracking-[0.6px] text-[#0E5A1E]">
            Future Concept • Under Development
          </span>
          <h2 className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.2px] text-[#1A1C19] text-balance md:text-[36px] md:leading-[44px]">
            How RailEase Will Work
          </h2>
          <p className="mt-1 text-[16px] leading-[24px] text-[#4B524A] text-pretty">
            An illustrative three-step concept of how services may work after
            official launch. Active booking is not yet enabled.
          </p>
        </Reveal>

        {/* Railway Route-Line Stepper */}
        <div className="relative">
          <div
            className="pointer-events-none absolute top-11 right-12 left-12 z-0 hidden h-0.5 bg-[#DEDAD0] md:block"
            aria-hidden="true"
          />

          <StaggerGroup
            stagger={0.09}
            className="relative z-10 grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {STEPS.map((step) => (
              <StaggerItem key={step.number} className="h-full">
                <div className="flex h-full flex-col gap-4 rounded-[12px] border border-[#DEDAD0] bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span
                      className={`tabular-nums inline-flex h-10 w-10 items-center justify-center rounded-full text-[14px] font-semibold text-white ${step.isRed ? 'bg-[#C81E1E]' : 'bg-[#0E5A1E]'
                        }`}
                    >
                      {step.number}
                    </span>
                    <span className="text-[12px] font-semibold uppercase tracking-[0.5px] text-[#4B524A]">
                      {step.label}
                    </span>
                  </div>
                  <h3 className="font-display text-[20px] leading-[28px] font-semibold text-[#1A1C19]">
                    {step.title}
                  </h3>
                  <p className="text-[14px] leading-[20px] text-[#4B524A] text-pretty">
                    {step.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
