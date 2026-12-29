/**
 * Subtle Indian railway route-line separator with tiny brass station nodes.
 */
export default function RouteDivider({ tone = 'light', className = '' }) {
  const isDark = tone === 'dark';

  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span
        className={`h-[1px] w-16 sm:w-24 ${
          isDark
            ? 'bg-gradient-to-r from-transparent to-[#D5A84B]/60'
            : 'bg-gradient-to-r from-transparent to-[#D5A84B]/70'
        }`}
      />
      <span className="flex items-center gap-2">
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            isDark ? 'bg-[#D5A84B]/75' : 'bg-[#145A43]/65'
          }`}
        />
        <span
          className={`h-2.5 w-2.5 rounded-full border-2 ${
            isDark
              ? 'border-[#D5A84B] bg-[#103D30]'
              : 'border-[#D5A84B] bg-[#F5EBD5]'
          }`}
        />
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            isDark ? 'bg-[#D5A84B]/75' : 'bg-[#145A43]/65'
          }`}
        />
      </span>
      <span
        className={`h-[1px] w-16 sm:w-24 ${
          isDark
            ? 'bg-gradient-to-l from-transparent to-[#D5A84B]/60'
            : 'bg-gradient-to-l from-transparent to-[#D5A84B]/70'
        }`}
      />
    </div>
  );
}
