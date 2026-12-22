import { motion } from 'framer-motion';

export const PREMIUM_EASE = [0.22, 1, 0.36, 1];

/**
 * Reusable scroll-triggered reveal wrapper.
 * Subtle fade-in + gentle upward slide, triggered once on viewport entry.
 */
export function Reveal({
  children,
  delay = 0,
  y = 22,
  duration = 0.68,
  className = '',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration, delay, ease: PREMIUM_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Stagger container for card grids and step lists.
 */
export function StaggerGroup({ children, className = '', stagger = 0.11 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.66, ease: PREMIUM_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
