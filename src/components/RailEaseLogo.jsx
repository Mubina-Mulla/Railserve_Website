/**
 * RailEase Official Brand Logo.
 * Uses the exact company circular logo asset located at /public/logo.png.
 */
export default function RailEaseLogo({
  variant = 'dark',
  showTagline = false,
  className = '',
  size = 50,
}) {
  const isLight = variant === 'light';

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <img
        src="/logo.png"
        alt="RailEase logo"
        width={size}
        height={size}
        decoding="async"
        className={`shrink-0 rounded-full object-contain ${
          isLight
            ? 'bg-white p-[1.5px] shadow-[0_8px_22px_-8px_rgba(0,0,0,0.5)] ring-2 ring-[#D5A84B]/55'
            : 'bg-white shadow-[0_3px_12px_-5px_rgba(16,61,48,0.22)] ring-1 ring-[#D5A84B]/45'
        }`}
        style={{ width: size, height: size }}
      />

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.28rem] font-extrabold tracking-[-0.03em] ${
            isLight ? 'text-[#F5EBD5]' : 'text-[#103D30]'
          }`}
        >
          Rail<span className={isLight ? 'text-[#D5A84B]' : 'text-[#145A43]'}>Ease</span>
        </span>
        {showTagline ? (
          <span
            className={`mt-1 text-[0.68rem] font-medium tracking-[0.02em] ${
              isLight ? 'text-[#F5EBD5]/78' : 'text-[#586960]'
            }`}
          >
            One Platform. Multiple Railway Services.
          </span>
        ) : (
          <span
            className={`font-hindi mt-0.5 text-[0.64rem] font-medium tracking-[0.02em] ${
              isLight ? 'text-[#D5A84B]/90' : 'text-[#586960]'
            }`}
          >
            रेलईज़ • रेलवे सेवाएँ
          </span>
        )}
      </span>
    </span>
  );
}
