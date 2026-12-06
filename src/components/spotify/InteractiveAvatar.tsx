import React, { useEffect, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import heroAvatar from '../../assets/hero-avatar.png';

interface InteractiveAvatarProps {
  scrollContainerRef?: React.RefObject<HTMLDivElement>;
}

export const InteractiveAvatar: React.FC<InteractiveAvatarProps> = ({ scrollContainerRef }) => {
  const shouldReduceMotion = useReducedMotion();
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [isActive, setIsActive] = useState(false);

  // Normalized cursor coordinates (-0.5 to 0.5)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const tiltScale = isTouchDevice ? 0.35 : 1;

  // 3D Stage Tilt (follows cursor smoothly)
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-16 * tiltScale, 16 * tiltScale]),
    { stiffness: 160, damping: 22 }
  );
  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [12 * tiltScale, -12 * tiltScale]),
    { stiffness: 160, damping: 22 }
  );

  // Dynamic studio specular sheen following cursor
  const sheenX = useSpring(useTransform(mouseX, [-0.5, 0.5], [15, 85]), {
    stiffness: 150,
    damping: 24,
  });
  const sheenY = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, 80]), {
    stiffness: 150,
    damping: 24,
  });
  const sheenBackground = useMotionTemplate`radial-gradient(circle at ${sheenX}% ${sheenY}%, rgba(255,255,255,0.16) 0%, rgba(29,185,84,0.12) 34%, transparent 68%)`;

  // Scroll-linked 3D depth
  const { scrollYProgress } = useScroll({
    container: scrollContainerRef,
  });
  const scrollDepthY = useTransform(scrollYProgress, [0, 0.35], [0, 20]);
  const scrollScale = useTransform(scrollYProgress, [0, 0.35], [1, 0.93]);

  useEffect(() => {
    setIsTouchDevice(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const handleMouseMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      mouseX.set(Math.max(-0.5, Math.min(0.5, nx)));
      mouseY.set(Math.max(-0.5, Math.min(0.5, ny)));
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY, shouldReduceMotion]);

  return (
    <div
      onMouseEnter={() => setIsActive(true)}
      onMouseLeave={() => setIsActive(false)}
      onClick={() => setIsActive((prev) => !prev)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') setIsActive((prev) => !prev);
      }}
      aria-label="Interactive 3D portrait of Vidushi Sharma"
      className="relative flex cursor-pointer select-none items-center justify-center focus:outline-none [perspective:1100px]"
    >
      {/* Organic Cut-Out ClipPath (removes rectangular frame & corner watermark) */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="vidushi-3d-cutout" clipPathUnits="objectBoundingBox">
            <path d="M 0.50 0.06 C 0.62 0.06, 0.70 0.14, 0.72 0.27 C 0.75 0.37, 0.77 0.48, 0.76 0.57 C 0.87 0.61, 0.94 0.68, 0.96 0.82 L 0.98 1.00 L 0.02 1.00 L 0.04 0.82 C 0.06 0.68, 0.13 0.61, 0.25 0.57 C 0.23 0.48, 0.25 0.37, 0.28 0.27 C 0.30 0.14, 0.38 0.06, 0.50 0.06 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Main 3D Interactive Stage */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                y: scrollDepthY,
                scale: scrollScale,
                transformStyle: 'preserve-3d',
              }
        }
        whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        className="relative w-52 transform-gpu will-change-transform sm:w-64"
      >
        {/* DEPTH LAYER -1 (Z = -35px): Pulsing Halo & 3D Orbital Ring */}
        <div
          aria-hidden="true"
          style={{ transform: 'translateZ(-35px)' }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <motion.div
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    scale: isActive ? [1.05, 1.15, 1.05] : [1, 1.07, 1],
                    opacity: isActive ? 0.55 : [0.28, 0.45, 0.28],
                  }
            }
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            className="h-52 w-52 rounded-full bg-[#1DB954]/30 blur-[70px] sm:h-64 sm:w-64"
          />

          {/* Tilted 3D Orbit Ring */}
          <motion.div
            animate={shouldReduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            style={{ transform: 'rotateX(70deg)' }}
            className={`absolute h-64 w-64 rounded-full border transition-colors duration-300 sm:h-72 sm:w-72 ${
              isActive ? 'border-[#1DB954]/55' : 'border-white/10'
            }`}
          />
        </div>

        {/* DEPTH LAYER 0 (Z = 0px): Single Organic Cut-Out Portrait (Breathing + Floating) */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: [0, -5, 0],
                  scaleY: [1, 1.01, 1],
                }
          }
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            clipPath: 'url(#vidushi-3d-cutout)',
            transform: 'translateZ(0px)',
          }}
          className="relative aspect-[4/5] w-full overflow-hidden drop-shadow-[0_26px_45px_rgba(0,0,0,0.85)]"
        >
          <img
            src={heroAvatar}
            alt="Vidushi Sharma"
            onError={(e) => {
              e.currentTarget.src =
                'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800';
            }}
            className="h-full w-full object-cover object-top"
          />

          {/* Dynamic Cursor-Tracking Studio Sheen */}
          {!shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              style={{ background: sheenBackground }}
              className="pointer-events-none absolute inset-0 mix-blend-screen"
            />
          )}

          {/* Smooth bottom fade into #121212 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#121212] via-[#121212]/60 to-transparent"
          />
        </motion.div>
      </motion.div>
    </div>
  );
};
