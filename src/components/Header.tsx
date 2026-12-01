import React from 'react';
import { Activity, ShieldAlert, Zap, Terminal, ExternalLink, RefreshCw } from 'lucide-react';
import { HealthMetrics, IncidentType } from '../types';

interface HeaderProps {
  metrics: HealthMetrics;
  activeIncident: IncidentType;
  onNavigate: (sectionId: string) => void;
  onOpenAuditModal: () => void;
  onOpenQuickIncident: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  metrics,
  activeIncident,
  onNavigate,
  onOpenAuditModal,
  onOpenQuickIncident,
}) => {
  const isHealthy = activeIncident === null;

  return (
    <>
      {/* Top Cluster Health Bar */}
      <div className="w-full bg-[#071914] border-b border-[#143d31] text-xs py-1.5 px-4 font-mono text-[#94a3b8] flex flex-wrap items-center justify-between gap-2 z-50">
        <div className="flex items-center gap-3 overflow-x-auto whitespace-nowrap py-0.5">
          <div className="flex items-center gap-1.5 font-medium">
            <span
              className={`w-2 h-2 rounded-full ${
                isHealthy
                  ? 'bg-[#10B981] animate-pulse shadow-[0_0_8px_#10B981]'
                  : 'bg-[#EF4444] animate-ping shadow-[0_0_8px_#EF4444]'
              }`}
            />
            <span className={isHealthy ? 'text-[#10B981]' : 'text-[#EF4444] font-bold'}>
              {isHealthy ? 'CLUSTER STATUS: 99.998% UPTIME' : `INCIDENT ACTIVE: ${activeIncident}`}
            </span>
          </div>
          <span className="text-[#1D4A3C]">·</span>
          <div className="flex items-center gap-1">
            <span className="text-[#64748B]">PAGERDUTY SYNC:</span>
            <span className="text-[#34D399]">ACTIVE</span>
          </div>
          <span className="text-[#1D4A3C]">·</span>
          <div className="flex items-center gap-1">
            <span className="text-[#64748B]">LATENCY:</span>
            <span
              className={`font-semibold ${
                metrics.latencyMs > 500
                  ? 'text-[#EF4444]'
                  : metrics.latencyMs > 100
                  ? 'text-[#F59E0B]'
                  : 'text-[#34D399]'
              }`}
            >
              {Math.round(metrics.latencyMs)}MS
            </span>
          </div>
          <span className="text-[#1D4A3C]">·</span>
          <div className="flex items-center gap-1 hidden md:flex">
            <span className="text-[#64748B]">ERR RATE:</span>
            <span className={metrics.errorRate > 5 ? 'text-[#EF4444]' : 'text-[#34D399]'}>
              {metrics.errorRate.toFixed(2)}%
            </span>
          </div>
          <span className="text-[#1D4A3C] hidden md:inline">·</span>
          <div className="flex items-center gap-1 hidden lg:flex">
            <span className="text-[#64748B]">eBPF AGENTS:</span>
            <span className="text-[#34D399]">36/36 NODES</span>
          </div>
        </div>

        <div className="flex items-center gap-3 ml-auto text-[11px]">
          <button
            onClick={onOpenQuickIncident}
            className="flex items-center gap-1 text-[#EF4444] hover:text-[#f87171] transition-colors py-0.5 px-2 rounded bg-[#EF4444]/10 border border-[#EF4444]/30"
          >
            <ShieldAlert className="w-3 h-3" />
            <span>Report Outage</span>
          </button>
          <a
            href="https://wa.me/2349032486346?text=I%20am%20interested%20in%20DevOps%20Incident%20Command%20Platform"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#34D399] hover:underline flex items-center gap-1"
          >
            <span>On-Call SRE Chat</span>
            <ExternalLink className="w-2.5 h-2.5" />
          </a>
        </div>
      </div>

      {/* Floating Centered Frosted-Emerald Pill Navbar */}
      <header className="sticky top-4 z-40 px-4 sm:px-6 w-full max-w-7xl mx-auto mb-2">
        <div className="bg-[#0A231C]/92 backdrop-blur-md border border-[#1D4A3C] rounded-2xl shadow-[0_12px_40px_rgba(10,35,28,0.35)] px-4 sm:px-6 py-3 flex items-center justify-between transition-all">
          {/* Brand Logo */}
          <button
            onClick={() => onNavigate('hero')}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center text-[#0A231C] shadow-[0_0_15px_rgba(16,185,129,0.4)] group-hover:scale-105 transition-transform">
              <Activity className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-white font-extrabold tracking-tight text-lg font-['Outfit']">
                  PulseOps
                </span>
                <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-[#10B981]/15 text-[#34D399] border border-[#10B981]/30">
                  Command
                </span>
              </div>
              <p className="text-[10px] font-mono text-[#6ee7b7]/70 hidden sm:block">
                Infrastructure Triage Engine
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            <button
              onClick={() => onNavigate('command')}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200 hover:text-[#34D399] hover:bg-[#13382D] transition-colors flex items-center gap-1.5"
            >
              <Terminal className="w-3.5 h-3.5 text-[#10B981]" />
              Command Center
            </button>
            <button
              onClick={() => onNavigate('topology')}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200 hover:text-[#34D399] hover:bg-[#13382D] transition-colors flex items-center gap-1.5"
            >
              <Zap className="w-3.5 h-3.5 text-[#10B981]" />
              Topology
            </button>
            <button
              onClick={() => onNavigate('integrations')}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200 hover:text-[#34D399] hover:bg-[#13382D] transition-colors"
            >
              Integrations
            </button>
            <button
              onClick={() => onNavigate('calculator')}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200 hover:text-[#34D399] hover:bg-[#13382D] transition-colors"
            >
              SLA Calculator
            </button>
            <button
              onClick={() => onNavigate('pricing')}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200 hover:text-[#34D399] hover:bg-[#13382D] transition-colors"
            >
              Pricing
            </button>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => onNavigate('command')}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#10B981] to-[#059669] text-[#071a14] font-semibold text-xs sm:text-sm hover:shadow-[0_0_20px_rgba(16,185,129,0.5)] transition-all flex items-center gap-1.5 active:scale-95"
            >
              <Terminal className="w-4 h-4 stroke-[2.5]" />
              <span className="hidden xs:inline">Launch Triage Desk</span>
              <span className="xs:hidden">Triage</span>
            </button>
            <button
              onClick={onOpenAuditModal}
              className="hidden sm:flex px-3 py-2 rounded-xl bg-[#13382D] border border-[#1D4A3C] text-slate-200 hover:text-white hover:border-[#10B981]/50 text-xs font-medium transition-colors"
            >
              Audit Request
            </button>
          </div>
        </div>
      </header>
    </>
  );
};
