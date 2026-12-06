import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { AlbumProject, DISCOGRAPHY_PROJECTS } from '../../data/spotifyData';

interface DiscographyGridProps {
  selectedProject: AlbumProject | null;
  onSelectProject: (project: AlbumProject | null) => void;
}

const VinylDisc: React.FC<{
  labelColor: string;
  spinning?: boolean;
  sizeClass?: string;
}> = ({ labelColor, spinning = false, sizeClass = 'h-full w-full' }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      animate={
        spinning && !shouldReduceMotion
          ? { rotate: 360 }
          : { rotate: 0 }
      }
      transition={
        spinning && !shouldReduceMotion
          ? { duration: 1.8, repeat: Infinity, ease: 'linear' }
          : { duration: 0.4 }
      }
      className={`relative rounded-full shadow-[0_14px_30px_rgba(0,0,0,0.8)] ${sizeClass}`}
      style={{
        background:
          'repeating-radial-gradient(circle at center, #111111 0px, #111111 2px, #1c1c1c 3px, #0d0d0d 4px)',
      }}
    >
      {/* Realistic diagonal light sheen on grooves */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full opacity-35"
        style={{
          background:
            'conic-gradient(from 45deg, transparent 0deg, rgba(255,255,255,0.22) 32deg, transparent 70deg, transparent 180deg, rgba(255,255,255,0.16) 215deg, transparent 255deg)',
        }}
      />

      {/* Outer rim highlight */}
      <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-white/15" />

      {/* Center Colored Label */}
      <div
        className="absolute top-1/2 left-1/2 flex h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-black/40 shadow-inner"
        style={{ backgroundColor: labelColor }}
      >
        {/* Spindle hole */}
        <div className="h-3 w-3 rounded-full bg-[#121212] ring-1 ring-black/40" />
      </div>
    </motion.div>
  );
};

export const DiscographyGrid: React.FC<DiscographyGridProps> = ({
  selectedProject,
  onSelectProject,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onSelectProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, onSelectProject]);

  return (
    <section id="projects" className="px-6 py-8 sm:px-8">
      <div className="mb-6">
        <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
          Projects
        </h2>
        <p className="text-xs text-[#B3B3B3]">
          Interactive vinyl shelf — hover to peek, tap a record to spin on the turntable
        </p>
      </div>

      {/* Floating Vinyl Shelf */}
      <div className="relative">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {DISCOGRAPHY_PROJECTS.map((project) => {
            const isHovered = hoveredId === project.id;
            const isOpened = selectedProject?.id === project.id;

            return (
              <div key={project.id} className="relative flex flex-col">
                <div className="relative mx-auto w-full max-w-[260px] pr-6 [perspective:900px]">
                  {/* Peeking Vinyl Disc on Hover */}
                  <motion.div
                    initial={false}
                    animate={{
                      x: isHovered && !isOpened ? '34%' : '0%',
                      rotate: isHovered && !isOpened ? 16 : 0,
                      opacity: isOpened ? 0 : 1,
                    }}
                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    className="pointer-events-none absolute top-2 right-6 bottom-2 aspect-square"
                  >
                    <VinylDisc labelColor={project.labelColor} />
                  </motion.div>

                  {/* Vinyl Record Jacket */}
                  <motion.button
                    type="button"
                    layoutId={`vinyl-jacket-${project.id}`}
                    onClick={() => onSelectProject(project)}
                    onMouseEnter={() => setHoveredId(project.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    animate={{
                      y: isHovered && !isOpened ? -12 : 0,
                      rotateY: isHovered && !isOpened ? -6 : 0,
                    }}
                    transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                    className={`relative z-10 flex aspect-square w-full flex-col justify-between overflow-hidden rounded-lg bg-gradient-to-br ${project.gradient} p-5 text-left shadow-[0_22px_35px_-12px_rgba(0,0,0,0.9)] ring-1 ring-white/15 focus:outline-none`}
                  >
                    {/* Minimal Abstract Sleeve Art */}
                    <div className="pointer-events-none absolute -top-10 -right-10 h-36 w-36 rounded-full border border-white/15 bg-white/5" />
                    <div className="pointer-events-none absolute bottom-10 left-5 h-12 w-12 rounded-lg border border-white/15 bg-white/5" />

                    <div className="relative flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-widest text-white/80">
                      <span>LP // {project.accentShape}</span>
                      <span>{project.year}</span>
                    </div>

                    <div className="relative">
                      <div className="text-lg font-extrabold leading-tight text-white">
                        {project.title}
                      </div>
                      <div className="mt-1 text-xs font-medium text-white/80">
                        {project.subtitle}
                      </div>
                    </div>
                  </motion.button>
                </div>

                {/* Matte Floating Shelf Ledge (Mobile/Tablet per-card shelf) */}
                <div className="mt-3 h-2.5 w-full rounded-full bg-gradient-to-b from-[#262626] to-[#141414] shadow-[0_10px_20px_rgba(0,0,0,0.85)] ring-1 ring-white/5 lg:hidden" />
              </div>
            );
          })}
        </div>

        {/* Continuous Desktop Matte Floating Shelf */}
        <div
          aria-hidden="true"
          className="mt-4 hidden h-3 w-full rounded-full bg-gradient-to-b from-[#282828] via-[#1b1b1b] to-[#101010] shadow-[0_14px_28px_rgba(0,0,0,0.9)] ring-1 ring-white/10 lg:block"
        />
      </div>

      {/* Turntable Showcase Overlay (Portaled to body above 3D transforms) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => onSelectProject(null)}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 pb-24 backdrop-blur-md"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  onClick={(e) => e.stopPropagation()}
                  className="spotify-scrollbar relative max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-[#181818] p-6 shadow-2xl sm:p-8"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(null)}
                    aria-label="Dock record back to shelf"
                    className="absolute top-4 right-4 z-20 rounded-full bg-[#282828] p-2 text-[#B3B3B3] transition-colors hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>

                  <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[270px_1fr]">
                    {/* Turntable Stage: Shared-Element Jacket + Spinning Vinyl */}
                    <div className="relative mx-auto w-full max-w-[240px] pr-14 sm:max-w-[260px]">
                      {/* Spinning Vinyl Disc */}
                      <motion.div
                        initial={{ x: '0%', opacity: 0 }}
                        animate={{ x: '44%', opacity: 1 }}
                        exit={{ x: '0%', opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 24, delay: 0.08 }}
                        className="pointer-events-none absolute top-2 right-14 bottom-2 aspect-square"
                      >
                        <VinylDisc labelColor={selectedProject.labelColor} spinning />
                      </motion.div>

                      {/* Jacket */}
                      <motion.div
                        layoutId={`vinyl-jacket-${selectedProject.id}`}
                        className={`relative z-10 flex aspect-square w-full flex-col justify-between overflow-hidden rounded-lg bg-gradient-to-br ${selectedProject.gradient} p-5 shadow-2xl ring-1 ring-white/20`}
                      >
                        <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-white/80">
                          NOW SPINNING • {selectedProject.year}
                        </div>
                        <div>
                          <div className="text-lg font-extrabold leading-tight text-white">
                            {selectedProject.title}
                          </div>
                          <div className="mt-1 text-xs text-white/80">{selectedProject.subtitle}</div>
                        </div>
                      </motion.div>
                    </div>

                    {/* Project Info */}
                    <div className="space-y-4">
                      <div>
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1DB954]">
                          Turntable Showcase
                        </span>
                        <h3 className="mt-1 text-2xl font-bold text-white">
                          {selectedProject.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#E5E5E5]">
                          {selectedProject.summary}
                        </p>
                      </div>

                      <div className="rounded-lg bg-[#121212] p-3.5">
                        <div className="mb-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#1DB954]">
                          Impact
                        </div>
                        <p className="text-xs leading-relaxed text-white">{selectedProject.impact}</p>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full bg-[#282828] px-3 py-1 font-mono text-[11px] text-white"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};
