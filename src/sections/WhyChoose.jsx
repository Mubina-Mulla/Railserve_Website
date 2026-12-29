import { HeartHandshake, Layers, Sparkles, TrainFront } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { StaggerGroup, StaggerItem } from '../components/Reveal';

const FEATURES = [
  {
    number: '01',
    icon: HeartHandshake,
    title: 'Passenger-Focused Services',
    description:
      'Designed around everyday requirements of Indian railway travelers with clarity and respect.',
  },
  {
    number: '02',
    icon: Layers,
    title: 'Multiple Services in One Platform',
    description:
      'Bringing luggage assistance, in-journey essentials, and parcel support under one connected roof.',
  },
  {
    number: '03',
    icon: Sparkles,
    title: 'Simple & Convenient Experience',
    description:
      'Clean layouts, clear status labels, and bilingual cues so information is easy for everyone to read.',
  },
  {
    number: '04',
    icon: TrainFront,
    title: 'A Vision for Better Journeys',
    description:
      'Focused on building thoughtful railway support services that put passenger comfort first.',
  },
];

export default function WhyChoose() {
  return (
    <section
      id="why-railease"
      className="relative bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          hindiLabel="हमें क्यों चुनें"
          eyebrow="Why Choose RailEase"
          title="Built with Indian Railway Passengers in Mind"
          description="Our focus is simple: make useful railway services easier to discover, understand, and enquire about."
        />

        <StaggerGroup
          stagger={0.1}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.number} className="h-full">
                <div className="group relative flex h-full flex-col overflow-hidden rounded-[20px] border border-[#DCEBE1] bg-[#F1F6F2]/55 p-7 transition-all duration-300 ease-premium hover:-translate-y-1 hover:border-[#D5A84B]/70 hover:bg-[#FAF6EC] hover:shadow-[var(--shadow-card)]">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-[13px] border border-[#D5A84B]/40 bg-[#145A43] text-[#F5EBD5] transition-transform duration-300 ease-premium group-hover:scale-105">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <span className="info-board-tag font-display text-[0.78rem] font-bold text-[#D5A84B]">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-[1.16rem] leading-[1.3] font-semibold tracking-[-0.018em] text-[#103D30]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[0.93rem] leading-[1.68] text-[#586960]">
                    {item.description}
                  </p>

                  <div
                    className="mt-auto pt-5"
                    aria-hidden="true"
                  >
                    <div className="h-[2px] w-10 rounded-full bg-[#D5A84B]/65 transition-all duration-300 ease-premium group-hover:w-16 group-hover:bg-[#D5A84B]" />
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
