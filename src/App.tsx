import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Sidebar, NavSection } from './components/spotify/Sidebar';
import { ArtistHeader } from './components/spotify/ArtistHeader';
import { AboutSection } from './components/spotify/AboutSection';
import { TechStackSection } from './components/spotify/TechStackSection';
import { DiscographyGrid } from './components/spotify/DiscographyGrid';
import { PopularTracklist } from './components/spotify/PopularTracklist';
import { CertificationsSection } from './components/spotify/CertificationsSection';
import { OffTheClockSection } from './components/spotify/OffTheClockSection';
import { NowPlayingBar } from './components/spotify/NowPlayingBar';
import { ScrollDepthSection } from './components/spotify/ScrollDepthSection';
import { AlbumProject, POPULAR_TRACKS, PROFILE, TrackItem } from './data/spotifyData';

const SECTION_ORDER: NavSection[] = [
  'overview',
  'about',
  'stack',
  'projects',
  'highlights',
  'certifications',
  'off-the-clock',
];

export const App: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [activeSection, setActiveSection] = useState<NavSection>('overview');
  const [activeTrack, setActiveTrack] = useState<TrackItem | null>(null);
  const [activeProject, setActiveProject] = useState<AlbumProject | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  // Bind Framer Motion scroll directly to the independent main scrollable pane
  const { scrollYProgress: containerScrollY } = useScroll({
    container: scrollContainerRef,
  });
  const glowY1 = useTransform(containerScrollY, [0, 1], ['0%', '22%']);
  const glowY2 = useTransform(containerScrollY, [0, 1], ['0%', '-18%']);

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
    const container = scrollContainerRef.current;
    const el = document.getElementById(section);
    if (!container || !el) return;

    const containerRect = container.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    const targetTop = container.scrollTop + (elRect.top - containerRect.top) - 12;

    container.scrollTo({
      top: Math.max(0, targetTop),
      behavior: 'smooth',
    });
  }, []);

  const handlePlayTour = useCallback(() => {
    setIsPlaying((prev) => {
      const next = !prev;
      if (next) {
        if (!activeTrack && !activeProject) {
          setActiveTrack(POPULAR_TRACKS[0]);
        }
        scrollToSection('about');
      }
      return next;
    });
  }, [activeTrack, activeProject, scrollToSection]);

  const handleSelectTrack = useCallback((track: TrackItem) => {
    setActiveProject(null);
    setActiveTrack(track);
    setIsPlaying(true);
  }, []);

  const handleSelectProject = useCallback((project: AlbumProject | null) => {
    setActiveProject(project);
    if (project) {
      setActiveTrack(null);
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
    }
  }, []);

  // Track scroll progress & active section using getBoundingClientRect relative to container
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      const maxScroll = scrollHeight - clientHeight;
      setScrollProgress(maxScroll > 0 ? scrollTop / maxScroll : 0);

      // If scrolled near the very bottom, activate the last section
      if (maxScroll - scrollTop < 40) {
        setActiveSection(SECTION_ORDER[SECTION_ORDER.length - 1]);
        return;
      }

      const containerTop = container.getBoundingClientRect().top;
      let currentActive: NavSection = 'overview';
      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (!el) continue;
        const relativeTop = el.getBoundingClientRect().top - containerTop;
        if (relativeTop <= 160) {
          currentActive = id;
        }
      }
      setActiveSection(currentActive);
    };

    onScroll();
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
          className="spotify-scrollbar relative h-full min-h-0 flex-1 overflow-y-auto overflow-x-hidden rounded-lg bg-[#121212] pb-24"
        >
          {/* Subtle Parallax Ambient Glow Layers */}
          {!shouldReduceMotion && (
            <div aria-hidden="true" className="pointer-events-none sticky top-0 z-0 h-0">
              <motion.div
                style={{ y: glowY1 }}
                className="absolute -top-16 -right-16 h-72 w-72 rounded-full bg-[#1DB954]/10 blur-[110px]"
              />
              <motion.div
                style={{ y: glowY2 }}
                className="absolute top-[55vh] -left-20 h-80 w-80 rounded-full bg-emerald-500/8 blur-[120px]"
              />
            </div>
          )}

          <div className="relative z-10">
            <ArtistHeader
              isPlaying={isPlaying}
              onPlayTour={handlePlayTour}
              onScrollDown={() => scrollToSection('about')}
              scrollContainerRef={scrollContainerRef}
            />

            <ScrollDepthSection scrollContainerRef={scrollContainerRef}>
              <AboutSection />
            </ScrollDepthSection>

            <ScrollDepthSection scrollContainerRef={scrollContainerRef}>
              <TechStackSection />
            </ScrollDepthSection>

            <ScrollDepthSection scrollContainerRef={scrollContainerRef}>
              <DiscographyGrid
                selectedProject={activeProject}
                onSelectProject={handleSelectProject}
              />
            </ScrollDepthSection>

            <ScrollDepthSection scrollContainerRef={scrollContainerRef}>
              <PopularTracklist
                activeTrack={activeTrack}
                onSelectTrack={handleSelectTrack}
                onCloseDrawer={() => setActiveTrack(null)}
              />
            </ScrollDepthSection>

            <ScrollDepthSection scrollContainerRef={scrollContainerRef}>
              <CertificationsSection />
            </ScrollDepthSection>

            <ScrollDepthSection scrollContainerRef={scrollContainerRef}>
              <OffTheClockSection />
            </ScrollDepthSection>
          </div>
        </main>
      </div>

      {/* Persistent Bottom Now Playing Bar */}
      <NowPlayingBar
        activeTrack={activeTrack}
        activeProject={activeProject}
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
