import React, { useState } from 'react';
import { Target, GitFork, ShieldCheck, Network, Zap, CheckCircle2, ChevronRight, AlertOctagon } from 'lucide-react';

export const BlastRadiusShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'root_cause' | 'ebpf' | 'blast_radius'>('root_cause');

  return (
    <section id="topology" className="w-full py-16 px-4 sm:px-6 max-w-7xl mx-auto border-t border-[#CBD5E1]">
      <div className="max-w-3xl mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-[#0A231C] text-xs font-mono font-bold mb-3">
          <Target className="w-3.5 h-3.5 text-[#059669]" />
          <span>DEEP INFRASTRUCTURE OBSERVABILITY</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
          Topology Dependency & Blast-Radius Isolation
        </h2>
        <p className="text-sm sm:text-base text-[#475569] mt-2 font-normal leading-relaxed">
          Traditional APMs bombard on-call engineers with thousands of symptom alerts. PulseOps analyzes
          causality graph trees at the kernel layer, quarantining cascading failures before they reach customers.
        </p>
      </div>

      {/* Interactive Feature Tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Selector List */}
        <div className="lg:col-span-4 space-y-3">
          <button
            onClick={() => setActiveTab('root_cause')}
            className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer ${
              activeTab === 'root_cause'
                ? 'bg-[#0A231C] border-[#10B981] text-white shadow-lg'
                : 'bg-white border-[#CBD5E1] text-[#0F172A] hover:border-[#10B981]/50 hover:bg-[#F8FAFC]'
            }`}
          >
            <div className="flex items-center gap-3 mb-1.5">
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                  activeTab === 'root_cause' ? 'bg-[#10B981] text-[#0A231C]' : 'bg-[#E2E8F0] text-[#0F172A]'
                }`}
              >
                <Target className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Automated Root-Cause Detection</h4>
                <span
                  className={`text-[11px] font-mono ${
                    activeTab === 'root_cause' ? 'text-[#34D399]' : 'text-[#64748B]'
                  }`}
                >
                  Causality Graph Mining
                </span>
              </div>
            </div>
            <p
              className={`text-xs leading-relaxed ${
                activeTab === 'root_cause' ? 'text-slate-300' : 'text-[#64748B]'
              }`}
            >
              Automatically differentiates primary trigger events from thousands of downstream collateral timeouts.
            </p>
          </button>

          <button
            onClick={() => setActiveTab('ebpf')}
            className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer ${
              activeTab === 'ebpf'
                ? 'bg-[#0A231C] border-[#10B981] text-white shadow-lg'
                : 'bg-white border-[#CBD5E1] text-[#0F172A] hover:border-[#10B981]/50 hover:bg-[#F8FAFC]'
            }`}
          >
            <div className="flex items-center gap-3 mb-1.5">
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                  activeTab === 'ebpf' ? 'bg-[#10B981] text-[#0A231C]' : 'bg-[#E2E8F0] text-[#0F172A]'
                }`}
              >
                <Network className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Continuous eBPF Network Tracing</h4>
                <span
                  className={`text-[11px] font-mono ${
                    activeTab === 'ebpf' ? 'text-[#34D399]' : 'text-[#64748B]'
                  }`}
                >
                  Zero-Instrumentation Probes
                </span>
              </div>
            </div>
            <p
              className={`text-xs leading-relaxed ${
                activeTab === 'ebpf' ? 'text-slate-300' : 'text-[#64748B]'
              }`}
            >
              Inspect kernel TCP sockets and gRPC payloads without inserting invasive SDKs or restarting containers.
            </p>
          </button>

          <button
            onClick={() => setActiveTab('blast_radius')}
            className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer ${
              activeTab === 'blast_radius'
                ? 'bg-[#0A231C] border-[#10B981] text-white shadow-lg'
                : 'bg-white border-[#CBD5E1] text-[#0F172A] hover:border-[#10B981]/50 hover:bg-[#F8FAFC]'
            }`}
          >
            <div className="flex items-center gap-3 mb-1.5">
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                  activeTab === 'blast_radius' ? 'bg-[#10B981] text-[#0A231C]' : 'bg-[#E2E8F0] text-[#0F172A]'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Blast-Radius Isolation Algorithms</h4>
                <span
                  className={`text-[11px] font-mono ${
                    activeTab === 'blast_radius' ? 'text-[#34D399]' : 'text-[#64748B]'
                  }`}
                >
                  Autonomous Circuit Breakers
                </span>
              </div>
            </div>
            <p
              className={`text-xs leading-relaxed ${
                activeTab === 'blast_radius' ? 'text-slate-300' : 'text-[#64748B]'
              }`}
            >
              Dynamic traffic shedding and canary rollbacks isolate degraded microservices within 400ms.
            </p>
          </button>
        </div>

        {/* Right Dynamic Showcase Canvas */}
        <div className="lg:col-span-8 bg-[#0A231C] border border-[#1D4A3C] rounded-2xl p-6 shadow-xl text-white">
          {activeTab === 'root_cause' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#1D4A3C] pb-4">
                <div>
                  <h3 className="text-xl font-bold font-['Outfit']">
                    Causality Graph vs. Alert Storms
                  </h3>
                  <p className="text-xs font-mono text-[#6ee7b7]">
                    Algorithmic Root Cause Isolation Engine
                  </p>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#13382D] text-[#34D399] border border-[#1D4A3C]">
                  94.2% FALSE ALERT REDUCTION
                </span>
              </div>

              {/* Comparison visual cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#13382D]/70 border border-[#1D4A3C] rounded-xl p-4">
                  <div className="flex items-center gap-2 text-xs font-mono text-red-400 font-bold mb-3">
                    <AlertOctagon className="w-4 h-4 text-red-400" />
                    <span>WITHOUT PULSE_OPS (UNFILTERED)</span>
                  </div>
                  <div className="space-y-2 text-[11px] font-mono text-slate-300">
                    <div className="p-2 rounded bg-red-950/40 border border-red-900/50 text-red-300">
                      🚨 4,120 Slack notifications across 14 channels in 90 seconds
                    </div>
                    <div className="p-2 rounded bg-red-950/40 border border-red-900/50 text-red-300">
                      🚨 Engineers context switch between Grafana, Datadog & AWS Console
                    </div>
                    <div className="p-2 rounded bg-red-950/40 border border-red-900/50 text-red-300">
                      🚨 MTTR averages 54 minutes while team investigates symptom alerts
                    </div>
                  </div>
                </div>

                <div className="bg-[#0f2e24] border border-[#10B981]/50 rounded-xl p-4 shadow-[0_0_20px_rgba(16,185,129,0.15)]">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#34D399] font-bold mb-3">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    <span>WITH PULSE_OPS ROOT-CAUSE ENGINE</span>
                  </div>
                  <div className="space-y-2 text-[11px] font-mono text-slate-200">
                    <div className="p-2 rounded bg-[#13382D] border border-[#10B981]/40 text-[#A7F3D0]">
                      ⚡ Single prioritized incident ticket identifying exact memory leak
                    </div>
                    <div className="p-2 rounded bg-[#13382D] border border-[#10B981]/40 text-[#A7F3D0]">
                      ⚡ Pinpoints Pod <code className="text-[#34D399]">auth-svc-v2-7f9d86b</code> within 1.2 seconds
                    </div>
                    <div className="p-2 rounded bg-[#13382D] border border-[#10B981]/40 text-[#A7F3D0]">
                      ⚡ Automated canary drain triggered before P99 latency spikes
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#081a15] border border-[#143d31] flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                  <Zap className="w-4 h-4 text-[#10B981]" />
                  <span>Mean Time To Root-Cause (MTTRC) dropped from 48 minutes to 42 seconds.</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'ebpf' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#1D4A3C] pb-4">
                <div>
                  <h3 className="text-xl font-bold font-['Outfit']">
                    Kernel-Level eBPF Telemetry Architecture
                  </h3>
                  <p className="text-xs font-mono text-[#6ee7b7]">
                    0.2% CPU Overhead · 100% Zero Code Modifications
                  </p>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#13382D] text-[#34D399] border border-[#1D4A3C]">
                  LINUX KERNEL 5.4+
                </span>
              </div>

              <div className="p-4 rounded-xl bg-[#081a15] border border-[#143d31] font-mono text-xs space-y-2 text-slate-300">
                <div className="text-[#34D399]">// eBPF Socket Program Hook (Runtime Ingestion)</div>
                <div className="text-slate-400">SEC("kprobe/tcp_v4_connect")</div>
                <div>int trace_connect(struct pt_regs *ctx) &#123;</div>
                <div className="pl-4 text-emerald-300">
                  bpf_perf_event_output(ctx, &telemetry_map, BPF_F_CURRENT_CPU, &pkt, sizeof(pkt));
                </div>
                <div className="pl-4 text-slate-400">// Zero user-space context switches; instant payload metrics</div>
                <div>&#125;</div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-[#13382D]/70 border border-[#1D4A3C]">
                  <span className="text-slate-400 block text-[10px]">CPU OVERHEAD</span>
                  <span className="text-lg font-bold text-[#34D399]">&lt; 0.2%</span>
                  <span className="text-[10px] text-slate-300 block">Near zero compute hit</span>
                </div>
                <div className="p-3 rounded-xl bg-[#13382D]/70 border border-[#1D4A3C]">
                  <span className="text-slate-400 block text-[10px]">APPLICATION RESTART</span>
                  <span className="text-lg font-bold text-[#34D399]">0 Seconds</span>
                  <span className="text-[10px] text-slate-300 block">Hooks directly into kernel</span>
                </div>
                <div className="p-3 rounded-xl bg-[#13382D]/70 border border-[#1D4A3C]">
                  <span className="text-slate-400 block text-[10px]">PROTOCOL SUPPORT</span>
                  <span className="text-lg font-bold text-[#34D399]">gRPC, HTTP/2, SQL</span>
                  <span className="text-[10px] text-slate-300 block">Full protocol decoder</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'blast_radius' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#1D4A3C] pb-4">
                <div>
                  <h3 className="text-xl font-bold font-['Outfit']">
                    Blast-Radius Isolation & Shedding
                  </h3>
                  <p className="text-xs font-mono text-[#6ee7b7]">
                    Quarantines degraded pods before they poison the cluster
                  </p>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#13382D] text-[#34D399] border border-[#1D4A3C]">
                  AUTONOMOUS ACTION
                </span>
              </div>

              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#13382D]/80 border border-[#1D4A3C]">
                  <span className="w-5 h-5 rounded-full bg-[#10B981] text-[#0A231C] font-bold text-xs flex items-center justify-center shrink-0">
                    1
                  </span>
                  <div>
                    <span className="font-bold text-slate-100 block">
                      Autonomous Node Boundary Containment
                    </span>
                    <span className="text-slate-300 text-[11px]">
                      Sever corrupted TCP keep-alives to prevent thread contention from reaching Postgres or Redis.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#13382D]/80 border border-[#1D4A3C]">
                  <span className="w-5 h-5 rounded-full bg-[#10B981] text-[#0A231C] font-bold text-xs flex items-center justify-center shrink-0">
                    2
                  </span>
                  <div>
                    <span className="font-bold text-slate-100 block">
                      Dynamic Weighted Load Shedding
                    </span>
                    <span className="text-slate-300 text-[11px]">
                      Prioritize tier-1 checkout transactions while safely returning graceful degradation caches to read-only visitors.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#13382D]/80 border border-[#1D4A3C]">
                  <span className="w-5 h-5 rounded-full bg-[#10B981] text-[#0A231C] font-bold text-xs flex items-center justify-center shrink-0">
                    3
                  </span>
                  <div>
                    <span className="font-bold text-slate-100 block">
                      Auto-Remediation Rollback Triggers
                    </span>
                    <span className="text-slate-300 text-[11px]">
                      Executes pre-certified Kubernetes canary rollbacks without waiting for manual human approval.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
