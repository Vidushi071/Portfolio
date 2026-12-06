import React from 'react';
import { Award, Clock } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/spotifyData';

export const CertificationsSection: React.FC = () => {
  return (
    <section id="certifications" className="px-6 py-6 sm:px-8">
      <div className="mb-4">
        <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
          Certifications
        </h2>
        <p className="text-xs text-[#B3B3B3]">
          Cloud infrastructure &amp; enterprise AI credentials
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {CERTIFICATIONS.map((cert) => {
          const isCertified = cert.status === 'Certified';
          return (
            <div
              key={cert.id}
              className="flex flex-col justify-between rounded-lg bg-[#181818] p-5 ring-1 ring-white/5 transition-colors hover:bg-[#282828]"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[#B3B3B3]">{cert.issuer}</span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                      isCertified
                        ? 'bg-[#1DB954]/15 text-[#1DB954]'
                        : 'bg-amber-500/15 text-amber-400'
                    }`}
                  >
                    {isCertified ? (
                      <Award className="h-3 w-3" />
                    ) : (
                      <Clock className="h-3 w-3" />
                    )}
                    <span>{cert.status}</span>
                  </span>
                </div>

                <h3 className="text-sm font-bold leading-snug text-white">{cert.title}</h3>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
