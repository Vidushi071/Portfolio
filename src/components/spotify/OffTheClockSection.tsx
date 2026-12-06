import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Compass, Cpu, Flame, Music } from 'lucide-react';
import { OFF_THE_CLOCK_CARDS, OffTheClockCard } from '../../data/spotifyData';

const CARD_THEMES = [
  {
    icon: Music,
    // Rhythm & Roots: Rose Gold + Emerald Silk Mesh
    meshA: 'rgba(244, 63, 94, 0.28)',
    meshB: 'rgba(29, 185, 84, 0.22)',
    accentHex: '#FB7185',
    ringGradient: 'from-rose-400/35 via-amber-300/20 to-[#1DB954]/30',
  },
  {
    icon: Flame,
    // Side Quests: Terracotta Amber + Emerald Velocity Mesh
    meshA: 'rgba(245, 158, 11, 0.26)',
    meshB: 'rgba(29, 185, 84, 0.2)',
    accentHex: '#FBBF24',
    ringGradient: 'from-amber-400/35 via-orange-500/20 to-[#1DB954]/30',
  },
  {
    icon: Compass,
    // How I Recharge: Midnight Aurora + Emerald Mesh
    meshA: 'rgba(14, 165, 233, 0.26)',
    meshB: 'rgba(29, 185, 84, 0.25)',
    accentHex: '#38BDF8',
    ringGradient: 'from-sky-400/35 via-teal-400/20 to-[#1DB954]/35',
  },
  {
    icon: Cpu,
    // Left Brain, Right Brain: Violet Prism + Emerald Mesh
    meshA: 'rgba(168, 85, 247, 0.28)',
    meshB: 'rgba(29, 185, 84, 0.22)',
    accentHex: '#C084FC',
    ringGradient: 'from-purple-400/35 via-indigo-400/20 to-[#1DB954]/35',
  },
];

interface PersonalCardProps {
  card: OffTheClockCard;
  index: number;
  hoveredIndex: number | null;
  onHoverChange: (idx: number | null) => void;
}

const PersonalCard: React.FC<PersonalCardProps> = ({
  card,
  index,
  hoveredIndex,
  onHoverChange,
}) => {
  const cardRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [flipped, setFlipped] = useState(false);

  const isHovered = hoveredIndex === index;
  const isSiblingDimmed = hoveredIndex !== null && hoveredIndex !== index;
  const isRevealed = flipped || isHovered;

  const theme = CARD_THEMES[index % CARD_THEMES.length];
  const Icon = theme.icon;

  // Local cursor spotlight & magnetic 3D tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotX = useMotionValue(120);
  const spotY = useMotionValue(90);

  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 220,
    damping: 24,
  });
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 220,
    damping: 24,
  });

  const spotlightBg = useMotionTemplate`radial-gradient(240px circle at ${spotX}px ${spotY}px, rgba(29,185,84,0.20), transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!cardRef.current || shouldReduceMotion) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotX.set(x);
    spotY.set(y);
    mouseX.set(x / rect.width - 0.5);
    mouseY.set(y / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    onHoverChange(null);
  };

  return (
    <motion.button
      ref={cardRef}
      type="button"
      initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      onClick={() => setFlipped((prev) => !prev)}
      onMouseEnter={() => onHoverChange(index)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={
        shouldReduceMotion
          ? undefined
          : {
              y: isHovered ? -6 : 0,
              scale: isSiblingDimmed ? 0.97 : 1,
              opacity: isSiblingDimmed ? 0.65 : 1,
            }
      }
      style={
        shouldReduceMotion
          ? undefined
          : { rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }
      }
      className="perspective-1000 relative h-56 w-full text-left focus:outline-none"
    >
      <motion.div
        animate={{ rotateY: isRevealed ? 180 : 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="preserve-3d relative h-full w-full"
      >
        {/* Front Face: High-End Layered Glass & Aurora Mesh */}
        <div className="backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#161618] p-5 shadow-xl">
          {/* Ambient Blurred Mesh Orbs */}
          <motion.div
            aria-hidden="true"
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    scale: isHovered ? [1.05, 1.18, 1.05] : [1, 1.08, 1],
                    x: isHovered ? [0, 8, 0] : 0,
                  }
            }
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              background: `radial-gradient(circle at 75% 28%, ${theme.meshA}, transparent 60%), radial-gradient(circle at 25% 80%, ${theme.meshB}, transparent 62%)`,
            }}
            className="pointer-events-none absolute inset-0"
          />

          {/* Subtle Diagonal Glass Prism Ring */}
          <motion.div
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            className={`pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-gradient-to-tr ${theme.ringGradient} p-[1px] opacity-65 blur-[0.5px]`}
          >
            <div className="h-full w-full rounded-full bg-[#161618]/90" />
          </motion.div>

          {/* Cursor-Tracking Spotlight */}
          {!shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              style={{ background: spotlightBg, opacity: isHovered ? 1 : 0 }}
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            />
          )}

          {/* Top Row: Category Pill + Glass Icon Medallion */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="rounded-full border border-white/10 bg-black/35 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1DB954] backdrop-blur-md">
              {card.title}
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white shadow-inner backdrop-blur-md">
              <Icon className="h-4 w-4" style={{ color: theme.accentHex }} />
            </span>
          </div>

          {/* Centerpiece Frosted Glass Emblem */}
          <div className="relative z-10 my-auto flex items-center justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.04] shadow-[0_12px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl">
              <Icon className="h-6 w-6 text-white/90" />
            </div>
          </div>

          {/* Bottom Title */}
          <div className="relative z-10">
            <div className="text-base font-bold tracking-tight text-white">{card.front}</div>
            <div className="mt-1 inline-flex items-center gap-1.5 font-mono text-[10px] text-[#B3B3B3]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1DB954]" />
              <span>Hover or tap to flip</span>
            </div>
          </div>
        </div>

        {/* Back Face */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-hidden rounded-xl border border-[#1DB954]/40 bg-gradient-to-br from-[#222225] via-[#19191b] to-[#121214] p-5 shadow-2xl">
          {!shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              style={{ background: spotlightBg }}
              className="pointer-events-none absolute inset-0"
            />
          )}

          <div className="relative z-10 flex items-center justify-between">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1DB954]">
              {card.title}
            </span>
            <Icon className="h-4 w-4" style={{ color: theme.accentHex }} />
          </div>

          <p className="relative z-10 text-xs leading-relaxed text-[#E5E5E5]">{card.back}</p>
        </div>
      </motion.div>
    </motion.button>
  );
};

export const OffTheClockSection: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="off-the-clock" className="px-6 py-6 sm:px-8">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            Off the Clock
          </h2>
          <p className="text-xs text-[#B3B3B3]">
            Life outside the terminal — hover or tap any card to explore
          </p>
        </div>
        <span className="font-mono text-[11px] text-[#B3B3B3]">4-Track Personal Side</span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {OFF_THE_CLOCK_CARDS.map((card, idx) => (
          <PersonalCard
            key={card.id}
            card={card}
            index={idx}
            hoveredIndex={hoveredIndex}
            onHoverChange={setHoveredIndex}
          />
        ))}
      </div>
    </section>
  );
};
