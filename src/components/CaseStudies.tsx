import React from 'react';
import { TrendingUp, Award, Clock, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export const CaseStudies: React.FC = () => {
  const cases = [
    {
      company: 'FinScale Digital Bank',
      industry: 'Fintech & Core Banking',
      scale: '140+ Microservices · 12,000 req/s',
      highlightMetric: '68% MTTR Reduction',
      submetric: '$1.4M downtime revenue protected during peak volume',
      quote:
        'PulseOps eBPF tracing caught a distributed PostgreSQL transaction deadlock in 14 seconds. Previously, our DBA team would have lost 40 minutes grepping connection logs.',
      author: 'Marcus Vance',
      role: 'VP of Platform Engineering',
      stack: ['Kubernetes', 'PostgreSQL Aurora', 'Envoy', 'AWS EKS'],
    },
    {
      company: 'CloudNova Global SaaS',
      industry: 'Enterprise Collaboration',
      scale: '18 Multi-Cloud Clusters · 4.8M MAU',
      highlightMetric: '99.998% Availability',
      submetric: 'Zero SLA breaches across 4 rolling quarters',
      quote:
        'The automated blast-radius circuit breaker is our safety net. During a recent bad deployment that caused an auth memory leak, PulseOps quarantined the canary pods autonomously.',
      author: 'Elena Rostova',
      role: 'Head of Reliability & Cloud Ops',
      stack: ['Google Cloud Anthos', 'Go', 'Redis Cluster', 'Terraform'],
    },
    {
      company: 'StreamFlow Video Mesh',
      industry: 'Media & Real-Time Streaming',
      scale: '850k Concurrent WebRTC Streams',
      highlightMetric: '4.2x Faster Triage',
      submetric: 'False alert noise reduced by 94.2%',
      quote:
        'Our engineers went from dreading on-call rotations to having clear, actionable root-cause causality graphs. It eliminated our Slack alert fatigue overnight.',
      author: 'David Chen',
      role: 'Staff Infrastructure Architect',
      stack: ['eBPF', 'Kafka Streams', 'Rust', 'Azure AKS'],
    },
  ];

  return (
    <section className="w-full py-16 px-4 sm:px-6 max-w-7xl mx-auto border-t border-[#CBD5E1]">
      <div className="max-w-3xl mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-[#0A231C] text-xs font-mono font-bold mb-3">
          <Award className="w-3.5 h-3.5 text-[#059669]" />
          <span>PROVEN PRODUCTION IMPACT</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
          SRE Case Studies & Performance Impact
        </h2>
        <p className="text-sm sm:text-base text-[#475569] mt-2 font-normal leading-relaxed">
          See how high-throughput cloud infrastructure leaders use PulseOps to protect their engineering
          reputations and maintain zero-downtime SLAs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {cases.map((item, idx) => (
          <div
            key={idx}
            className="bg-white border border-[#CBD5E1] rounded-2xl p-6 shadow-xs hover:border-[#10B981] hover:shadow-lg transition-all flex flex-col justify-between"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                <div>
                  <h3 className="font-bold text-base text-[#0F172A] font-['Outfit']">
                    {item.company}
                  </h3>
                  <span className="text-[11px] text-slate-500 font-mono">
                    {item.industry}
                  </span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                  {item.scale}
                </span>
              </div>

              {/* Highlight Metric Badge */}
              <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 mb-4">
                <span className="text-2xl font-extrabold font-mono text-[#0A231C] block">
                  {item.highlightMetric}
                </span>
                <span className="text-xs text-[#059669] font-medium block mt-0.5">
                  {item.submetric}
                </span>
              </div>

              {/* Quote */}
              <p className="text-xs text-[#475569] italic leading-relaxed mb-4">
                "{item.quote}"
              </p>
            </div>

            <div>
              {/* Author Info */}
              <div className="pt-3 border-t border-slate-100 mb-3 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-[#0F172A] block font-sans">
                    {item.author}
                  </span>
                  <span className="text-[10px] text-slate-500 block font-mono">
                    {item.role}
                  </span>
                </div>
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
              </div>

              {/* Tech Stack Chips */}
              <div className="flex flex-wrap gap-1">
                {item.stack.map((st, sIdx) => (
                  <span
                    key={sIdx}
                    className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200"
                  >
                    {st}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
