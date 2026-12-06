import React from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Play, X } from 'lucide-react';
import { POPULAR_TRACKS, TrackItem } from '../../data/spotifyData';

interface PopularTracklistProps {
  activeTrack: TrackItem | null;
  onSelectTrack: (track: TrackItem) => void;
  onCloseDrawer: () => void;
}

export const PopularTracklist: React.FC<PopularTracklistProps> = ({
  activeTrack,
  onSelectTrack,
  onCloseDrawer,
}) => {
  return (
    <section id="highlights" className="px-6 py-6 sm:px-8">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">Popular</h2>
          <p className="text-xs text-[#B3B3B3]">
            Top career highlights at Accenture — click any track for architecture &amp; metrics
          </p>
        </div>
      </div>

      {/* Tracklist Rows */}
      <div className="space-y-1">
        {POPULAR_TRACKS.map((track) => {
          const isActive = activeTrack?.id === track.id;

          return (
            <button
              key={track.id}
              type="button"
              onClick={() => onSelectTrack(track)}
              className={`group grid w-full grid-cols-[32px_1fr_auto] items-center gap-3 rounded-md px-3 py-2.5 text-left transition-colors sm:grid-cols-[36px_1.6fr_1fr_90px] ${
                isActive ? 'bg-[#282828]' : 'hover:bg-[#282828]/75'
              }`}
            >
              {/* Track Number / Play Icon on Hover */}
              <div className="flex items-center justify-center font-mono text-sm">
                {isActive ? (
                  <div className="flex h-3.5 items-end gap-[2px]">
                    <span className="eq-bar-1 h-3.5 w-[2.5px] rounded-full bg-[#1DB954]" />
                    <span className="eq-bar-2 h-3.5 w-[2.5px] rounded-full bg-[#1DB954]" />
                    <span className="eq-bar-3 h-3.5 w-[2.5px] rounded-full bg-[#1DB954]" />
                  </div>
                ) : (
                  <>
                    <span className="text-[#B3B3B3] group-hover:hidden">{track.number}</span>
                    <Play className="hidden h-4 w-4 fill-white text-white group-hover:block" />
                  </>
                )}
              </div>

              {/* Title & 1-line impact */}
              <div className="min-w-0">
                <div
                  className={`truncate text-sm font-semibold ${
                    isActive ? 'text-[#1DB954]' : 'text-white'
                  }`}
                >
                  {track.title}
                </div>
                <div className="truncate text-xs text-[#B3B3B3]">{track.subtitle}</div>
              </div>

              {/* Tech Stack Tag */}
              <div className="hidden truncate font-mono text-xs text-[#B3B3B3] sm:block">
                {track.stackTag}
              </div>

              {/* Duration / Year */}
              <div className="text-right font-mono text-xs text-[#B3B3B3]">{track.duration}</div>
            </button>
          );
        })}
      </div>

      {/* Slide-over Detail Drawer for Selected Track (Portaled to body above 3D transforms) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeTrack && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onCloseDrawer}
                className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
              >
                <motion.aside
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                  onClick={(e) => e.stopPropagation()}
                  data-lenis-prevent
                  className="spotify-scrollbar flex h-full max-h-full min-h-0 w-full max-w-md flex-col justify-between gap-6 overflow-y-auto border-l border-white/10 bg-[#181818] p-6 pb-24 shadow-2xl"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <span className="font-mono text-xs uppercase tracking-wider text-[#1DB954]">
                        Now Playing • Track {activeTrack.number}
                      </span>
                      <button
                        type="button"
                        onClick={onCloseDrawer}
                        aria-label="Close track details"
                        className="rounded-full p-1.5 text-[#B3B3B3] hover:bg-[#282828] hover:text-white"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>

                    <h3 className="mt-5 text-2xl font-bold text-white">{activeTrack.title}</h3>
                    <p className="mt-1 font-mono text-xs text-[#B3B3B3]">{activeTrack.stackTag}</p>

                    <div className="mt-5 rounded-lg bg-[#121212] p-4">
                      <div className="mb-1.5 text-xs font-bold uppercase tracking-wider text-[#1DB954]">
                        Business Impact
                      </div>
                      <p className="text-sm leading-relaxed text-[#E5E5E5]">
                        {activeTrack.details.impact}
                      </p>
                    </div>

                    <div className="mt-5">
                      <div className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#B3B3B3]">
                        Key Architecture &amp; Execution
                      </div>
                      <ul className="space-y-2.5">
                        {activeTrack.details.architecture.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm leading-snug text-[#E5E5E5]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1DB954]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-4">
                    <div className="flex flex-wrap gap-2">
                      {activeTrack.details.metrics.map((metric) => (
                        <span
                          key={metric}
                          className="rounded-full bg-[#1DB954]/15 px-3 py-1 font-mono text-xs font-semibold text-[#1DB954]"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.aside>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};
