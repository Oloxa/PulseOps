import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export const FaqAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does agentless eBPF installation work without restarting our containers?',
      a: 'PulseOps attaches lightweight eBPF (extended Berkeley Packet Filter) programs directly to the host Linux kernel socket layer via DaemonSet. Because eBPF runs in kernel space, it captures network TCP syscalls, HTTP/gRPC latency, and socket errors without requiring sidecars, bytecode injection, or pod restarts.',
    },
    {
      q: 'Is PulseOps compatible with existing OpenTelemetry collectors and Datadog agents?',
      a: 'Yes, 100%. PulseOps natively speaks OTLP (OpenTelemetry Protocol). You can either ingest metrics directly from your existing OpenTelemetry collectors or stream PulseOps high-resolution kernel traces out to Datadog, Prometheus, Grafana, and Splunk with zero format conversion.',
    },
    {
      q: 'How do automated canary rollback triggers interface with GitOps and ArgoCD?',
      a: 'When PulseOps detects an SLA breach, its auto-remediation engine sends signed, authenticated webhooks to your ArgoCD or Flux API. It can initiate automated canary traffic drain, rollback to the prior Git commit SHA, and annotate the deployment in Slack simultaneously.',
    },
    {
      q: 'Can remediation playbooks run in "Dry-Run" approval mode before automated execution?',
      a: 'Absolutely. By default, all remediation playbooks operate in "Supervised Triage Mode", generating the exact command line and blast-radius forecast for the on-call engineer to review and approve with 1 click. You can flip specific verified playbooks (e.g. pod drainage, cache purge) to fully autonomous mode whenever you are ready.',
    },
    {
      q: 'How does PulseOps guarantee zero PII and compliance with banking SOC2 standards?',
      a: 'All payload telemetry passes through an in-memory kernel scrubbing filter before being emitted. Headers such as Authorization, Cookie, Bearer tokens, and regex matches for credit cards or social security numbers are irrevocably stripped into cryptographic hashes.',
    },
    {
      q: 'What is the deployment timeline for an enterprise Kubernetes cluster?',
      a: 'Standard Helm chart installation takes less than 3 minutes across an entire EKS, GKE, or AKS cluster. Once the DaemonSet pods start, real-time SVG topology mapping begins populating in your dashboard within 30 seconds.',
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full py-16 px-4 sm:px-6 max-w-4xl mx-auto border-t border-[#CBD5E1]">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-[#0A231C] text-xs font-mono font-bold mb-3">
          <HelpCircle className="w-3.5 h-3.5 text-[#059669]" />
          <span>FREQUENTLY ASKED QUESTIONS</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
          Engineering & Architecture FAQ
        </h2>
        <p className="text-sm text-[#475569] mt-2 font-normal">
          Everything your DevOps and security teams need to know before instrumenting.
        </p>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;

          return (
            <div
              key={idx}
              className="bg-white border border-[#CBD5E1] rounded-2xl overflow-hidden transition-all shadow-xs"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-[#F8FAFC] transition-colors cursor-pointer"
              >
                <span className="font-bold text-sm sm:text-base text-[#0F172A] font-['Outfit']">
                  {faq.q}
                </span>
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isOpen ? 'bg-[#0A231C] text-[#34D399]' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#475569] leading-relaxed border-t border-slate-100">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
