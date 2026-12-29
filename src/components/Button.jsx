import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-[#0E5A1E] text-white border border-[#0E5A1E] hover:bg-[#0A4215] hover:border-[#0A4215]',
  secondary:
    'bg-white text-[#1A1C19] border border-[#DEDAD0] hover:bg-[#F7F5F0]',
  danger:
    'bg-[#C81E1E] text-white border border-[#C81E1E] hover:bg-[#991B1B]',
};

const SIZES = {
  sm: 'px-4 py-2 text-[13px] rounded-[8px]',
  md: 'px-5 py-2.5 text-[14px] rounded-[8px]',
  lg: 'px-6 py-3.5 text-[14px] rounded-[8px]',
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
  const baseClasses = `group inline-flex items-center justify-center gap-2 font-semibold tracking-[0.2px] transition-colors duration-150 cursor-pointer disabled:opacity-60 disabled:pointer-events-none ${VARIANTS[variant] ?? VARIANTS.primary} ${SIZES[size] ?? SIZES.md} ${className}`;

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
