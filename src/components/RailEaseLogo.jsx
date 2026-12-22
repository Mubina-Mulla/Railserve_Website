/**
 * RailEase Official Brand Logo.
 * Uses the exact company circular logo asset located at /public/logo.png.
 */
export default function RailEaseLogo({
  variant = 'dark',
  showTagline = false,
  className = '',
  size = 52,
}) {
  const isLight = variant === 'light';

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <img
        src="/logo.png"
        alt="RailEase — One Platform. Multiple Railway Services."
        width={size}
        height={size}
        decoding="async"
        className={`shrink-0 rounded-full object-contain ${
          isLight
            ? 'bg-white p-[1.5px] shadow-[0_6px_20px_-6px_rgba(0,0,0,0.45)] ring-2 ring-white/25'
            : 'bg-white shadow-[0_2px_10px_-4px_rgba(16,61,48,0.22)] ring-1 ring-[#DCEBE1]'
        }`}
        style={{ width: size, height: size }}
      />

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.28rem] font-extrabold tracking-[-0.03em] ${
            isLight ? 'text-white' : 'text-[#103D30]'
          }`}
        >
          Rail<span className={isLight ? 'text-[#DCEBE1]' : 'text-[#145A43]'}>Ease</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[0.68rem] font-medium tracking-[0.02em] ${
              isLight ? 'text-[#DCEBE1]/82' : 'text-[#66756C]'
            }`}
          >
            One Platform. Multiple Railway Services.
          </span>
        )}
      </span>
    </span>
  );
}
