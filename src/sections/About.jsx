import { Link } from 'react-router-dom';
import {
  Accessibility,
  ConciergeBell,
  Luggage,
  Package,
  ShoppingBasket,
  BriefcaseMedical,
  TrainFront,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { COMPANY_INFO, services } from '../data/services';
import aboutStation from '../assets/about-station.webp';
import aboutSkyline from '../assets/about-skyline.webp';

const CARD_META = {
  'coolie-porter-booking': {
    label: 'Coolie Service',
    sub: 'Get help with luggage',
    Icon: Luggage,
  },
  'food-on-seat': {
    label: 'Food on Seat',
    sub: 'Planned meals onboard',
    Icon: ConciergeBell,
  },
  'grocery-travel-essentials': {
    label: 'Grocery & Travel Essentials',
    sub: 'Daily travel needs',
    Icon: ShoppingBasket,
  },
  'wheelchair-assistance': {
    label: 'Wheelchair Assistance',
    sub: 'Travel with ease',
    Icon: Accessibility,
  },
  'medicine-request': {
    label: 'Medical Assistance',
    sub: 'Care concept when needed',
    Icon: BriefcaseMedical,
  },
  'parcel-pickup-and-drop': {
    label: 'Parcel Pickup & Delivery',
    sub: 'Parcel support concept',
    Icon: Package,
  },
};

export default function About() {
  return (
    <section
      id="about"
      className="relative flex min-h-[calc(100svh-73px)] flex-col justify-between overflow-hidden border-y border-[#DEDAD0] bg-[#FAF7F0] pt-12 md:pt-16"
    >
      {/* Subtle pale-sage organic glow top-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-16 h-80 w-80 rounded-full bg-[#DCE9D9]/55 blur-2xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: New Delhi Vande Bharat photo with tight deep-green rounded accent frame */}
          <Reveal className="lg:col-span-6">
            <div className="relative mx-auto max-w-[600px] lg:max-w-none">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-[5px] -left-[5px] h-[88%] w-[88%] rounded-bl-[24px] rounded-tl-[20px] rounded-br-[20px] border-b-[5px] border-l-[5px] border-[#0E5A1E]"
              />
              <div className="relative overflow-hidden rounded-[20px] border border-[#0E5A1E]/20 bg-white shadow-[0_18px_42px_-20px_rgba(26,28,25,0.22)]">
                <img
                  src={aboutStation}
                  alt="Vande Bharat Express parked at New Delhi Railway Station platform 1 with passengers walking along the platform"
                  width={596}
                  height={536}
                  loading="lazy"
                  decoding="async"
                  className="block h-[310px] w-full object-cover object-center sm:h-[390px] lg:h-[455px]"
                />
              </div>
            </div>
          </Reveal>

          {/* Right: Editorial Copy & 3x2 Clean White Service Cards */}
          <Reveal
            delay={0.08}
            className="flex flex-col justify-center gap-4 lg:col-span-6"
          >
            <div className="flex items-center gap-2">
              <span className="h-[2px] w-5 rounded-full bg-[#C81E1E]" aria-hidden="true" />
              <span className="text-[12px] font-bold uppercase tracking-[0.9px] text-[#C81E1E]">
                About RailEase
              </span>
            </div>

            <h2 className="font-display text-[32px] leading-[1.1] font-bold tracking-[-0.4px] text-[#1A1C19] text-balance sm:text-[42px] lg:text-[46px]">
              Har Safar Mein,
              <br />
              Thodi Aur <span className="text-[#C81E1E]">Aasani.</span>
            </h2>

            <p className="text-[15.5px] leading-[24px] text-[#3F463E] text-pretty">
              Travelling by train across India is an everyday lifeline for
              millions of families, students, and senior citizens. Yet finding
              reliable luggage help, fresh food, essentials, or parcel support
              often requires juggling multiple unverified contacts.
            </p>
            <p className="text-[15.5px] leading-[24px] text-[#3F463E] text-pretty">
              Built by{' '}
              <strong className="font-bold text-[#1A1C19]">
                {COMPANY_INFO.legalName}
              </strong>
              , RailEase aims to bring these passenger-focused services together
              under one clear, trustworthy platform —{' '}
              <em className="font-semibold text-[#0E5A1E]">
                {COMPANY_INFO.tagline}
              </em>
            </p>

            {/* 3x2 Compact Mini Service Cards matching mockup style */}
            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2 xl:grid-cols-3">
              {services.map((service) => {
                const meta = CARD_META[service.slug] || {
                  label: service.title,
                  sub: service.shortLabel,
                  Icon: Luggage,
                };
                const Icon = meta.Icon;

                return (
                  <Link
                    key={service.id}
                    to={`/services/${service.slug}`}
                    className="group flex items-center gap-2.5 rounded-[12px] border border-[#DEDAD0] bg-white px-3.5 py-3 shadow-[0_2px_10px_-4px_rgba(26,28,25,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E5A1E]/45 hover:shadow-[0_10px_22px_-12px_rgba(14,90,30,0.2)]"
                  >
                    <Icon
                      className="h-6 w-6 shrink-0 text-[#0E5A1E] transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <h3 className="text-[12.5px] leading-[1.2] font-bold text-[#1A1C19]">
                        {meta.label}
                      </h3>
                      <p className="mt-0.5 text-[10.5px] leading-[1.25] text-[#6B7268]">
                        {meta.sub}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Centered Indian Railway Divider: thin green lines + circular red train badge */}
        <Reveal
          delay={0.14}
          className="relative z-10 mt-10 flex items-center justify-center gap-5 md:mt-12"
        >
          <span
            aria-hidden="true"
            className="h-[1.5px] w-full max-w-[190px] bg-[#0E5A1E]/65"
          />
          <span
            aria-hidden="true"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#C81E1E] text-white shadow-[0_10px_22px_-6px_rgba(200,30,30,0.5)] ring-4 ring-[#FAF7F0]"
          >
            <TrainFront className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <span
            aria-hidden="true"
            className="h-[1.5px] w-full max-w-[190px] bg-[#0E5A1E]/65"
          />
        </Reveal>
      </div>

      {/* Exact sage-green train & Indian heritage skyline illustration strip blended seamlessly */}
      <div className="relative z-0 -mt-6 w-full overflow-hidden md:-mt-10">
        <img
          src={aboutSkyline}
          alt=""
          aria-hidden="true"
          width={1166}
          height={102}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full select-none object-cover object-bottom mix-blend-multiply"
        />
      </div>
    </section>
  );
}
