import { motion } from 'framer-motion';
import { TrainFront } from 'lucide-react';
import { PREMIUM_EASE } from '../components/Reveal';
import { COMPANY_INFO } from '../data/services';
import heroTrain from '../assets/hero-train.webp';

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <section
        id="home"
        className="relative flex min-h-[calc(100svh-112px)] items-center overflow-hidden bg-[#0B3D15]"
      >
        <motion.img
          initial={{ scale: 1.03, opacity: 0.78 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: PREMIUM_EASE }}
          src={heroTrain}
          alt="Indian passenger train stopped at an Indian railway station platform in morning sunlight"
          width={1440}
          height={810}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[68%_center]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B3D15]/95 via-[#0B3D15]/80 to-[#0B3D15]/35"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-12 items-center gap-8 px-6 py-14 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: PREMIUM_EASE }}
            className="col-span-12 flex flex-col items-start gap-6 lg:col-span-8"
          >
            {/* Station Signboard Style Pill (no PF code) */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DEDAD0] bg-white px-3.5 py-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#C81E1E]" aria-hidden="true" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.6px] text-[#1A1C19]">
                Passenger Services • Coming Soon
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <h1 className="font-display text-[36px] leading-[42px] font-bold tracking-[-0.4px] text-white text-balance sm:text-[46px] sm:leading-[52px] lg:text-[52px] lg:leading-[60px]">
                Aapka Safar, Ab Aur Aasaan.
              </h1>
              <p className="font-hindi text-[22px] leading-[30px] font-semibold text-[#8ED88C] sm:text-[28px] sm:leading-[38px]">
                {COMPANY_INFO.hindiTagline}
              </p>
            </div>

            <p className="max-w-prose text-[18px] leading-[28px] text-[#F3F7F2] text-pretty">
              Railway journeys ke liye helpful services — sab ek jagah. Coming
              Soon on RailEase.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => scrollTo('services')}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#0E5A1E] px-6 py-3.5 text-[14px] font-semibold tracking-[0.2px] text-white transition-colors duration-150 hover:bg-[#0A4215] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <TrainFront className="h-[18px] w-[18px]" aria-hidden="true" />
                <span>Explore Our Services</span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[8px] border border-[#DEDAD0] bg-white px-6 py-3.5 text-[14px] font-semibold tracking-[0.2px] text-[#1A1C19] transition-colors duration-150 hover:bg-[#F7F5F0]"
              >
                <span>Send Pre-Launch Enquiry</span>
              </button>
            </div>
          </motion.div>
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
