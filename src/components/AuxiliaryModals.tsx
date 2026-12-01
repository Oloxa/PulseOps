import React, { useState } from 'react';
import {
  X,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Shield,
  FileText,
  Activity,
  Server,
  Send,
  Loader2,
  Lock,
} from 'lucide-react';
import { ActiveTab } from '../types';

interface AuxiliaryModalsProps {
  currentModal: ActiveTab | 'quick_incident' | null;
  onClose: () => void;
  onTriggerSimulatedIncident: (type: 'MEM_LEAK' | 'LATENCY' | 'DEADLOCK' | 'DDOS') => void;
  onSuccessToast: (msg: string) => void;
}

export const AuxiliaryModals: React.FC<AuxiliaryModalsProps> = ({
  currentModal,
  onClose,
  onTriggerSimulatedIncident,
  onSuccessToast,
}) => {
  const [incidentTitle, setIncidentTitle] = useState('');
  const [incidentSeverity, setIncidentSeverity] = useState<'P0' | 'P1' | 'P2'>('P1');
  const [incidentService, setIncidentService] = useState('auth-svc-v2');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!currentModal || ['command', 'topology', 'integrations', 'calculator', 'pricing'].includes(currentModal)) {
    return null;
  }

  const handleReportIncident = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      onSuccessToast(`[${incidentSeverity}] Incident logged and paged to on-call team!`);
      onClose();
      // If P0 or P1, inject failure into simulator for immediate triage!
      if (incidentSeverity === 'P0') {
        onTriggerSimulatedIncident('DDOS');
      } else if (incidentSeverity === 'P1') {
        onTriggerSimulatedIncident('MEM_LEAK');
      }
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#0A231C] border border-[#1D4A3C] rounded-2xl w-full max-w-2xl text-white shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#1D4A3C] bg-[#071914]">
          <div className="flex items-center gap-2.5">
            {currentModal === 'docs' && <BookOpen className="w-5 h-5 text-[#10B981]" />}
            {currentModal === 'status' && <Activity className="w-5 h-5 text-[#10B981]" />}
            {currentModal === 'privacy' && <Lock className="w-5 h-5 text-[#10B981]" />}
            {currentModal === 'terms' && <FileText className="w-5 h-5 text-[#10B981]" />}
            {currentModal === 'quick_incident' && <AlertTriangle className="w-5 h-5 text-[#EF4444]" />}

            <h3 className="font-bold text-base font-['Outfit']">
              {currentModal === 'docs' && 'PulseOps SRE & eBPF Integration Manual (/docs)'}
              {currentModal === 'status' && 'Global System Uptime & Regional Health (/status)'}
              {currentModal === 'privacy' && 'SOC2 Data Handling & Telemetry Hygiene (/privacy)'}
              {currentModal === 'terms' && 'Terms of Service & SLA Guarantee Protocols (/terms)'}
              {currentModal === 'quick_incident' && '1-Click Incident Triage Escalation Drawer'}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-[#13382D] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Body */}
        <div className="p-6 max-h-[75vh] overflow-y-auto custom-terminal-scrollbar space-y-4 text-xs font-sans text-slate-300 leading-relaxed">
          {/* 1. DOCS MODAL */}
          {currentModal === 'docs' && (
            <div className="space-y-4">
              <p>
                PulseOps delivers turnkey infrastructure observability and automated triage by combining
                kernel-space eBPF network hooks with standard OpenTelemetry distributed tracing protocols.
              </p>

              <div className="p-4 rounded-xl bg-[#081a15] border border-[#143d31] font-mono text-[11px] space-y-2 text-slate-200">
                <div className="text-[#34D399] font-bold"># Step 1: Install PulseOps eBPF DaemonSet via Helm</div>
                <div className="text-slate-300">helm repo add pulseops https://charts.pulseops.io</div>
                <div className="text-slate-300">
                  helm install pulseops-agent pulseops/pulseops-ebpf \
                  <br />
                  &nbsp;&nbsp;--set clusterName="production-us-east-1" \
                  <br />
                  &nbsp;&nbsp;--set apiKey="sec_live_9482710492"
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#081a15] border border-[#143d31] font-mono text-[11px] space-y-2 text-slate-200">
                <div className="text-[#34D399] font-bold"># Step 2: Ingest OpenTelemetry Collector Metrics</div>
                <div className="text-slate-400">
                  receivers:
                  <br />
                  &nbsp;&nbsp;otlp:
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;protocols:
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;grpc: endpoint: 0.0.0.0:4317
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-2">
                <div className="p-3 rounded-lg bg-[#13382D] border border-[#1D4A3C]">
                  <span className="text-[#34D399] font-bold block">Zero Kernel Panics</span>
                  <span className="text-slate-400 text-[10px]">Verified eBPF safety verifier passes before probe attachment</span>
                </div>
                <div className="p-3 rounded-lg bg-[#13382D] border border-[#1D4A3C]">
                  <span className="text-[#34D399] font-bold block">Full Layer 7 Coverage</span>
                  <span className="text-slate-400 text-[10px]">HTTP/1.1, HTTP/2, gRPC, Kafka, Redis, PostgreSQL protocol decoders</span>
                </div>
              </div>
            </div>
          )}

          {/* 2. STATUS MODAL */}
          {currentModal === 'status' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#13382D] border border-[#10B981]/40 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="w-3 h-3 rounded-full bg-[#10B981] animate-pulse" />
                  <div>
                    <span className="font-bold text-sm text-white font-mono block">
                      ALL GLOBAL REGIONS OPERATIONAL
                    </span>
                    <span className="text-xs text-[#34D399]">Overall 90-day uptime: 99.998%</span>
                  </div>
                </div>
                <span className="text-xs font-mono text-slate-300">Updated: Just Now</span>
              </div>

              <div className="space-y-2 font-mono text-xs">
                {[
                  { region: 'us-east-1 (N. Virginia)', status: 'Operational', latency: '12ms', uptime: '100.0%' },
                  { region: 'us-west-2 (Oregon)', status: 'Operational', latency: '18ms', uptime: '99.999%' },
                  { region: 'eu-west-1 (Ireland)', status: 'Operational', latency: '14ms', uptime: '99.997%' },
                  { region: 'ap-southeast-1 (Singapore)', status: 'Operational', latency: '22ms', uptime: '99.998%' },
                  { region: 'sa-east-1 (São Paulo)', status: 'Operational', latency: '31ms', uptime: '99.995%' },
                ].map((reg, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#081a15] border border-[#143d31]"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                      <span className="text-slate-200">{reg.region}</span>
                    </div>
                    <div className="flex items-center gap-4 text-slate-400 text-[11px]">
                      <span>RTT: {reg.latency}</span>
                      <span className="text-[#34D399] font-bold">{reg.uptime}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 text-[11px] font-mono text-slate-400">
                Synthetic probe frequency: every 5 seconds from 42 edge PoPs.
              </div>
            </div>
          )}

          {/* 3. PRIVACY MODAL */}
          {currentModal === 'privacy' && (
            <div className="space-y-4">
              <h4 className="font-bold text-white text-sm">SOC2 Type II & Data Hygiene Policies</h4>
              <p>
                PulseOps follows strict zero-knowledge principles for user payloads.
                Our eBPF agent decodes socket headers for latency and error distribution, but redacts all
                sensitive fields at the kernel layer before transmission.
              </p>

              <div className="space-y-2 text-xs">
                <div className="p-3 rounded-lg bg-[#081a15] border border-[#143d31]">
                  <strong className="text-white block mb-0.5">1. Payload Stripping:</strong>
                  Tokens, passwords, credit card numbers, and authorization headers are replaced with SHA-256 HMAC fingerprints.
                </div>
                <div className="p-3 rounded-lg bg-[#081a15] border border-[#143d31]">
                  <strong className="text-white block mb-0.5">2. Storage Retention:</strong>
                  Detailed socket logs are retained according to tier guidelines (3 to 365 days) with automated cryptographic erasure.
                </div>
                <div className="p-3 rounded-lg bg-[#081a15] border border-[#143d31]">
                  <strong className="text-white block mb-0.5">3. Regulatory Audits:</strong>
                  Annual penetration testing and SOC2 Type II audits conducted by independent AICPA certified auditors.
                </div>
              </div>
            </div>
          )}

          {/* 4. TERMS MODAL */}
          {currentModal === 'terms' && (
            <div className="space-y-4">
              <h4 className="font-bold text-white text-sm">Service Level Agreement (SLA) Guarantee</h4>
              <p>
                PulseOps provides contractual financial commitments for service availability and incident notification
                response times.
              </p>

              <div className="space-y-2 text-xs font-mono">
                <div className="p-3 rounded-lg bg-[#081a15] border border-[#143d31] flex items-center justify-between">
                  <span>Platform Availability SLA</span>
                  <span className="text-[#34D399] font-bold">99.99% Monthly</span>
                </div>
                <div className="p-3 rounded-lg bg-[#081a15] border border-[#143d31] flex items-center justify-between">
                  <span>P0 Outage Acknowledgment Time</span>
                  <span className="text-[#34D399] font-bold">&lt; 15 Minutes</span>
                </div>
                <div className="p-3 rounded-lg bg-[#081a15] border border-[#143d31] flex items-center justify-between">
                  <span>Service Credit for SLA Breach</span>
                  <span className="text-[#34D399] font-bold">Up to 25% Monthly Fee</span>
                </div>
              </div>
            </div>
          )}

          {/* 5. 1-CLICK QUICK INCIDENT REPORTING DRAWER */}
          {currentModal === 'quick_incident' && (
            <form onSubmit={handleReportIncident} className="space-y-4">
              <p className="text-xs text-slate-300">
                Escalate an active production anomaly directly to your on-call SRE rotation and trigger
                immediate blast-radius topology tracing.
              </p>

              {/* Severity Selection */}
              <div>
                <label className="text-xs font-mono text-slate-300 block mb-1.5 font-bold">
                  Incident Severity Level:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setIncidentSeverity('P0')}
                    className={`py-2 px-3 rounded-xl border font-mono text-xs font-bold transition-all cursor-pointer ${
                      incidentSeverity === 'P0'
                        ? 'bg-red-500/20 border-red-500 text-red-300 shadow-[0_0_12px_rgba(239,68,68,0.4)]'
                        : 'bg-[#13382D] border-[#1D4A3C] text-slate-300 hover:border-red-400'
                    }`}
                  >
                    P0 — Critical Outage
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncidentSeverity('P1')}
                    className={`py-2 px-3 rounded-xl border font-mono text-xs font-bold transition-all cursor-pointer ${
                      incidentSeverity === 'P1'
                        ? 'bg-amber-500/20 border-amber-500 text-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.4)]'
                        : 'bg-[#13382D] border-[#1D4A3C] text-slate-300 hover:border-amber-400'
                    }`}
                  >
                    P1 — High Degradation
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncidentSeverity('P2')}
                    className={`py-2 px-3 rounded-xl border font-mono text-xs font-bold transition-all cursor-pointer ${
                      incidentSeverity === 'P2'
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.4)]'
                        : 'bg-[#13382D] border-[#1D4A3C] text-slate-300 hover:border-emerald-400'
                    }`}
                  >
                    P2 — Minor Anomaly
                  </button>
                </div>
              </div>

              {/* Service Selection */}
              <div>
                <label className="text-xs font-mono text-slate-300 block mb-1">
                  Target Service / Pod
                </label>
                <select
                  value={incidentService}
                  onChange={(e) => setIncidentService(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#071914] border border-[#1D4A3C] text-white text-xs font-mono focus:outline-none focus:ring-1 focus:ring-[#10B981] cursor-pointer"
                >
                  <option value="auth-svc-v2">auth-svc-v2 (Go Token Issuer)</option>
                  <option value="checkout-order-api">checkout-order-api (Rust Gateway)</option>
                  <option value="pg-primary-aurora">pg-primary-aurora (PostgreSQL Cluster)</option>
                  <option value="redis-cluster-cache">redis-cluster-cache (Redis 7.2)</option>
                  <option value="envoy-ingress-01">envoy-ingress-01 (Edge Gateway)</option>
                </select>
              </div>

              {/* Title / Description */}
              <div>
                <label className="text-xs font-mono text-slate-300 block mb-1">
                  Incident Summary / Anomaly Observations
                </label>
                <input
                  type="text"
                  required
                  value={incidentTitle}
                  onChange={(e) => setIncidentTitle(e.target.value)}
                  placeholder="e.g., Memory thrashing and 504 gateway timeouts on checkout service"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#071914] border border-[#1D4A3C] text-white text-xs font-mono placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#10B981]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#EF4444] to-[#DC2626] text-white font-mono font-bold text-xs uppercase tracking-wider hover:shadow-[0_0_15px_rgba(239,68,68,0.5)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Broadcasting to PagerDuty & Slack...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Dispatch Emergency Escalation</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
