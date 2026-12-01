import React from 'react';
import { ECOSYSTEM_LOGOS } from '../data/mockData';
import { Layers, CheckCircle2 } from 'lucide-react';

export const EcosystemMarquee: React.FC = () => {
  // Duplicate for seamless infinite loop
  const duplicatedLogos = [...ECOSYSTEM_LOGOS, ...ECOSYSTEM_LOGOS];

  return (
    <section id="integrations" className="w-full py-10 bg-[#E8EEE5] border-y border-[#D6E0D2] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#059669]" />
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#0A231C]">
            Cloud Native Ecosystem & Telemetry Pipelines
          </h3>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-[#475569]">
          <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
          <span>Zero-Code OpenTelemetry & eBPF Collector Ingestion</span>
        </div>
      </div>

      {/* Infinite scrolling row */}
      <div className="relative w-full overflow-hidden flex">
        {/* Subtle edge fades */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#E8EEE5] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#E8EEE5] to-transparent z-10 pointer-events-none" />

        <div className="flex gap-4 animate-[marquee_35s_linear_infinite] whitespace-nowrap py-1">
          {duplicatedLogos.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/80 border border-[#CBD5E1] shadow-xs hover:border-[#10B981] hover:bg-white transition-all cursor-default group"
            >
              <div className="w-7 h-7 rounded-lg bg-[#0A231C] text-[#34D399] flex items-center justify-center font-mono font-bold text-xs group-hover:scale-105 transition-transform">
                {item.name.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-[#0F172A] font-['Outfit']">
                    {item.name}
                  </span>
                  <span className="text-[9px] font-mono uppercase px-1 py-0.2 rounded bg-[#10B981]/15 text-[#059669] border border-[#10B981]/25">
                    {item.status}
                  </span>
                </div>
                <p className="text-[10px] text-[#64748B] font-mono leading-none">
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
