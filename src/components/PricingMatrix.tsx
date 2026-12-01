import React, { useState } from 'react';
import { Check, Zap, Shield, Sparkles, ArrowRight } from 'lucide-react';

interface PricingMatrixProps {
  onOpenAuditModal: () => void;
  onOpenSandboxDesk: () => void;
}

export const PricingMatrix: React.FC<PricingMatrixProps> = ({
  onOpenAuditModal,
  onOpenSandboxDesk,
}) => {
  const [isAnnual, setIsAnnual] = useState<boolean>(true);

  const plans = [
    {
      name: 'Developer Sandbox',
      tagline: 'Ideal for local Docker & single-node testing',
      priceMonthly: 0,
      priceAnnual: 0,
      badge: 'Free Forever',
      cta: 'Launch Free Sandbox',
      isPopular: false,
      onClick: onOpenSandboxDesk,
      features: [
        'Up to 3 Kubernetes Nodes / eBPF Probes',
        'Real-Time SVG Topology Dependency Map',
        'Standard Chaos Injection (Memory Leak, Latency)',
        '3-Day Telemetry & Log Retention',
        'Community Discord & GitHub Support',
      ],
    },
    {
      name: 'Scale Engineering',
      tagline: 'For fast-growing cloud teams running production EKS/GKE',
      priceMonthly: 299,
      priceAnnual: 239, // 20% off
      badge: 'Most Popular',
      cta: 'Deploy Scale Cluster',
      isPopular: true,
      onClick: onOpenAuditModal,
      features: [
        'Up to 50 Microservices & Kubernetes Nodes',
        'Continuous eBPF Kernel Tracing (0.2% overhead)',
        'Automated Blast-Radius Circuit Breakers',
        'Zero-Downtime Canary Rollback Playbooks',
        '30-Day High-Resolution Log Retention',
        'PagerDuty, Datadog & Slack Bi-Directional Sync',
        'Standard 99.9% Uptime Platform SLA',
      ],
    },
    {
      name: 'Enterprise Command',
      tagline: 'For multi-cloud organizations with stringent compliance',
      priceMonthly: 899,
      priceAnnual: 719,
      badge: 'Dedicated SRE',
      cta: 'Schedule Consultation',
      isPopular: false,
      onClick: onOpenAuditModal,
      features: [
        'Unlimited Nodes, Microservices & Regions',
        'Air-Gapped & VPC On-Premises Deployment Options',
        'Autonomous AI Root-Cause Diagnostic Engine',
        'Custom Canary Remediation Webhooks',
        '365-Day Audited Telemetry Retention',
        'SAML 2.0 / Okta SSO & Fine-Grained RBAC',
        'Dedicated SRE Technical Account Manager',
        'Guaranteed 15-Minute Critical Incident P1 SLA',
      ],
    },
  ];

  return (
    <section id="pricing" className="w-full py-16 px-4 sm:px-6 max-w-7xl mx-auto border-t border-[#CBD5E1]">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-[#0A231C] text-xs font-mono font-bold mb-3">
          <Zap className="w-3.5 h-3.5 text-[#059669]" />
          <span>TRANSPARENT CLOUD PRICING</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
          Simple, Predictable Infrastructure Pricing
        </h2>
        <p className="text-sm sm:text-base text-[#475569] mt-2 font-normal">
          No hidden surge fees for metric cardinality or ingestion spikes. Scale your incident command
          with confidence.
        </p>

        {/* Annual Toggle Switch */}
        <div className="flex items-center justify-center gap-3 mt-8">
          <span
            className={`text-xs font-mono font-semibold ${
              !isAnnual ? 'text-[#0F172A]' : 'text-slate-400'
            }`}
          >
            Monthly Billing
          </span>
          <button
            onClick={() => setIsAnnual(!isAnnual)}
            className="w-13 h-7 rounded-full bg-[#0A231C] p-1 relative transition-colors cursor-pointer"
            aria-label="Toggle annual billing"
          >
            <div
              className={`w-5 h-5 rounded-full bg-[#10B981] transition-transform shadow-xs ${
                isAnnual ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
          <div className="flex items-center gap-1.5">
            <span
              className={`text-xs font-mono font-semibold ${
                isAnnual ? 'text-[#0F172A]' : 'text-slate-400'
              }`}
            >
              Annual Billing
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#10B981]/20 text-[#059669] border border-[#10B981]/40 font-bold">
              Save 20%
            </span>
          </div>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {plans.map((plan, idx) => {
          const price = isAnnual ? plan.priceAnnual : plan.priceMonthly;

          return (
            <div
              key={idx}
              className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all relative ${
                plan.isPopular
                  ? 'bg-[#0A231C] border-2 border-[#10B981] text-white shadow-2xl scale-[1.02]'
                  : 'bg-white border border-[#CBD5E1] text-[#0F172A] shadow-xs hover:border-[#10B981]/60'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#10B981] text-[#0A231C] text-[10px] font-mono font-bold uppercase tracking-wider shadow-md">
                  Most Popular for EKS & GKE
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3
                    className={`text-xl font-bold font-['Outfit'] ${
                      plan.isPopular ? 'text-white' : 'text-[#0F172A]'
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <span
                    className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-semibold ${
                      plan.isPopular
                        ? 'bg-[#13382D] text-[#34D399] border border-[#1D4A3C]'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {plan.badge}
                  </span>
                </div>

                <p
                  className={`text-xs mb-6 min-h-[36px] ${
                    plan.isPopular ? 'text-slate-300' : 'text-[#64748B]'
                  }`}
                >
                  {plan.tagline}
                </p>

                {/* Price block */}
                <div className="flex items-baseline gap-1 mb-6 pb-6 border-b border-slate-200 dark:border-[#1D4A3C]">
                  <span className="text-4xl font-extrabold font-mono tracking-tight">
                    ${price}
                  </span>
                  <span
                    className={`text-xs font-mono ${
                      plan.isPopular ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    / month {isAnnual && price > 0 ? '(billed annually)' : ''}
                  </span>
                </div>

                {/* Features checklist */}
                <div className="space-y-3 mb-8">
                  <span
                    className={`text-[11px] font-mono font-bold uppercase tracking-wider block ${
                      plan.isPopular ? 'text-[#34D399]' : 'text-slate-500'
                    }`}
                  >
                    WHAT'S INCLUDED:
                  </span>
                  {plan.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5 text-xs">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          plan.isPopular ? 'text-[#10B981]' : 'text-[#059669]'
                        }`}
                      />
                      <span
                        className={plan.isPopular ? 'text-slate-200' : 'text-[#334155]'}
                      >
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action CTA */}
              <button
                onClick={plan.onClick}
                className={`w-full py-3 px-4 rounded-xl text-xs font-mono font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  plan.isPopular
                    ? 'bg-gradient-to-r from-[#10B981] to-[#059669] text-[#0A231C] hover:shadow-[0_0_20px_rgba(16,185,129,0.5)]'
                    : 'bg-[#0A231C] text-white hover:bg-[#13382D]'
                }`}
              >
                <span>{plan.cta}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};
