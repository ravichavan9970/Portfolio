import { useRef, type ReactNode, type RefObject } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
  type HTMLMotionProps,
} from 'framer-motion';
import {
  VIEWPORT_ONCE,
  createRevealVariants,
  type RevealDirection,
} from './motionConfig';

interface RevealProps extends Omit<HTMLMotionProps<'div'>, 'initial' | 'whileInView' | 'animate' | 'variants'> {
  children: ReactNode;
  direction?: RevealDirection;
  distance?: number;
  duration?: number;
  delay?: number;
  /** Use immediate mount animation (recommended for above-the-fold hero content). */
  immediate?: boolean;
  /** Replay animation whenever the element re-enters the viewport when false. */
  once?: boolean;
  /** Intersection amount required before triggering. */
  amount?: 'some' | 'all' | number;
  className?: string;
}

/**
 * Directional reveal wrapper that glides content in from left, right, top, bottom, or scale.
 * Uses GPU-composited transform + opacity with a unified smooth curve.
 */
export function Reveal({
  children,
  direction = 'up',
  distance = 48,
  duration = 0.72,
  delay = 0,
  immediate = false,
  once = VIEWPORT_ONCE.once,
  amount = VIEWPORT_ONCE.amount,
  className = '',
  ...rest
}: RevealProps) {
  const variants = createRevealVariants(direction, distance, duration, delay);

  if (immediate) {
    return (
      <motion.div
        className={className}
        variants={variants}
        initial="hidden"
        animate="visible"
        {...rest}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps extends Omit<HTMLMotionProps<'div'>, 'initial' | 'whileInView' | 'animate' | 'variants'> {
  children: ReactNode;
  stagger?: number;
  delayChildren?: number;
  immediate?: boolean;
  once?: boolean;
  amount?: 'some' | 'all' | number;
  className?: string;
}

/**
 * Coordinates child `StaggerItem` animations step-by-step in order.
 */
export function StaggerGroup({
  children,
  stagger = 0.1,
  delayChildren = 0.04,
  immediate = false,
  once = VIEWPORT_ONCE.once,
  amount = VIEWPORT_ONCE.amount,
  className = '',
  ...rest
}: StaggerGroupProps) {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };

  if (immediate) {
    return (
      <motion.div
        className={className}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        {...rest}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps extends Omit<HTMLMotionProps<'div'>, 'variants'> {
  children: ReactNode;
  direction?: RevealDirection;
  distance?: number;
  duration?: number;
  className?: string;
}

/**
 * Child item inside a `StaggerGroup`. Each item can enter from a different side.
 */
export function StaggerItem({
  children,
  direction = 'up',
  distance = 44,
  duration = 0.68,
  className = '',
  ...rest
}: StaggerItemProps) {
  const variants = createRevealVariants(direction, distance, duration, 0);

  return (
    <motion.div className={className} variants={variants} {...rest}>
      {children}
    </motion.div>
  );
}

/**
 * Subtle top hairline indicator tracking overall page scroll progress.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2.5px] z-[10001] origin-left pointer-events-none bg-gradient-to-r from-cyan-400 via-primary to-secondary shadow-[0_0_12px_rgba(6,182,212,0.5)]"
      style={{ scaleX }}
    />
  );
}

interface TimelineProgressLineProps {
  className?: string;
  containerRef: RefObject<HTMLElement | null>;
}

/**
 * Vertical timeline rail that draws smoothly downward as the user scrolls past it.
 */
export function TimelineProgressLine({ className = '', containerRef }: TimelineProgressLineProps) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 78%', 'end 68%'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div aria-hidden="true" className={`pointer-events-none ${className}`}>
      <div className="w-full h-full bg-neutral-300/60 dark:bg-white/10 rounded-full" />
      <motion.div
        className="absolute inset-0 w-full h-full origin-top rounded-full bg-gradient-to-b from-cyan-400 via-primary to-secondary shadow-[0_0_12px_rgba(139,92,246,0.45)]"
        style={{ scaleY }}
      />
    </div>
  );
}

interface ScrollParallaxProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

/**
 * Gentle GPU-composited scroll parallax drift for focal cards or visual mockups.
 */
export function ScrollParallax({ children, offset = 24, className = '' }: ScrollParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const rawY = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const y = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.4 });

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

interface AnimatedDividerProps {
  className?: string;
  once?: boolean;
  delay?: number;
}

/**
 * Hairline horizontal divider that draws smoothly outward from center.
 */
export function AnimatedDivider({ className = '', once = true, delay = 0 }: AnimatedDividerProps) {
  return (
    <motion.div
      aria-hidden="true"
      className={`h-px w-full origin-center bg-gradient-to-r from-transparent via-neutral-300 dark:via-white/15 to-transparent ${className}`}
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once, amount: 'some' }}
      transition={{ duration: 0.78, delay, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
