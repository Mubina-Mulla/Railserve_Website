import { Reveal } from './Reveal';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  theme = 'light',
  className = '',
}) {
  const isCentered = align === 'center';
  const isDark = theme === 'dark';

  return (
    <Reveal
      className={`${isCentered ? 'mx-auto text-center max-w-2xl' : 'max-w-xl'} ${className}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] ${
            isDark
              ? 'border-white/20 bg-white/10 text-[#DCEBE1]'
              : 'border-[#CFE2D5] bg-[#F1F6F2] text-[#145A43]'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isDark ? 'bg-[#DCEBE1]' : 'bg-[#145A43]'
            }`}
            aria-hidden="true"
          />
          {eyebrow}
        </span>
      )}

      <h2
        className={`mt-4 font-display text-[2rem] leading-[1.14] font-bold tracking-[-0.03em] sm:text-[2.45rem] lg:text-[2.7rem] ${
          isDark ? 'text-white' : 'text-[#103D30]'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-[1rem] leading-[1.68] sm:text-[1.06rem] ${
            isDark ? 'text-[#DCEBE1]/85' : 'text-[#66756C]'
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
