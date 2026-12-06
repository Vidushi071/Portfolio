import React from 'react';
import { Copy, Download, Github, Linkedin, Pause, Play } from 'lucide-react';
import { AlbumProject, PROFILE, TrackItem } from '../../data/spotifyData';

interface NowPlayingBarProps {
  activeTrack: TrackItem | null;
  activeProject: AlbumProject | null;
  isPlaying: boolean;
  onTogglePlay: () => void;
  scrollProgress: number;
  onCopyEmail: () => void;
  onDownloadResume: () => void;
}

export const NowPlayingBar: React.FC<NowPlayingBarProps> = ({
  activeTrack,
  activeProject,
  isPlaying,
  onTogglePlay,
  scrollProgress,
  onCopyEmail,
  onDownloadResume,
}) => {
  const title = activeProject
    ? activeProject.title
    : activeTrack
    ? activeTrack.title
    : 'Currently Building: Scalable Backend & AI Workflows';
  const subtitle = activeProject
    ? `${activeProject.subtitle} • Vinyl LP`
    : activeTrack
    ? `${activeTrack.stackTag} • ${activeTrack.plays}`
    : 'Vidushi Sharma • Accenture (2+ Yrs)';

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-[#000000]/95 px-3 py-2.5 backdrop-blur-lg sm:px-5">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4">
        {/* Left: Now Playing Info + Equalizer */}
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-[#181818] ring-1 ring-white/10">
            <div className="flex h-4 items-end gap-[3px]">
              <span
                className={`w-[3px] rounded-full bg-[#1DB954] ${
                  isPlaying ? 'eq-bar-1 h-4' : 'h-1.5'
                }`}
              />
              <span
                className={`w-[3px] rounded-full bg-[#1DB954] ${
                  isPlaying ? 'eq-bar-2 h-4' : 'h-2.5'
                }`}
              />
              <span
                className={`w-[3px] rounded-full bg-[#1DB954] ${
                  isPlaying ? 'eq-bar-3 h-4' : 'h-2'
                }`}
              />
            </div>
          </div>

          <div className="min-w-0">
            <div className="truncate text-xs font-semibold text-white sm:text-sm">{title}</div>
            <div className="truncate text-[11px] text-[#B3B3B3]">{subtitle}</div>
          </div>
        </div>

        {/* Center: Play/Pause + Career/Scroll Progress Bar */}
        <div className="hidden max-w-md flex-1 flex-col items-center gap-1.5 sm:flex">
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause guided tour' : 'Play guided tour'}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black transition-transform hover:scale-105"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 fill-black" />
            ) : (
              <Play className="ml-0.5 h-4 w-4 fill-black" />
            )}
          </button>

          <div className="flex w-full items-center gap-2 text-[10px] font-mono text-[#B3B3B3]">
            <span>2024</span>
            <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-[#1DB954] transition-all duration-150"
                style={{ width: `${Math.max(8, Math.round(scrollProgress * 100))}%` }}
              />
            </div>
            <span>Now</span>
          </div>
        </div>

        {/* Right: Quick Recruiter Actions */}
        <div className="flex flex-1 items-center justify-end gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={onCopyEmail}
            title="Copy Email"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#181818] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#282828]"
          >
            <Copy className="h-3.5 w-3.5 text-[#1DB954]" />
            <span className="hidden lg:inline">Copy Email</span>
          </button>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            title="LinkedIn"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#B3B3B3] transition-colors hover:bg-[#181818] hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            title="GitHub"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#B3B3B3] transition-colors hover:bg-[#181818] hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={onDownloadResume}
            title="Download Resume"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1DB954] px-3 py-1.5 text-xs font-bold text-black transition-transform hover:scale-105"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Resume</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
