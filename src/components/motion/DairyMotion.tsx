"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

/**
 * Shared luxury-dairy motion language constants.
 * Calibrated for smooth, natural, unhurried transitions.
 */
export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;
export const SOFT_EASE = [0.25, 0.1, 0.25, 1] as const;

export const TIMING = {
  micro: 0.28,
  text: 0.85,
  image: 1.05,
  cinematic: 1.35,
} as const;

export const SCROLL_DELAY = {
  desktop: 0.18,
  desktopMedia: 0.22,
  mobile: 0.08,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.1,
  margin: "0px 0px -48px 0px",
} as const;

/**
 * Returns true on mobile viewports (<768px) or when user prefers reduced motion.
 * Initialized conservatively on mount to avoid SSR hydration mismatches.
 */
export function useIsMobileOrReducedMotion(): boolean {
  const prefersReduced = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return Boolean(prefersReduced || isMobile);
}

/**
 * Global Motion provider using LazyMotion (domAnimation) and user reduced-motion preference.
 */
export const MotionProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
};

interface FadeUpProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
  duration?: number;
}

/**
 * Smooth editorial fade and upward reveal triggered once when entering viewport.
 */
export const FadeUp: React.FC<FadeUpProps> = ({
  children,
  className,
  delay = 0,
  distance = 24,
  duration = TIMING.text,
}) => {
  const prefersReduced = useReducedMotion();
  const isLight = useIsMobileOrReducedMotion();
  const yOffset = isLight ? Math.min(12, distance) : distance;
  const finalDuration = isLight ? Math.min(0.48, duration) : duration;
  const finalDelay = prefersReduced
    ? 0
    : isLight
      ? SCROLL_DELAY.mobile + Math.min(delay, 0.12)
      : SCROLL_DELAY.desktop + delay;

  return (
    <m.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: finalDuration,
        delay: finalDelay,
        ease: LUXURY_EASE,
      }}
      className={className}
    >
      {children}
    </m.div>
  );
};

interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Refined upward text reveal for editorial headlines and copy blocks.
 */
export const TextReveal: React.FC<TextRevealProps> = ({
  children,
  className,
  delay = 0,
}) => {
  const prefersReduced = useReducedMotion();
  const isLight = useIsMobileOrReducedMotion();
  const finalDelay = prefersReduced
    ? 0
    : isLight
      ? SCROLL_DELAY.mobile + Math.min(delay, 0.1)
      : SCROLL_DELAY.desktop + delay;

  return (
    <m.div
      initial={{ opacity: 0, y: isLight ? 10 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: isLight ? 0.45 : TIMING.text,
        delay: finalDelay,
        ease: LUXURY_EASE,
      }}
      className={className}
    >
      {children}
    </m.div>
  );
};

interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
}

/**
 * Container that staggers child StaggerItem entrances sequentially on scroll.
 */
export const StaggerGroup: React.FC<StaggerGroupProps> = ({
  children,
  className,
  staggerDelay = 0.12,
  delayChildren = 0.2,
}) => {
  const prefersReduced = useReducedMotion();
  const isLight = useIsMobileOrReducedMotion();

  return (
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: prefersReduced
              ? 0
              : isLight
                ? Math.min(staggerDelay, 0.06)
                : staggerDelay,
            delayChildren: prefersReduced
              ? 0
              : isLight
                ? SCROLL_DELAY.mobile
                : delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
};

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
}

/**
 * Child item paired with StaggerGroup.
 */
export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  className,
  y = 22,
}) => {
  const isLight = useIsMobileOrReducedMotion();

  return (
    <m.div
      variants={{
        hidden: { opacity: 0, y: isLight ? Math.min(10, y) : y },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: isLight ? 0.45 : TIMING.text,
            ease: LUXURY_EASE,
          },
        },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
};

/**
 * Staggered mask+scale reveal child for use directly inside StaggerGroup
 * without double-nesting whileInView observers.
 */
export const MaskStaggerItem: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => {
  const isLight = useIsMobileOrReducedMotion();

  return (
    <m.div
      variants={
        isLight
          ? {
              hidden: { opacity: 0, y: 10, scale: 0.98 },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.48, ease: LUXURY_EASE },
              },
            }
          : {
              hidden: {
                opacity: 0.25,
                clipPath: "inset(8% 0% 0% 0%)",
                scale: 1.03,
              },
              visible: {
                opacity: 1,
                clipPath: "inset(0% 0% 0% 0%)",
                scale: 1,
                transition: { duration: TIMING.image, ease: LUXURY_EASE },
              },
            }
      }
      className={className}
    >
      {children}
    </m.div>
  );
};

interface MaskRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Editorial image mask reveal with gentle settle scale.
 * Falls back to lightweight fade+scale on mobile / reduced motion.
 */
export const MaskReveal: React.FC<MaskRevealProps> = ({
  children,
  className,
  delay = 0,
}) => {
  const prefersReduced = useReducedMotion();
  const isLight = useIsMobileOrReducedMotion();
  const finalDelay = prefersReduced
    ? 0
    : isLight
      ? SCROLL_DELAY.mobile + Math.min(delay, 0.1)
      : SCROLL_DELAY.desktopMedia + delay;

  if (isLight) {
    return (
      <m.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.5, delay: finalDelay, ease: LUXURY_EASE }}
        className={className}
      >
        {children}
      </m.div>
    );
  }

  return (
    <m.div
      initial={{ opacity: 0.3, clipPath: "inset(8% 0% 0% 0%)", scale: 1.04 }}
      whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: TIMING.image,
        delay: finalDelay,
        ease: LUXURY_EASE,
      }}
      className={className}
    >
      {children}
    </m.div>
  );
};

interface ParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}

/**
 * Restrained desktop-only scroll parallax wrapper.
 * Disabled automatically on mobile (<768px) and when reduced motion is enabled.
 */
export const ParallaxFrame: React.FC<ParallaxFrameProps> = ({
  children,
  className,
  offset = 16,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isDisabled = useIsMobileOrReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    isDisabled ? [0, 0] : [-offset, offset]
  );

  return (
    <div ref={containerRef} className={className}>
      <m.div style={isDisabled ? undefined : { y }} className="h-full w-full">
        {children}
      </m.div>
    </div>
  );
};

