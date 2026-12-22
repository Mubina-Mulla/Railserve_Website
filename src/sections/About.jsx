import { CheckCircle2, Layers, ShieldCheck, Smartphone } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { COMPANY_INFO } from '../data/services';
import aboutStation from '../assets/about-station.webp';

const PRINCIPLES = [
  {
    icon: Layers,
    title: 'Unified Platform Vision',
    description:
      'Bringing multiple passenger convenience and railway support categories together under one clear experience.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Status Updates',
    description:
      'Every service clearly displays whether it is pending confirmation or coming soon—without misleading claims.',
  },
  {
    icon: Smartphone,
    title: 'Passenger-First Design',
    description:
      'Built to stay simple, calm, and easy to navigate for everyday railway passengers on any device.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Architectural Railway Image */}
          <div className="lg:col-span-6">
            <Reveal className="relative">
              <div
                className="pointer-events-none absolute -top-3 -left-3 hidden h-28 w-28 rounded-tl-[24px] border-t-2 border-l-2 border-[#CFE2D5] sm:block"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[22px] border border-[#DCEBE1] bg-[#F1F6F2] shadow-[var(--shadow-elevated)]">
                <img
                  src={aboutStation}
                  alt="Bright, symmetrical modern railway station concourse with arched glass ceilings and subtle greenery"
                  width={1200}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 ease-premium hover:scale-[1.025]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#103D30]/32 via-transparent to-transparent"
                  aria-hidden="true"
                />

                {/* Minimal corporate identity caption */}
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-auto">
                  <div className="inline-flex items-center gap-2.5 rounded-[14px] border border-white/25 bg-[#103D30]/85 px-4 py-2.5 text-white backdrop-blur-md">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#DCEBE1]" aria-hidden="true" />
                    <span className="text-[0.82rem] font-medium text-white">
                      {COMPANY_INFO.legalName}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Honest Company Introduction */}
          <div className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow="About RailEase"
              title="Thoughtfully Built for Everyday Railway Journeys"
            />

            <Reveal delay={0.1} className="mt-6 space-y-4 text-[1.02rem] leading-[1.75] text-[#4E5F55]">
              <p>
                RailEase is a railway services platform being developed to bring
                multiple passenger convenience and railway support services
                together in one place.
              </p>
              <p>
                Our vision is to simplify access to useful services through a
                connected and user-friendly digital experience.
              </p>
            </Reveal>

            <Reveal delay={0.18} className="mt-9 space-y-4">
              {PRINCIPLES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group flex items-start gap-4 rounded-[16px] border border-[#E5EFE8] bg-[#F8FBF9] p-4 transition-all duration-300 ease-premium hover:border-[#CFE2D5] hover:bg-[#F1F6F2]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border border-[#DCEBE1] bg-white text-[#145A43] transition-colors duration-300 group-hover:bg-[#145A43] group-hover:text-white">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-[1rem] font-bold tracking-[-0.015em] text-[#103D30]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[0.9rem] leading-[1.6] text-[#66756C]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
