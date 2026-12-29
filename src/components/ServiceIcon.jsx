import {
  Luggage,
  UtensilsCrossed,
  ShoppingBag,
  Accessibility,
  HeartPulse,
  Package,
  TrainFront,
} from 'lucide-react';

const ICON_MAP = {
  Luggage,
  UtensilsCrossed,
  ShoppingBag,
  Accessibility,
  HeartPulse,
  Package,
  TrainFront,
};

export default function ServiceIcon({ name, className = 'h-6 w-6', strokeWidth = 1.8 }) {
  const IconComponent = ICON_MAP[name] || TrainFront;
  return <IconComponent className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
