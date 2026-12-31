import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, TrainFront } from 'lucide-react';
import { PREMIUM_EASE } from '../components/Reveal';
import heroTrain1 from '../assets/hero-train.webp';
import heroTrain2 from '../assets/hero-train-2.webp';
import heroTrain3 from '../assets/hero-train-3.webp';

const HERO_SLIDES = [
  {
    id: 'vande-bharat',
    image: heroTrain1,
    alt: 'Real Vande Bharat Express curving through lush green Indian countryside',
    position: 'object-[72%_48%]',
    pill: 'Passenger Services • Coming Soon',
    headline: 'Aapka Safar, Ab Aur Aasaan.',
    hindi: 'आपका सफर, अब और आसान।',
    description:
      'Railway journeys ke liye helpful services — sab ek jagah. Coming Soon on RailEase.',
  },
  {
    id: 'rajdhani',
    image: heroTrain2,
    alt: 'Real Indian Railways red LHB Rajdhani Express hauled by a WAP-4 electric locomotive',
    position: 'object-[78%_56%]',
    pill: 'One Platform • Coming Soon',
    headline: 'Safar Aapka, Sahulat Hamari.',
    hindi: 'सफर आपका, सहूलत हमारी।',
    description:
      'Coolie, food, essentials, wheelchair care, medicine concept & parcels — sab ek platform par.',
  },
  {
    id: 'express-station',
    image: heroTrain3,
    alt: 'Real Indian Railways red WDM-3A express locomotive waiting beside a sunlit station platform',
    position: 'object-[76%_50%]',
    pill: 'Pre-Launch • Coming Soon',
    headline: 'Har Safar Mein, Thodi Aur Aasani.',
    hindi: 'हर सफर में, थोड़ी और आसानी।',
    description:
      'Passenger-first railway services under development. Pre-launch updates available on enquiry.',
  },
];

const SLIDE_INTERVAL_MS = 6000;

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const slide = HERO_SLIDES[activeIndex];

  return (
    <>
      <section
        id="home"
        aria-roledescription="carousel"
        aria-label="Featured Indian railway journeys"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative flex min-h-[calc(100svh-112px)] items-center overflow-hidden bg-[#0B3D15]"
      >
        {/* Crossfading Real Train Backgrounds */}
        <AnimatePresence mode="sync">
          <motion.img
            key={slide.id}
            src={slide.image}
            alt={slide.alt}
            width={1600}
            height={1067}
            fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.05 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.2 : 0.9, ease: PREMIUM_EASE }}
            className={`absolute inset-0 h-full w-full object-cover ${slide.position}`}
          />
        </AnimatePresence>

        {/* Preload remaining slides silently for instant transitions */}
        <div className="hidden" aria-hidden="true">
          {HERO_SLIDES.map((item) => (
            <img key={item.id} src={item.image} alt="" />
          ))}
        </div>

        {/* Deep Forest-Green Gradient Overlay for Crisp Readability */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B3D15]/92 via-[#0B3D15]/64 to-[#0B3D15]/14"
          aria-hidden="true"
        />

        {/* Subtle Prev / Next Controls on Desktop & Tablet */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous train slide"
          className="hidden cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#0B3D15]/45 p-2.5 text-white backdrop-blur-sm transition-colors duration-150 hover:bg-[#0B3D15]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:absolute sm:top-1/2 sm:left-4 sm:z-20 sm:flex sm:-translate-y-1/2 lg:left-6"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next train slide"
          className="hidden cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#0B3D15]/45 p-2.5 text-white backdrop-blur-sm transition-colors duration-150 hover:bg-[#0B3D15]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:absolute sm:top-1/2 sm:right-4 sm:z-20 sm:flex sm:-translate-y-1/2 lg:right-6"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Hero Copy & CTAs */}
        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-12 items-center gap-8 px-6 py-16 sm:px-14 lg:px-16 lg:py-20">
          <div className="col-span-12 flex flex-col items-start gap-6 lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: prefersReducedMotion ? 0.15 : 0.45, ease: PREMIUM_EASE }}
                className="flex flex-col items-start gap-5"
              >
                {/* Station Signboard Style Pill (no PF code) */}
                <div className="inline-flex items-center gap-2 rounded-full border border-[#DEDAD0] bg-white px-3.5 py-1.5 shadow-sm">
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#C81E1E]" aria-hidden="true" />
                  <span className="text-[12px] font-semibold uppercase tracking-[0.6px] text-[#1A1C19]">
                    {slide.pill}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <h1 className="font-display text-[36px] leading-[42px] font-bold tracking-[-0.4px] text-white text-balance sm:text-[46px] sm:leading-[52px] lg:text-[52px] lg:leading-[60px]">
                    {slide.headline}
                  </h1>
                  <p className="font-hindi text-[22px] leading-[30px] font-semibold text-[#8ED88C] sm:text-[28px] sm:leading-[38px]">
                    {slide.hindi}
                  </p>
                </div>

                <p className="max-w-prose text-[18px] leading-[28px] text-[#F3F7F2] text-pretty">
                  {slide.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => scrollTo('services')}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#0E5A1E] px-6 py-3.5 text-[14px] font-semibold tracking-[0.2px] text-white shadow-sm transition-colors duration-150 hover:bg-[#0A4215] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <TrainFront className="h-[18px] w-[18px]" aria-hidden="true" />
                <span>Explore Our Services</span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[8px] border border-[#DEDAD0] bg-white px-6 py-3.5 text-[14px] font-semibold tracking-[0.2px] text-[#1A1C19] shadow-sm transition-colors duration-150 hover:bg-[#F7F5F0]"
              >
                <span>Send Pre-Launch Enquiry</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Slide Progress Dots & Mobile Arrows */}
        <div className="absolute right-0 bottom-5 left-0 z-20 flex items-center justify-center gap-3 px-6">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous train slide"
            className="flex cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#0B3D15]/55 p-1.5 text-white sm:hidden"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div
            className="flex items-center gap-2 rounded-full border border-white/20 bg-[#0B3D15]/55 px-3 py-2 backdrop-blur-sm"
            role="tablist"
            aria-label="Choose hero train slide"
          >
            {HERO_SLIDES.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show slide ${idx + 1}: ${item.headline}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-7 bg-[#8ED88C]'
                      : 'w-2 bg-white/50 hover:bg-white/80'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next train slide"
            className="flex cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#0B3D15]/55 p-1.5 text-white sm:hidden"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Signature Two-Tone Station Board Divider Accent */}
      <div className="flex h-1.5 w-full" aria-hidden="true">
        <div className="w-2/3 bg-[#0E5A1E]" />
        <div className="w-1/3 bg-[#C81E1E]" />
      </div>
    </>
  );
}
