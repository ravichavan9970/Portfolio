import type { Variants } from 'framer-motion';

export type RevealDirection = 'left' | 'right' | 'up' | 'down' | 'scale' | 'none';

/** Shared silky deceleration curve used across the entire portfolio. */
export const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

/** Shared spring profile for tactile hover/press and layout transitions. */
export const SPRING_SMOOTH = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 26,
  mass: 0.9,
};

/** Guaranteed-to-trigger viewport config even on tall mobile sections. */
export const VIEWPORT_ONCE = {
  once: true,
  amount: 'some' as const,
};

/** Returns alternating left/right direction by index. */
export function alternatingSide(index: number): 'left' | 'right' {
  return index % 2 === 0 ? 'left' : 'right';
}

/** Returns a 4-way directional sequence for multi-column card grids. */
export function fourWaySide(index: number): RevealDirection {
  const cycle: RevealDirection[] = ['left', 'down', 'up', 'right'];
  return cycle[index % cycle.length];
}

/** Returns a 3-way directional sequence for 3-column grids. */
export function threeWaySide(index: number): RevealDirection {
  const cycle: RevealDirection[] = ['left', 'up', 'right'];
  return cycle[index % cycle.length];
}

function getHiddenState(direction: RevealDirection, distance: number) {
  switch (direction) {
    case 'left':
      return { opacity: 0, x: -distance, y: 0, scale: 0.985 };
    case 'right':
      return { opacity: 0, x: distance, y: 0, scale: 0.985 };
    case 'up':
      return { opacity: 0, x: 0, y: distance * 0.8, scale: 0.985 };
    case 'down':
      return { opacity: 0, x: 0, y: -distance * 0.72, scale: 0.985 };
    case 'scale':
      return { opacity: 0, x: 0, y: 18, scale: 0.93 };
    case 'none':
      return { opacity: 0, x: 0, y: 0, scale: 1 };
  }
}

export function createRevealVariants(
  direction: RevealDirection = 'up',
  distance = 48,
  duration = 0.72,
  delay = 0
): Variants {
  return {
    hidden: getHiddenState(direction, distance),
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: {
        duration,
        delay,
        ease: EASE_SMOOTH,
      },
    },
  };
}
