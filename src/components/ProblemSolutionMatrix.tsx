import React from 'react';
import { XCircle, CheckCircle2, AlertTriangle, ShieldCheck, Flame, Cpu } from 'lucide-react';

export const ProblemSolutionMatrix: React.FC = () => {
  const comparisonItems = [
    {
      problemTitle: 'Slack Alert Storms & On-Call Fatigue',
      problemDesc:
        'A single downstream outage fires 3,000+ alerts across 12 channels. On-call engineers scramble through notification fatigue without knowing which alert is the primary trigger.',
      solutionTitle: 'Unified Causality De-Duplication',
      solutionDesc:
        'PulseOps eBPF intelligence collapses thousands of collateral alerts into one deterministic causality incident ticket with clear blast-radius attribution.',
    },
    {
      problemTitle: 'Delayed Root-Cause Analysis (MTTR > 50 min)',
      problemDesc:
        'Triage involves manually grepping log streams via SSH, jumping across 4 separate APM tabs, and guessing whether the issue is database locking or network ingress.',
      solutionTitle: 'Autonomous Real-Time Topology Tracing',
      solutionDesc:
        'Live SVG dependency graphs trace packet degradation and socket latency at the kernel layer, surfacing the exact offending line and container in seconds.',
    },
    {
      problemTitle: 'Manual Ad-Hoc SSH Interventions',
      problemDesc:
        'DevOps leads SSH into production nodes to kill runaway processes, risking accidental data loss, configuration drift, and unlogged destructive commands.',
      solutionTitle: 'Zero-Downtime Automated Playbooks',
      solutionDesc:
        'Audited, pre-verified Kubernetes canary drain and rollback playbooks execute with one click or autonomously, preserving full audit compliance for SOC2.',
    },
    {
      problemTitle: 'Revenue Loss & Broken Customer SLAs',
      problemDesc:
        'Unchecked cascade failures take down checkout and authentication services, causing severe financial penalties and customer churn.',
      solutionTitle: 'Proactive Blast-Radius Circuit Breakers',
      solutionDesc:
        'Sheds non-essential traffic and shields primary datastores before cascade failures propagate, maintaining 99.998% availability.',
    },
  ];

  return (
    <section className="w-full py-16 px-4 sm:px-6 max-w-7xl mx-auto border-t border-[#CBD5E1]">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-[#0A231C] text-xs font-mono font-bold mb-3">
          <ShieldCheck className="w-3.5 h-3.5 text-[#059669]" />
          <span>PARADIGM SHIFT IN SRE OPS</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
          Fragmented Chaos vs. PulseOps Command
        </h2>
        <p className="text-sm sm:text-base text-[#475569] mt-2 font-normal">
          Why leading cloud infrastructure teams are replacing legacy fragmented monitoring tools with
          unified real-time incident command.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {/* Left Card: Fragmented Chaos Monitoring */}
        <div className="bg-[#FFF5F5] border border-[#FECACA] rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-3 pb-4 border-b border-red-200 mb-6">
            <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-red-950 font-['Outfit']">
                Fragmented Chaos Monitoring
              </h3>
              <p className="text-xs font-mono text-red-600">The Legacy SRE Burden</p>
            </div>
          </div>

          <div className="space-y-5">
            {comparisonItems.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-red-950 font-sans">{item.problemTitle}</h4>
                  <p className="text-xs text-red-800/80 mt-1 leading-relaxed">{item.problemDesc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Card: PulseOps Incident Command */}
        <div className="bg-[#0A231C] border border-[#1D4A3C] rounded-2xl p-6 sm:p-8 shadow-xl text-white relative overflow-hidden">
          <div className="flex items-center gap-3 pb-4 border-b border-[#1D4A3C] mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#10B981] text-[#0A231C] flex items-center justify-center font-bold">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-['Outfit']">
                PulseOps Incident Command
              </h3>
              <p className="text-xs font-mono text-[#34D399]">Autonomous Triage & Remediation</p>
            </div>
          </div>

          <div className="space-y-5">
            {comparisonItems.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#A7F3D0] font-sans">{item.solutionTitle}</h4>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{item.solutionDesc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
