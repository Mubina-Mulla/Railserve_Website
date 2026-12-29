import { Reveal } from './Reveal';

/**
 * Station-nameboard-inspired bilingual section heading.
 * Combines selective Hindi Devanagari labels with modern Plus Jakarta Sans headings.
 */
export default function SectionHeading({
  eyebrow,
  hindiLabel,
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
      className={`${isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-xl'} ${className}`}
    >
      {(eyebrow || hindiLabel) && (
        <span
          className={`inline-flex flex-wrap items-center gap-2 rounded-[10px] px-3.5 py-1.5 text-[0.72rem] font-semibold tracking-[0.12em] ${
            isDark
              ? 'station-plaque-dark bg-[#0B2C22]/85 text-[#F5EBD5]'
              : 'station-plaque bg-[#F5EBD5]/75 text-[#103D30]'
          }`}
        >
          <span
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D5A84B]"
            aria-hidden="true"
          />
          {hindiLabel && (
            <span className="font-hindi text-[0.78rem] font-semibold tracking-[0.02em]">
              {hindiLabel}
            </span>
          )}
          {hindiLabel && eyebrow && (
            <span
              className={`h-3 w-[1px] ${
                isDark ? 'bg-[#D5A84B]/45' : 'bg-[#145A43]/30'
              }`}
              aria-hidden="true"
            />
          )}
          {eyebrow && (
            <span className="uppercase">{eyebrow}</span>
          )}
        </span>
      )}

      <h2
        className={`mt-4 font-display text-[2rem] leading-[1.15] font-semibold tracking-[-0.028em] sm:text-[2.45rem] lg:text-[2.7rem] ${
          isDark ? 'text-[#F5EBD5]' : 'text-[#103D30]'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-[1rem] leading-[1.7] sm:text-[1.06rem] ${
            isDark ? 'text-[#F5EBD5]/82' : 'text-[#586960]'
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
