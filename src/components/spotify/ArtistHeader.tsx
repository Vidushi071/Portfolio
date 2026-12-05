import React from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, Download, Mail, Pause, Play } from 'lucide-react';
import { PROFILE } from '../../data/spotifyData';

interface ArtistHeaderProps {
  isPlaying: boolean;
  onPlayTour: () => void;
  onDownloadResume: () => void;
  onContact: () => void;
}

export const ArtistHeader: React.FC<ArtistHeaderProps> = ({
  isPlaying,
  onPlayTour,
  onDownloadResume,
  onContact,
}) => {
  return (
    <section
      id="overview"
      className="relative overflow-hidden rounded-t-lg bg-gradient-to-b from-[#1db954]/25 via-[#181818] to-[#121212] px-6 pt-12 pb-8 sm:px-8 sm:pt-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        {/* Verified Software Engineer Badge */}
        <div className="mb-3 inline-flex items-center gap-2">
          <BadgeCheck className="h-5 w-5 fill-[#3D91F4] text-[#121212]" />
          <span className="text-xs font-semibold tracking-wide text-white sm:text-sm">
            {PROFILE.role}
          </span>
        </div>

        {/* Artist Name */}
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
          {PROFILE.name}
        </h1>

        {/* Sharp 1-line positioning headline */}
        <p className="mt-3 max-w-2xl text-sm font-medium text-[#E5E5E5] sm:text-base">
          {PROFILE.headline}
        </p>

        {/* Quick Stat Line */}
        <p className="mt-2 font-mono text-xs text-[#B3B3B3]">{PROFILE.stats}</p>

        {/* Action Row: Green Play Button + Pills */}
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onPlayTour}
            aria-label={isPlaying ? 'Pause guided tour' : 'Play guided tour'}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1DB954] text-black shadow-lg shadow-[#1DB954]/25 transition-transform hover:scale-105 active:scale-95"
          >
            {isPlaying ? (
              <Pause className="h-6 w-6 fill-black" />
            ) : (
              <Play className="ml-0.5 h-6 w-6 fill-black" />
            )}
          </button>

          <button
            type="button"
            onClick={onDownloadResume}
            className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-white/10"
          >
            <Download className="h-4 w-4" />
            <span>Download Full Resume</span>
          </button>

          <button
            type="button"
            onClick={onContact}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#181818]/80 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#282828]"
          >
            <Mail className="h-4 w-4 text-[#1DB954]" />
            <span>Contact</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
};
