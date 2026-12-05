import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Cpu, Music, Sparkles } from 'lucide-react';
import { OFF_THE_CLOCK_CARDS, OffTheClockCard } from '../../data/spotifyData';

const CARD_ICONS = [Music, Sparkles, Compass, Cpu];

const PersonalCard: React.FC<{ card: OffTheClockCard; index: number }> = ({ card, index }) => {
  const [flipped, setFlipped] = useState(false);
  const [hovered, setHovered] = useState(false);
  const Icon = CARD_ICONS[index % CARD_ICONS.length];
  const isRevealed = flipped || hovered;

  return (
    <motion.button
      type="button"
      onClick={() => setFlipped((prev) => !prev)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -4 }}
      className="perspective-1000 h-44 w-full text-left focus:outline-none"
    >
      <motion.div
        animate={{ rotateY: isRevealed ? 180 : 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="preserve-3d relative h-full w-full"
      >
        {/* Front Face */}
        <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-lg border border-white/5 bg-[#181818] p-5 transition-colors hover:bg-[#282828]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1DB954]">
              {card.title}
            </span>
            <Icon className="h-4 w-4 text-[#B3B3B3]" />
          </div>

          <div>
            <div className="text-base font-bold text-white">{card.front}</div>
            <div className="mt-1 font-mono text-[10px] text-[#B3B3B3]">
              Hover or tap to reveal
            </div>
          </div>
        </div>

        {/* Back Face */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-lg border border-[#1DB954]/30 bg-[#282828] p-5">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1DB954]">
            {card.title}
          </div>
          <p className="text-xs leading-relaxed text-[#E5E5E5]">{card.back}</p>
        </div>
      </motion.div>
    </motion.button>
  );
};

export const OffTheClockSection: React.FC = () => {
  return (
    <section id="off-the-clock" className="px-6 py-6 sm:px-8">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            Off the Clock
          </h2>
          <p className="text-xs text-[#B3B3B3]">
            Life outside the terminal — hover or tap any card
          </p>
        </div>
        <span className="font-mono text-[11px] text-[#B3B3B3]">4-Track Personal Side</span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {OFF_THE_CLOCK_CARDS.map((card, idx) => (
          <PersonalCard key={card.id} card={card} index={idx} />
        ))}
      </div>
    </section>
  );
};
