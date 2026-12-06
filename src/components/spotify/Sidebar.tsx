import React from 'react';
import { Award, Coffee, Cpu, Disc3, FileText, Home, Library, ListMusic, User } from 'lucide-react';

export type NavSection =
  | 'overview'
  | 'about'
  | 'stack'
  | 'projects'
  | 'highlights'
  | 'certifications'
  | 'off-the-clock';

interface SidebarProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  onDownloadResume: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onNavigate,
  onDownloadResume,
}) => {
  const navItems: { id: NavSection; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Overview', icon: <Home className="h-5 w-5" /> },
    { id: 'about', label: 'About', icon: <User className="h-5 w-5" /> },
    { id: 'stack', label: 'Tech Stack', icon: <Cpu className="h-5 w-5" /> },
    { id: 'projects', label: 'Projects', icon: <Disc3 className="h-5 w-5" /> },
    { id: 'highlights', label: 'Highlights', icon: <ListMusic className="h-5 w-5" /> },
    { id: 'certifications', label: 'Certifications', icon: <Award className="h-5 w-5" /> },
    { id: 'off-the-clock', label: 'Off the Clock', icon: <Coffee className="h-5 w-5" /> },
  ];

  return (
    <>
      {/* Desktop Left Sidebar */}
      <aside
        data-lenis-prevent
        className="spotify-scrollbar hidden h-full min-h-0 w-60 shrink-0 flex-col gap-2 overflow-y-auto pb-24 md:flex"
      >
        {/* Primary Navigation Card */}
        <div className="rounded-lg bg-[#121212] p-3">
          <div className="mb-3 flex items-center gap-2.5 px-3 py-1">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1DB954] text-xs font-extrabold text-black">
              VS
            </span>
            <span className="text-sm font-bold tracking-tight text-white">Vidushi.dev</span>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`flex w-full items-center gap-3.5 rounded-md px-3 py-2.5 text-sm font-semibold transition-colors ${
                    active ? 'bg-[#282828] text-white' : 'text-[#B3B3B3] hover:text-white'
                  }`}
                >
                  <span className={active ? 'text-[#1DB954]' : ''}>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Your Library / Playlists Card */}
        <div className="flex flex-1 flex-col justify-between rounded-lg bg-[#121212] p-3">
          <div>
            <div className="mb-3 flex items-center gap-2 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#B3B3B3]">
              <Library className="h-4 w-4" />
              <span>Recruiter Quick Links</span>
            </div>

            <div className="space-y-1.5">
              <button
                type="button"
                onClick={onDownloadResume}
                className="flex w-full items-center gap-3 rounded-md bg-[#181818] p-2.5 text-left transition-colors hover:bg-[#282828]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-[#1DB954]/15 text-[#1DB954]">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-white">Resume PDF</div>
                  <div className="truncate text-xs text-[#B3B3B3]">Download • 1-Page</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('highlights')}
                className="flex w-full items-center gap-3 rounded-md p-2.5 text-left transition-colors hover:bg-[#181818]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-gradient-to-br from-[#1DB954] to-emerald-900 text-xs font-bold text-black">
                  30+
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-white">Accenture Hits</div>
                  <div className="truncate text-xs text-[#B3B3B3]">Playlist • $77K Impact</div>
                </div>
              </button>
            </div>
          </div>

          <div className="rounded-md bg-[#181818] p-3 text-xs text-[#B3B3B3]">
            <div className="font-semibold text-white">30-Second Scan</div>
            <p className="mt-1 leading-relaxed">
              Click any track or album cover for full metrics.
            </p>
          </div>
        </div>
      </aside>

      {/* Mobile Compact Top Nav */}
      <div className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between border-b border-white/10 bg-[#121212]/95 px-3 py-2.5 backdrop-blur-md md:hidden">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1DB954] text-xs font-extrabold text-black">
            VS
          </span>
          <span className="text-sm font-bold text-white">Vidushi</span>
        </div>

        <div className="flex items-center gap-1 overflow-x-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                activeSection === item.id
                  ? 'bg-[#1DB954] text-black'
                  : 'bg-[#181818] text-[#B3B3B3]'
              }`}
            >
              {item.label.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>
    </>
  );
};
