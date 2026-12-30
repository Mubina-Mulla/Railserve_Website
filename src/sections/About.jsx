import { Reveal } from '../components/Reveal';
import { COMPANY_INFO } from '../data/services';
import aboutStation from '../assets/about-station.webp';

export default function About() {
  return (
    <section
      id="about"
      className="flex min-h-[calc(100svh-73px)] items-center border-y border-[#DEDAD0] bg-[#FAF7F0] py-12 md:py-16"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-stretch gap-8 px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left: Tall Vertical Station Image filling section height */}
        <Reveal className="lg:col-span-6">
          <div className="h-full overflow-hidden rounded-[16px] border border-[#DEDAD0] bg-white shadow-sm">
            <img
              src={aboutStation}
              alt="Real Indian Railways station platform at Howrah Junction with a WAP-7 locomotive, red-shirted porters, and waiting passengers"
              width={1280}
              height={960}
              loading="lazy"
              decoding="async"
              className="block h-[360px] w-full object-cover object-[42%_52%] sm:h-[440px] lg:h-full lg:min-h-[540px]"
            />
          </div>
        </Reveal>

        {/* Right: Balanced Content & Info Cards */}
        <Reveal
          delay={0.08}
          className="flex flex-col justify-center gap-5 lg:col-span-6"
        >
          <span className="text-[12px] font-semibold uppercase tracking-[0.6px] text-[#C81E1E]">
            About RailEase
          </span>
          <h2 className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.2px] text-[#1A1C19] text-balance md:text-[36px] md:leading-[44px]">
            Har Safar Mein, Thodi Aur Aasani.
          </h2>
          <p className="text-[16px] leading-[24px] text-[#4B524A] text-pretty">
            Travelling by train across India is an everyday lifeline for
            millions of families, students, and senior citizens. Yet finding
            reliable luggage help, fresh food, essentials, or parcel support
            often requires juggling multiple unverified contacts.
          </p>
          <p className="text-[16px] leading-[24px] text-[#4B524A] text-pretty">
            Built by{' '}
            <strong className="font-semibold text-[#1A1C19]">
              {COMPANY_INFO.legalName}
            </strong>
            , RailEase aims to bring these passenger-focused services together
            under one clear, trustworthy platform —{' '}
            <em>{COMPANY_INFO.tagline}</em>
          </p>

          <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
            <div className="rounded-[12px] border border-[#DEDAD0] bg-white p-5 shadow-sm">
              <span className="font-display block text-[20px] leading-[28px] font-semibold text-[#0E5A1E]">
                6 Planned Services
              </span>
              <span className="text-[14px] leading-[20px] text-[#4B524A]">
                Luggage, food, essentials, wheelchair care, medicine concept &amp; parcels
              </span>
            </div>
            <div className="rounded-[12px] border border-[#DEDAD0] bg-white p-5 shadow-sm">
              <span className="font-display block text-[20px] leading-[28px] font-semibold text-[#C81E1E]">
                Pre-Launch
              </span>
              <span className="text-[14px] leading-[20px] text-[#4B524A]">
                Enquiries open for early updates and general questions
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
