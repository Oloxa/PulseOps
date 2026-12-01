import React from 'react';
import { ArrowRight, ShieldCheck, Cpu, Terminal, Zap, Radio, CheckCircle2 } from 'lucide-react';
import { HealthMetrics, IncidentType } from '../types';

interface HeroSectionProps {
  metrics: HealthMetrics;
  activeIncident: IncidentType;
  onLaunchSimulator: () => void;
  onOpenConsultation: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  metrics,
  activeIncident,
  onLaunchSimulator,
  onOpenConsultation,
}) => {
  return (
    <section id="hero" className="w-full pt-6 pb-16 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="text-center max-w-4xl mx-auto mb-12">
        {/* Signal pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#13382D]/10 border border-[#1D4A3C]/30 text-[#0A231C] text-xs font-mono mb-6">
          <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
          <span className="font-semibold text-[#0A231C]">PULSE_OPS KERNEL v4.2</span>
          <span className="text-[#059669]">·</span>
          <span>Continuous eBPF Zero-Downtime Triage</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F172A] tracking-tight leading-[1.08] mb-6">
          COMMAND YOUR INFRASTRUCTURE{' '}
          <span className="bg-gradient-to-r from-[#0A231C] via-[#059669] to-[#10B981] bg-clip-text text-transparent underline decoration-[#10B981]/40 decoration-wavy decoration-2">
            IN REAL TIME.
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-[#475569] max-w-2xl mx-auto mb-8 font-normal leading-relaxed">
          Simulate service degradation, trace multi-cloud topology dependencies,
          and triage production incidents before SLAs break.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <button
            onClick={onLaunchSimulator}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#0A231C] text-white hover:bg-[#13382D] text-sm font-semibold transition-all shadow-lg hover:shadow-[0_10px_25px_rgba(10,35,28,0.25)] flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>Launch Interactive Triage Simulator</span>
            <ArrowRight className="w-4 h-4 text-[#10B981] group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={onOpenConsultation}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white border border-[#CBD5E1] text-[#0F172A] hover:border-[#10B981] hover:bg-[#F8FAFC] text-sm font-medium transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 text-[#059669]" />
            <span>Schedule SRE Consultation</span>
          </button>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-xs font-mono text-[#64748B]">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
            <span>Agentless eBPF Tracing</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
            <span>SOC2 Type II & ISO 27001 Certified</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
            <span>&lt;15ms Global Ingestion</span>
          </div>
        </div>
      </div>

      {/* Hero Visual Preview Card: Layered interactive preview */}
      <div className="relative mx-auto rounded-2xl bg-[#0A231C] p-3 sm:p-5 border border-[#1D4A3C] shadow-[0_25px_60px_rgba(10,35,28,0.35)] overflow-hidden">
        {/* Subtle grid pattern background */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(#34D399 1px, transparent 1px), radial-gradient(#10B981 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            backgroundPosition: '0 0, 12px 12px',
          }}
        />

        {/* Window Chrome */}
        <div className="flex items-center justify-between border-b border-[#1D4A3C] pb-3 mb-4 text-xs font-mono text-[#6ee7b7]/80">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
            </div>
            <span className="text-[#34D399] font-medium ml-2">
              cluster-us-east-1 // pulseops-control-plane
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1 text-[11px] text-[#A7F3D0]">
              <Radio className="w-3 h-3 text-[#10B981] animate-pulse" />
              LIVE TELEMETRY
            </span>
            <span className="hidden sm:inline text-slate-400">SYNC RATE: 200MS</span>
          </div>
        </div>

        {/* Hero Preview Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Quick Metrics Bar */}
          <div className="lg:col-span-4 space-y-3">
            <div className="bg-[#13382D]/80 border border-[#1D4A3C] rounded-xl p-3.5">
              <div className="flex items-center justify-between text-xs font-mono text-slate-300 mb-1">
                <span className="flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-[#10B981]" />
                  CLUSTER CPU LOAD
                </span>
                <span className="text-[#34D399] font-bold">{Math.round(metrics.cpuLoad)}%</span>
              </div>
              <div className="w-full bg-[#081a15] rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 rounded-full ${
                    metrics.cpuLoad > 80
                      ? 'bg-[#EF4444]'
                      : metrics.cpuLoad > 50
                      ? 'bg-[#F59E0B]'
                      : 'bg-[#10B981]'
                  }`}
                  style={{ width: `${metrics.cpuLoad}%` }}
                />
              </div>
            </div>

            <div className="bg-[#13382D]/80 border border-[#1D4A3C] rounded-xl p-3.5">
              <div className="flex items-center justify-between text-xs font-mono text-slate-300 mb-1">
                <span className="flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#34D399]" />
                  CLUSTER MEMORY
                </span>
                <span className="text-[#34D399] font-bold">{Math.round(metrics.memoryUsage)}%</span>
              </div>
              <div className="w-full bg-[#081a15] rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 rounded-full ${
                    metrics.memoryUsage > 85
                      ? 'bg-[#EF4444]'
                      : metrics.memoryUsage > 60
                      ? 'bg-[#F59E0B]'
                      : 'bg-[#10B981]'
                  }`}
                  style={{ width: `${metrics.memoryUsage}%` }}
                />
              </div>
            </div>

            <div className="bg-[#13382D]/80 border border-[#1D4A3C] rounded-xl p-3.5 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-mono text-slate-300 block">P99 API LATENCY</span>
                <span
                  className={`text-xl font-mono font-bold ${
                    metrics.latencyMs > 500
                      ? 'text-[#EF4444]'
                      : metrics.latencyMs > 100
                      ? 'text-[#F59E0B]'
                      : 'text-[#34D399]'
                  }`}
                >
                  {Math.round(metrics.latencyMs)} ms
                </span>
              </div>
              <div className="text-right">
                <span className="text-[11px] font-mono text-slate-300 block">HTTP ERROR RATE</span>
                <span
                  className={`text-xl font-mono font-bold ${
                    metrics.errorRate > 5 ? 'text-[#EF4444]' : 'text-[#34D399]'
                  }`}
                >
                  {metrics.errorRate.toFixed(2)}%
                </span>
              </div>
            </div>

            {/* Status notification banner */}
            <div
              className={`p-3 rounded-xl border text-xs font-mono flex items-start gap-2 ${
                activeIncident
                  ? 'bg-[#EF4444]/15 border-[#EF4444]/40 text-[#fca5a5]'
                  : 'bg-[#10B981]/15 border-[#10B981]/30 text-[#86efac]'
              }`}
            >
              <span className="mt-0.5">●</span>
              <div>
                <span className="font-bold block">
                  {activeIncident ? `ACTIVE FAILURE: ${activeIncident}` : 'CLUSTER HEALTH: OPTIMAL'}
                </span>
                <span className="text-[11px] text-slate-300 opacity-90">
                  {activeIncident
                    ? 'Automated remediation playbooks standby in triage command.'
                    : 'All 6 microservices passing eBPF synthetic probes.'}
                </span>
              </div>
            </div>
          </div>

          {/* Mini Topology Visualizer Preview */}
          <div className="lg:col-span-8 bg-[#081a15] rounded-xl border border-[#1D4A3C] p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs font-mono text-slate-300 border-b border-[#143d31] pb-2 mb-3">
              <span className="text-[#34D399] flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-[#10B981]" />
                ACTIVE TOPOLOGY GRAPH & eBPF FLOW
              </span>
              <span className="text-slate-400 text-[11px]">AUTONOMOUS MESH</span>
            </div>

            {/* SVG Interactive Topology Preview */}
            <div className="h-44 sm:h-52 w-full flex items-center justify-center relative overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 500 180">
                <defs>
                  <linearGradient id="heroGradientFlow" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#10B981" />
                    <stop offset="100%" stopColor="#34D399" />
                  </linearGradient>
                </defs>

                {/* Connection lines */}
                <path
                  d="M 60 90 C 130 90, 130 45, 200 45"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="2"
                  className="animate-packet-flow"
                />
                <path
                  d="M 60 90 C 130 90, 130 135, 200 135"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="2"
                  className="animate-packet-flow"
                />
                <path
                  d="M 200 45 C 270 45, 270 45, 340 45"
                  fill="none"
                  stroke={activeIncident === 'MEM_LEAK' ? '#EF4444' : '#10B981'}
                  strokeWidth="2"
                  className={activeIncident === 'MEM_LEAK' ? 'animate-packet-flow-critical' : 'animate-packet-flow'}
                />
                <path
                  d="M 200 135 C 270 135, 270 135, 340 135"
                  fill="none"
                  stroke={activeIncident === 'DEADLOCK' ? '#EF4444' : '#10B981'}
                  strokeWidth="2"
                  className={activeIncident === 'DEADLOCK' ? 'animate-packet-flow-critical' : 'animate-packet-flow'}
                />
                <path
                  d="M 340 45 C 410 45, 410 90, 450 90"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="2"
                  className="animate-packet-flow"
                />
                <path
                  d="M 340 135 C 410 135, 410 90, 450 90"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="2"
                  className="animate-packet-flow"
                />

                {/* Nodes */}
                {/* Node 1: Ingress */}
                <g transform="translate(60, 90)">
                  <circle
                    r="20"
                    fill="#0A231C"
                    stroke={activeIncident === 'DDOS' || activeIncident === 'LATENCY' ? '#EF4444' : '#10B981'}
                    strokeWidth="2.5"
                  />
                  <circle r="6" fill="#10B981" />
                  <text y="32" fill="#E2E8F0" fontSize="9" textAnchor="middle" fontFamily="monospace">
                    Ingress L7
                  </text>
                </g>

                {/* Node 2: Auth */}
                <g transform="translate(200, 45)">
                  <circle
                    r="18"
                    fill="#0A231C"
                    stroke={activeIncident === 'MEM_LEAK' ? '#EF4444' : '#10B981'}
                    strokeWidth="2"
                  />
                  <circle r="5" fill={activeIncident === 'MEM_LEAK' ? '#EF4444' : '#34D399'} />
                  <text y="28" fill="#E2E8F0" fontSize="9" textAnchor="middle" fontFamily="monospace">
                    Auth Go
                  </text>
                </g>

                {/* Node 3: Checkout */}
                <g transform="translate(200, 135)">
                  <circle
                    r="18"
                    fill="#0A231C"
                    stroke={activeIncident === 'LATENCY' || activeIncident === 'DEADLOCK' ? '#EF4444' : '#10B981'}
                    strokeWidth="2"
                  />
                  <circle r="5" fill="#34D399" />
                  <text y="28" fill="#E2E8F0" fontSize="9" textAnchor="middle" fontFamily="monospace">
                    Checkout Rust
                  </text>
                </g>

                {/* Node 4: Redis Cache */}
                <g transform="translate(340, 45)">
                  <circle
                    r="18"
                    fill="#0A231C"
                    stroke={activeIncident === 'MEM_LEAK' ? '#EF4444' : '#10B981'}
                    strokeWidth="2"
                  />
                  <circle r="5" fill={activeIncident === 'MEM_LEAK' ? '#EF4444' : '#34D399'} />
                  <text y="28" fill="#E2E8F0" fontSize="9" textAnchor="middle" fontFamily="monospace">
                    Redis 7.2
                  </text>
                </g>

                {/* Node 5: Postgres DB */}
                <g transform="translate(340, 135)">
                  <circle
                    r="18"
                    fill="#0A231C"
                    stroke={activeIncident === 'DEADLOCK' ? '#EF4444' : '#10B981'}
                    strokeWidth="2"
                  />
                  <circle r="5" fill={activeIncident === 'DEADLOCK' ? '#EF4444' : '#34D399'} />
                  <text y="28" fill="#E2E8F0" fontSize="9" textAnchor="middle" fontFamily="monospace">
                    PostgreSQL
                  </text>
                </g>

                {/* Node 6: Worker */}
                <g transform="translate(450, 90)">
                  <circle r="18" fill="#0A231C" stroke="#10B981" strokeWidth="2" />
                  <circle r="5" fill="#34D399" />
                  <text y="28" fill="#E2E8F0" fontSize="9" textAnchor="middle" fontFamily="monospace">
                    Kafka Workers
                  </text>
                </g>
              </svg>
            </div>

            {/* Quick action bar */}
            <div className="flex flex-wrap items-center justify-between pt-2 border-t border-[#143d31] gap-2">
              <span className="text-[11px] font-mono text-slate-400">
                Click "Launch Triage Desk" to inject live memory leaks or DDoS surges.
              </span>
              <button
                onClick={onLaunchSimulator}
                className="text-xs font-mono font-semibold text-[#10B981] hover:text-[#34D399] flex items-center gap-1 cursor-pointer"
              >
                <span>OPEN FULL TRIAGE DESK</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
