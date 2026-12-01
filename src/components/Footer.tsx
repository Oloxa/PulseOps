import React, { useState, useEffect } from 'react';
import {
  Activity,
  Clock,
  ShieldCheck,
  ShieldAlert,
  Send,
  CheckCircle2,
  ExternalLink,
  MessageSquare,
  Globe,
  Radio,
} from 'lucide-react';
import { ActiveTab } from '../types';

interface FooterProps {
  onNavigateTab: (tab: ActiveTab) => void;
  onOpenQuickIncident: () => void;
  onSuccessToast?: (msg: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateTab,
  onOpenQuickIncident,
  onSuccessToast,
}) => {
  const [utcTime, setUtcTime] = useState<string>('');
  const [newsletterEmail, setNewsletterEmail] = useState<string>('');
  const [newsletterSuccess, setNewsletterSuccess] = useState<boolean>(false);

  // Live UTC Clock updater
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const iso = now.toISOString().split('T')[1].split('.')[0];
      setUtcTime(`${iso} UTC`);
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) return;
    setNewsletterSuccess(true);
    if (onSuccessToast) {
      onSuccessToast('Subscribed to PulseOps Incident Intelligence Dispatch!');
    }
  };

  return (
    <footer className="w-full bg-[#071914] text-white border-t border-[#143d31] pt-14 pb-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Asymmetric 3-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#143d31]">
          {/* Column 1 (5 cols): Brand, Live UTC Clock & System Health Matrix */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center text-[#0A231C]">
                <Activity className="w-4 h-4 stroke-[2.5]" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white font-['Outfit']">
                PulseOps Command
              </span>
            </div>

            <p className="text-xs text-slate-400 max-w-sm leading-relaxed font-sans">
              High-fidelity SRE incident command center enabling DevOps teams to simulate outages,
              trace live SVG dependencies, and orchestrate zero-downtime automated incident response.
            </p>

            {/* Live UTC Clock & Status Matrix Box */}
            <div className="p-4 rounded-xl bg-[#0A231C] border border-[#1D4A3C] space-y-2.5 max-w-sm font-mono text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 flex items-center gap-1.5 text-[11px]">
                  <Clock className="w-3.5 h-3.5 text-[#10B981]" />
                  SYSTEM TIME:
                </span>
                <span className="text-[#34D399] font-bold text-xs">{utcTime || '21:37:42 UTC'}</span>
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-[#143d31]">
                <span className="text-slate-400 flex items-center gap-1.5 text-[11px]">
                  <Radio className="w-3.5 h-3.5 text-[#10B981] animate-pulse" />
                  CLUSTER HEALTH:
                </span>
                <span className="text-[#10B981] font-bold text-[11px] flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                  OPERATIONAL (99.998%)
                </span>
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-[#143d31] text-[10px] text-slate-400">
                <span>PAGERDUTY INTEGRATION</span>
                <span className="text-[#34D399]">POLLING EVERY 500MS</span>
              </div>
            </div>

            {/* 1-Click Incident Reporting Drawer Button */}
            <div>
              <button
                onClick={onOpenQuickIncident}
                className="py-2.5 px-4 rounded-xl bg-[#EF4444]/15 border border-[#EF4444]/40 hover:bg-[#EF4444]/25 text-[#fca5a5] text-xs font-mono font-semibold transition-all flex items-center gap-2 cursor-pointer"
              >
                <ShieldAlert className="w-4 h-4 text-[#EF4444]" />
                <span>1-Click Incident Triage Escalation</span>
              </button>
            </div>
          </div>

          {/* Column 2 (3 cols): Architecture, Documentation & Legal Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#34D399]">
              Navigation & Specs
            </h4>
            <ul className="space-y-2 text-xs font-mono text-slate-300">
              <li>
                <button
                  onClick={() => onNavigateTab('command')}
                  className="hover:text-[#34D399] transition-colors flex items-center gap-1.5"
                >
                  <span>/command</span>
                  <span className="text-slate-500">— Command Center</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateTab('topology')}
                  className="hover:text-[#34D399] transition-colors flex items-center gap-1.5"
                >
                  <span>/topology</span>
                  <span className="text-slate-500">— SVG Dependency Mesh</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateTab('calculator')}
                  className="hover:text-[#34D399] transition-colors flex items-center gap-1.5"
                >
                  <span>/calculator</span>
                  <span className="text-slate-500">— SLA Downtime Loss</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateTab('docs')}
                  className="hover:text-[#34D399] transition-colors flex items-center gap-1.5 text-emerald-300"
                >
                  <span>/docs</span>
                  <span className="text-slate-500">— OpenTelemetry & eBPF</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateTab('status')}
                  className="hover:text-[#34D399] transition-colors flex items-center gap-1.5 text-emerald-300"
                >
                  <span>/status</span>
                  <span className="text-slate-500">— Global Node Uptime</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateTab('privacy')}
                  className="hover:text-[#34D399] transition-colors flex items-center gap-1.5 text-slate-400"
                >
                  <span>/privacy</span>
                  <span className="text-slate-500">— SOC2 Data Rules</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateTab('terms')}
                  className="hover:text-[#34D399] transition-colors flex items-center gap-1.5 text-slate-400"
                >
                  <span>/terms</span>
                  <span className="text-slate-500">— SLA Guarantee Protocols</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3 (4 cols): Direct External Connections & Incident Newsletter */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#34D399]">
              External SRE Channels & Dispatch
            </h4>

            {/* Direct WhatsApp chat link */}
            <a
              href="https://wa.me/2349032486346?text=I%20am%20interested%20in%20DevOps%20Incident%20Command%20Platform"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-[#13382D] border border-[#1D4A3C] hover:border-[#10B981] text-xs font-mono text-slate-200 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#10B981]" />
                <div>
                  <span className="font-bold block text-white">WhatsApp On-Call Lead</span>
                  <span className="text-[10px] text-slate-400">+234 903 248 6346 (Direct)</span>
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#34D399] transition-colors" />
            </a>

            {/* Social links */}
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              <a
                href="https://linkedin.com/company/pulseops"
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 rounded-lg bg-[#0A231C] border border-[#1D4A3C] text-slate-300 hover:text-white hover:border-[#10B981] transition-colors flex items-center gap-1"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
              <a
                href="https://x.com/pulseops_sre"
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 rounded-lg bg-[#0A231C] border border-[#1D4A3C] text-slate-300 hover:text-white hover:border-[#10B981] transition-colors flex items-center gap-1"
              >
                <span>X / Twitter</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
              <a
                href="https://github.com/pulseops"
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 rounded-lg bg-[#0A231C] border border-[#1D4A3C] text-slate-300 hover:text-white hover:border-[#10B981] transition-colors flex items-center gap-1"
              >
                <span>GitHub</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>

            {/* Incident Report Newsletter Signup */}
            <div className="pt-2">
              <span className="text-[11px] font-mono text-slate-400 block mb-1.5">
                Monthly SRE Post-Mortem & Outage Dispatch:
              </span>
              {newsletterSuccess ? (
                <div className="p-2 rounded-lg bg-[#13382D] border border-[#10B981]/40 text-[11px] font-mono text-[#34D399] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                  <span>Subscribed! Check your inbox for outage post-mortems.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletter} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="sre.lead@company.com"
                    className="w-full px-3 py-1.5 rounded-lg bg-[#0A231C] border border-[#1D4A3C] text-white text-xs font-mono placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#10B981]"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-lg bg-[#10B981] text-[#0A231C] text-xs font-mono font-bold hover:bg-[#34D399] transition-colors shrink-0 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Legal Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-slate-400 gap-2">
          <span>© 2026 PulseOps Inc. All rights reserved. Enterprise DevOps Incident Command.</span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#10B981]" />
            <span>eBPF Telemetry Core v4.2-kernel-ebpf</span>
          </span>
        </div>
      </div>
    </footer>
  );
};
