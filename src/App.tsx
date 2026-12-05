import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sidebar, NavSection } from './components/spotify/Sidebar';
import { ArtistHeader } from './components/spotify/ArtistHeader';
import { PopularTracklist } from './components/spotify/PopularTracklist';
import { AboutSection } from './components/spotify/AboutSection';
import { TechStackSection } from './components/spotify/TechStackSection';
import { OffTheClockSection } from './components/spotify/OffTheClockSection';
import { DiscographyGrid } from './components/spotify/DiscographyGrid';
import { NowPlayingBar } from './components/spotify/NowPlayingBar';
import { POPULAR_TRACKS, PROFILE, TrackItem } from './data/spotifyData';

export const App: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState<NavSection>('overview');
  const [activeTrack, setActiveTrack] = useState<TrackItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2400);
  }, []);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard.writeText(PROFILE.email).then(
      () => showToast(`Copied ${PROFILE.email}`),
      () => showToast(`Email: ${PROFILE.email}`)
    );
  }, [showToast]);

  const handleDownloadResume = useCallback(() => {
    const resumeText = [
      'VIDUSHI SHARMA',
      `${PROFILE.phone} | ${PROFILE.email} | linkedin.com/in/vidushi-sharma`,
      '',
      'EXPERIENCE — Accenture (Jun 2024 – Present)',
      'Packaged App Development Analyst (Workflow Developer)',
      '- Built and maintained 30+ production workflows across post-purchase journeys (replacements, subscriptions, returns, refunds, fraud prevention) delivering $77,000 annual impact.',
      '- Authored Technical Design Documents (TDD) & Low-Level Requirement Documents (LRD); reviewed Figma designs.',
      '- Wrote SQL & JavaScript within workflow platforms for business rules, API/JSON edge cases, and dynamic routing.',
      '- Independently designed & built a role-based onboarding management app using Google AppSheet.',
      '- Built and maintained PLX dashboards and automated PLX scripts for project leadership.',
      '',
      'CERTIFICATIONS',
      '- Certified Partner Specialist Gemini Enterprise Agent Development',
      '- Oracle Cloud Infrastructure 2025 Foundations Associate (Certified)',
      '- Oracle Cloud Infrastructure Generative AI Professional (In Progress)',
      '',
      `EDUCATION: ${PROFILE.education}`,
    ].join('\n');

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Vidushi_Sharma_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Resume downloaded!');
  }, [showToast]);

  const scrollToSection = useCallback((section: NavSection) => {
    setActiveSection(section);
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handlePlayTour = useCallback(() => {
    setIsPlaying((prev) => {
      const next = !prev;
      if (next) {
        if (!activeTrack) {
          setActiveTrack(POPULAR_TRACKS[0]);
        }
        scrollToSection('highlights');
      }
      return next;
    });
  }, [activeTrack, scrollToSection]);

  const handleSelectTrack = useCallback((track: TrackItem) => {
    setActiveTrack(track);
    setIsPlaying(true);
  }, []);

  // Track scroll progress inside the main Spotify viewport
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      const maxScroll = scrollHeight - clientHeight;
      setScrollProgress(maxScroll > 0 ? scrollTop / maxScroll : 0);

      const sections: NavSection[] = [
        'overview',
        'highlights',
        'about',
        'stack',
        'off-the-clock',
        'projects',
      ];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop - 120 <= scrollTop) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    container.addEventListener('scroll', onScroll, { passive: true });
    return () => container.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#000000] text-white">
      {/* Main 2-Column App Shell (Sidebar + Scrollable View) */}
      <div className="flex min-h-0 flex-1 gap-2 overflow-hidden p-2 pt-14 pb-20 md:pt-2">
        <Sidebar
          activeSection={activeSection}
          onNavigate={scrollToSection}
          onDownloadResume={handleDownloadResume}
        />

        {/* Main Scrollable View */}
        <main
          ref={scrollContainerRef}
          className="spotify-scrollbar relative h-full min-h-0 flex-1 overflow-y-auto rounded-lg bg-[#121212] pb-8"
        >
          <ArtistHeader
            isPlaying={isPlaying}
            onPlayTour={handlePlayTour}
            onDownloadResume={handleDownloadResume}
            onContact={handleCopyEmail}
          />

          <PopularTracklist
            activeTrack={activeTrack}
            onSelectTrack={handleSelectTrack}
            onCloseDrawer={() => setActiveTrack(null)}
          />

          <AboutSection />

          <TechStackSection />

          <OffTheClockSection />

          <DiscographyGrid />
        </main>
      </div>

      {/* Persistent Bottom Now Playing Bar */}
      <NowPlayingBar
        activeTrack={activeTrack}
        isPlaying={isPlaying}
        onTogglePlay={handlePlayTour}
        scrollProgress={scrollProgress}
        onCopyEmail={handleCopyEmail}
        onDownloadResume={handleDownloadResume}
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-20 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-[#1DB954] px-4 py-1.5 text-xs font-bold text-black shadow-xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
