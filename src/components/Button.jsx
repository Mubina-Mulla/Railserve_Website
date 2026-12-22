import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-[#145A43] text-white border border-[#145A43] hover:bg-[#103D30] hover:border-[#103D30] shadow-[0_6px_18px_-6px_rgba(20,90,67,0.45)] hover:shadow-[0_10px_24px_-8px_rgba(16,61,48,0.52)]',
  secondary:
    'bg-white text-[#145A43] border border-[#CFE2D5] hover:bg-[#F1F6F2] hover:border-[#145A43]/40 shadow-[0_2px_8px_-4px_rgba(16,61,48,0.1)]',
  ghostLight:
    'bg-white/10 text-white border border-white/25 hover:bg-white/20 hover:border-white/40',
  soft:
    'bg-[#DCEBE1] text-[#103D30] border border-[#CFE2D5] hover:bg-[#CFE2D5]',
};

const SIZES = {
  sm: 'px-4 py-2 text-sm rounded-[10px]',
  md: 'px-6 py-3 text-[0.94rem] rounded-[12px]',
  lg: 'px-7 py-3.5 text-[0.98rem] rounded-[14px]',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  to,
  type = 'button',
  className = '',
  onClick,
  disabled = false,
  ...rest
}) {
  const baseClasses = `group inline-flex items-center justify-center gap-2 font-semibold tracking-[-0.01em] transition-all duration-300 ease-premium cursor-pointer active:scale-[0.985] disabled:opacity-60 disabled:pointer-events-none ${VARIANTS[variant] ?? VARIANTS.primary} ${SIZES[size] ?? SIZES.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={baseClasses} onClick={onClick} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={baseClasses} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={baseClasses}
      {...rest}
    >
      {children}
    </button>
  );
}
