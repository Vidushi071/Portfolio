import React from 'react';
import { ABOUT_BIO, PROFILE } from '../../data/spotifyData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="px-6 py-6 sm:px-8">
      <div className="rounded-lg bg-[#181818] p-6 transition-colors hover:bg-[#202020]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            About the Artist
          </h2>
          <span className="rounded-full bg-[#1DB954]/15 px-3 py-1 font-mono text-[11px] font-semibold text-[#1DB954]">
            {PROFILE.education}
          </span>
        </div>
        <p className="mt-3 max-w-4xl text-sm leading-relaxed text-[#E5E5E5]">{ABOUT_BIO}</p>
      </div>
    </section>
  );
};
