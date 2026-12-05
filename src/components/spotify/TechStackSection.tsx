import React from 'react';
import { SKILL_CATEGORIES } from '../../data/spotifyData';

export const TechStackSection: React.FC = () => {
  return (
    <section id="stack" className="px-6 py-6 sm:px-8">
      <div className="mb-4">
        <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
          Tech Stack &amp; Skills
        </h2>
        <p className="text-xs text-[#B3B3B3]">
          Complete toolkit across backend automation, data, cloud, and stakeholder delivery
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((category) => (
          <div
            key={category.id}
            className="rounded-lg bg-[#181818] p-5 ring-1 ring-white/5 transition-colors hover:bg-[#282828]"
          >
            <div className="mb-3 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#1DB954]" />
              <h3 className="text-sm font-bold text-white">{category.title}</h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-[#121212] px-2.5 py-1 font-mono text-[11px] text-[#E5E5E5] ring-1 ring-white/10"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
