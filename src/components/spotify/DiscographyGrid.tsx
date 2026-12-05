import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, X } from 'lucide-react';
import { AlbumProject, DISCOGRAPHY_PROJECTS } from '../../data/spotifyData';

export const DiscographyGrid: React.FC = () => {
  const [selected, setSelected] = useState<AlbumProject | null>(null);

  return (
    <section id="projects" className="px-6 py-8 sm:px-8">
      <div className="mb-5">
        <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">Discography</h2>
        <p className="text-xs text-[#B3B3B3]">
          Featured engineering deliverables — click an album cover to inspect
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {DISCOGRAPHY_PROJECTS.map((project) => (
          <motion.button
            key={project.id}
            type="button"
            onClick={() => setSelected(project)}
            whileHover={{ y: -3 }}
            className="group rounded-lg bg-[#181818] p-4 text-left transition-colors hover:bg-[#282828]"
          >
            {/* Square Album Cover Art */}
            <div
              className={`relative mb-4 flex aspect-square w-full items-end justify-between overflow-hidden rounded-md bg-gradient-to-br ${project.gradient} p-4 shadow-lg`}
            >
              {/* Abstract Minimal Geometry */}
              <div className="pointer-events-none absolute -top-8 -right-8 h-32 w-32 rounded-full border border-white/15 bg-white/5" />
              <div className="pointer-events-none absolute top-6 left-6 h-12 w-12 rounded-lg border border-white/15 bg-white/5 backdrop-blur-xs" />

              <span className="font-mono text-xs font-bold tracking-widest text-white/80">
                ALBUM // {project.accentShape}
              </span>

              {/* Slide-up Spotify Green Play Button */}
              <div className="translate-y-3 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1DB954] text-black shadow-xl">
                  <Play className="ml-0.5 h-5 w-5 fill-black" />
                </span>
              </div>
            </div>

            <div className="truncate text-base font-bold text-white">{project.title}</div>
            <div className="mt-1 truncate text-xs text-[#B3B3B3]">
              {project.year} • {project.subtitle}
            </div>
          </motion.button>
        ))}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-xl border border-white/10 bg-[#181818] shadow-2xl"
            >
              <div
                className={`flex items-center justify-between bg-gradient-to-r ${selected.gradient} p-6`}
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-white/80">
                    {selected.subtitle}
                  </span>
                  <h3 className="mt-1 text-2xl font-bold text-white">{selected.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close project modal"
                  className="rounded-full bg-black/40 p-2 text-white hover:bg-black/60"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-4 p-6 text-sm">
                <div>
                  <div className="mb-1 text-xs font-bold uppercase tracking-wider text-[#B3B3B3]">
                    Problem
                  </div>
                  <p className="leading-relaxed text-[#E5E5E5]">{selected.problem}</p>
                </div>

                <div>
                  <div className="mb-1 text-xs font-bold uppercase tracking-wider text-[#B3B3B3]">
                    Solution
                  </div>
                  <p className="leading-relaxed text-[#E5E5E5]">{selected.solution}</p>
                </div>

                <div className="rounded-lg bg-[#121212] p-3.5">
                  <div className="mb-1 text-xs font-bold uppercase tracking-wider text-[#1DB954]">
                    Impact
                  </div>
                  <p className="text-xs leading-relaxed text-white">{selected.impact}</p>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {selected.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#282828] px-3 py-1 font-mono text-xs text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
