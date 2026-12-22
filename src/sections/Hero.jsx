import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Compass, Layers, ShieldCheck } from 'lucide-react';
import Button from '../components/Button';
import { PREMIUM_EASE } from '../components/Reveal';
import heroTrain from '../assets/hero-train.webp';

export default function Hero() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 34]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="hero-surface relative overflow-hidden border-b border-[#E3EDE6]"
    >
      {/* Subtle railway-route decorative background network */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.42]"
        viewBox="0 0 1440 760"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          d="M-40 610C260 540 520 670 840 490C1120 330 1280 280 1500 220"
          stroke="#CFE2D5"
          strokeWidth="1.5"
        />
        <path
          d="M-20 650C310 585 570 700 900 535C1160 405 1310 340 1500 295"
          stroke="#DCEBE1"
          strokeWidth="1.2"
          strokeDasharray="6 8"
        />
        <circle cx="840" cy="490" r="4" fill="#145A43" fillOpacity="0.22" />
        <circle cx="310" cy="598" r="3.5" fill="#145A43" fillOpacity="0.16" />
        <circle cx="1180" cy="315" r="4" fill="#145A43" fillOpacity="0.2" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-24 lg:px-10 lg:pt-24 lg:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: PREMIUM_EASE }}
            >
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[#CFE2D5] bg-white/85 px-4 py-1.5 text-[0.74rem] font-semibold uppercase tracking-[0.15em] text-[#145A43] shadow-[0_2px_10px_-6px_rgba(16,61,48,0.16)]">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-[#145A43]" />
                </span>
                Railway Services, Simplified
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.08, ease: PREMIUM_EASE }}
              className="mt-6 font-display text-[2.45rem] leading-[1.07] font-extrabold tracking-[-0.035em] text-[#103D30] sm:text-[3.35rem] lg:text-[3.75rem]"
            >
              One Platform.{' '}
              <span className="text-[#145A43]">Multiple Railway Services.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: PREMIUM_EASE }}
              className="mt-6 max-w-xl text-[1.04rem] leading-[1.72] text-[#4E5F55] sm:text-[1.1rem]"
            >
              Discover a smarter way to access railway-related services. RailEase
              brings multiple passenger convenience and railway support services
              together through one connected platform.
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.24, ease: PREMIUM_EASE }}
              className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <Button size="lg" onClick={() => scrollTo('services')}>
                Explore Our Services
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 ease-premium group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => scrollTo('contact')}
              >
                Contact Us
              </Button>
            </motion.div>

            {/* Calm, honest platform summary strip (no fake stats or booking claims) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.34, ease: PREMIUM_EASE }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#DCEBE1] pt-6 text-[0.84rem] font-medium text-[#526359]"
            >
              <span className="inline-flex items-center gap-2">
                <Layers className="h-4 w-4 text-[#145A43]" aria-hidden="true" />
                5 planned services
              </span>
              <span className="inline-flex items-center gap-2">
                <Compass className="h-4 w-4 text-[#145A43]" aria-hidden="true" />
                Connected digital experience
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#145A43]" aria-hidden="true" />
                Transparent launch statuses
              </span>
            </motion.div>
          </div>

          {/* Right Column: Hero Railway Visual */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.965, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.14, ease: PREMIUM_EASE }}
              className="relative mx-auto max-w-xl lg:max-w-none"
            >
              {/* Soft decorative offset frame */}
              <div
                className="pointer-events-none absolute -right-3 -bottom-3 hidden h-full w-full rounded-[24px] border border-[#CFE2D5] bg-[#DCEBE1]/45 sm:block"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-[22px] border border-[#CFE2D5] bg-[#103D30] shadow-[var(--shadow-elevated)]">
                <motion.div style={{ y: imageY }} className="relative will-change-transform">
                  <img
                    src={heroTrain}
                    alt="Sleek white and forest-green modern passenger train arriving at a sunlit architectural railway station"
                    width={1200}
                    height={900}
                    fetchPriority="high"
                    className="aspect-[4/3] w-full scale-[1.06] object-cover object-center"
                  />
                  {/* Subtle forest-green atmospheric overlay */}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#103D30]/45 via-[#145A43]/14 to-transparent"
                    aria-hidden="true"
                  />
                </motion.div>

                {/* Minimal informational overlay card */}
                <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-white/25 bg-[#103D30]/82 px-4 py-3.5 text-white backdrop-blur-md sm:px-5">
                    <div className="min-w-0">
                      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#DCEBE1]">
                        Platform Preview
                      </p>
                      <p className="mt-0.5 truncate font-display text-[0.95rem] font-semibold tracking-[-0.01em] text-white">
                        Passenger convenience &amp; railway support
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-white/12 px-3 py-1 text-[0.72rem] font-semibold text-[#DCEBE1]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#DCEBE1]" aria-hidden="true" />
                      Pre-launch Info
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
