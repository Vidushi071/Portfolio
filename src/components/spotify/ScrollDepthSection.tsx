import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

interface ScrollDepthSectionProps {
  children: React.ReactNode;
  scrollContainerRef: React.RefObject<HTMLDivElement>;
  className?: string;
}

export const ScrollDepthSection: React.FC<ScrollDepthSectionProps> = ({
  children,
  scrollContainerRef,
  className = '',
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    container: scrollContainerRef,
    offset: ['start 95%', 'end 8%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.4,
  });

  const rotateX = useTransform(smoothProgress, [0, 0.22, 0.78, 1], [6, 0, 0, -3]);
  const scale = useTransform(smoothProgress, [0, 0.22, 0.78, 1], [0.94, 1, 1, 0.97]);
  const opacity = useTransform(smoothProgress, [0, 0.18, 0.85, 1], [0.35, 1, 1, 0.8]);
  const y = useTransform(smoothProgress, [0, 0.22, 0.78, 1], [28, 0, 0, -14]);

  if (shouldReduceMotion) {
    return (
      <div ref={sectionRef} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div ref={sectionRef} className={`[perspective:1200px] ${className}`}>
      <motion.div
        style={{
          rotateX,
          scale,
          opacity,
          y,
          transformStyle: 'preserve-3d',
        }}
        className="transform-gpu will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};
