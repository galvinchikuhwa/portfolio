import type { Variants } from "framer-motion";

export const spring = {
  type: "spring" as const,
  stiffness: 140,
  damping: 18,
  mass: 0.8,
};

export const softSpring = {
  type: "spring" as const,
  stiffness: 90,
  damping: 20,
  mass: 0.9,
};

export const riseIn: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: spring,
  },
};

export const stagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};
