import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BadgeCheck, ChevronDown, Pause, Play } from 'lucide-react';
import { PROFILE } from '../../data/spotifyData';
import { InteractiveAvatar } from './InteractiveAvatar';

interface ArtistHeaderProps {
  isPlaying: boolean;
  onPlayTour: () => void;
  onScrollDown: () => void;
  scrollContainerRef: React.RefObject<HTMLDivElement>;
}

export const ArtistHeader: React.FC<ArtistHeaderProps> = ({
  isPlaying,
  onPlayTour,
  onScrollDown,
  scrollContainerRef,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="overview"
      className="relative flex min-h-[82vh] flex-col justify-between overflow-hidden rounded-t-lg bg-gradient-to-b from-[#1DB954]/15 via-[#141414] to-[#121212] px-6 pt-12 pb-6 sm:px-10 sm:pt-16"
    >
      {/* Clean 2-Column Hero: Typography Left, Interactive Cut-Out Right */}
      <div className="my-auto grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        {/* Left: Minimal Framing */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center lg:items-start lg:text-left"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/5 px-3.5 py-1.5 ring-1 ring-white/10 backdrop-blur-md">
            <BadgeCheck className="h-4 w-4 fill-[#3D91F4] text-[#121212]" />
            <span className="text-xs font-semibold tracking-wide text-white">
              {PROFILE.role}
            </span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
            {PROFILE.name}
          </h1>

          <p className="mt-3 max-w-md font-mono text-xs text-[#B3B3B3] sm:text-sm">
            30+ Production Workflows • SQL, JavaScript &amp; APIs
          </p>

          <button
            type="button"
            onClick={onPlayTour}
            className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-[#1DB954] px-7 py-3.5 text-sm font-bold text-black shadow-lg shadow-[#1DB954]/25 transition-transform hover:scale-105 active:scale-95"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 fill-black" />
            ) : (
              <Play className="h-4 w-4 fill-black" />
            )}
            <span>{isPlaying ? 'Pause Career Mix' : 'Play Career Mix'}</span>
          </button>
        </motion.div>

        {/* Right / Center-Right: Layered Interactive Cut-Out Centerpiece */}
        <div className="flex items-center justify-center lg:justify-end">
          <InteractiveAvatar scrollContainerRef={scrollContainerRef} />
        </div>
      </div>

      {/* Subtle Animated Scroll Indicator */}
      <div className="mt-4 flex justify-center">
        <motion.button
          type="button"
          onClick={onScrollDown}
          aria-label="Scroll to Popular Tracklist"
          animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex flex-col items-center gap-1 text-[#B3B3B3] transition-colors hover:text-white"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <ChevronDown className="h-4 w-4" />
        </motion.button>
      </div>
    </section>
  );
};
