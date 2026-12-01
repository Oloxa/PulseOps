import React, { useState } from 'react';
import { ShieldCheck, Send, CheckCircle2, AlertCircle, Loader2, Sparkles, Building2, Mail, Server } from 'lucide-react';
import { AuditFormData } from '../types';

interface AuditConsultationFormProps {
  onSuccessToast?: (msg: string) => void;
}

export const AuditConsultationForm: React.FC<AuditConsultationFormProps> = ({
  onSuccessToast,
}) => {
  const [formData, setFormData] = useState<AuditFormData>({
    fullName: '',
    workEmail: '',
    companyName: '',
    cloudProvider: 'AWS',
    clusterSize: '10-50 Nodes',
    incidentConcerns: '',
  });

  const [emailError, setEmailError] = useState<string>('');
  const [providerError, setProviderError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  // Corporate email validation regex against freemail
  const FREEMAIL_DOMAINS = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'icloud.com', 'aol.com'];

  const validateEmail = (email: string) => {
    if (!email || !email.includes('@')) {
      return 'Please provide a valid email address.';
    }
    const domain = email.split('@')[1]?.toLowerCase().trim();
    if (FREEMAIL_DOMAINS.includes(domain)) {
      return 'Please enter a corporate work email (freemail like @gmail.com is not accepted).';
    }
    return '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const emailErr = validateEmail(formData.workEmail);
    if (emailErr) {
      setEmailError(emailErr);
      return;
    }
    setEmailError('');

    if (!formData.cloudProvider) {
      setProviderError('Please select your primary cloud infrastructure provider.');
      return;
    }
    setProviderError('');

    setIsSubmitting(true);

    // Simulate cluster connection handshake
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      if (onSuccessToast) {
        onSuccessToast(
          'Audit Request Logged! An SRE Specialist will connect with your engineering team within 2 hours.'
        );
      }
    }, 1400);
  };

  return (
    <section id="audit" className="w-full py-16 px-4 sm:px-6 max-w-7xl mx-auto border-t border-[#CBD5E1]">
      <div className="bg-[#0A231C] border border-[#1D4A3C] rounded-3xl p-6 sm:p-10 shadow-2xl text-white relative overflow-hidden">
        {/* Ambient subtle light glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#10B981]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          {/* Left Description */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#13382D] border border-[#1D4A3C] text-[#34D399] text-xs font-mono font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
              <span>CUSTOM ARCHITECTURE AUDIT</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-['Outfit']">
              Request an SRE Infrastructure & SLA Audit
            </h2>

            <p className="text-sm text-slate-300 leading-relaxed">
              Our Staff Site Reliability Engineers will review your Kubernetes architecture,
              service dependency graph, and P99 latency bottlenecks to generate a personalized
              SLA preservation and blast-radius mitigation plan.
            </p>

            <div className="space-y-2.5 pt-2 text-xs font-mono text-[#A7F3D0]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                <span>Deep eBPF latency bottleneck diagnostic</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                <span>Zero-downtime canary rollback playbook audit</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                <span>Delivered within 2 hours under NDA</span>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 bg-[#13382D]/90 border border-[#1D4A3C] rounded-2xl p-6 sm:p-8 shadow-xl">
            {isSubmitted ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#10B981]/20 border border-[#10B981] text-[#34D399] flex items-center justify-center mx-auto animate-bounce">
                  <CheckCircle2 className="w-8 h-8 text-[#10B981]" />
                </div>
                <h3 className="text-2xl font-bold text-white font-['Outfit']">
                  Audit Request Logged!
                </h3>
                <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                  An SRE Specialist will connect with your engineering team within 2 hours.
                  We have prepared an eBPF cluster diagnostic probe for your infrastructure.
                </p>
                <div className="p-3.5 rounded-xl bg-[#0A231C] border border-[#1D4A3C] text-xs font-mono text-[#34D399] max-w-sm mx-auto">
                  TICKET ID: #AUDIT-{(Math.random() * 100000).toFixed(0)} · PRIORITY: HIGH
                </div>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 text-xs font-mono text-[#10B981] hover:underline cursor-pointer"
                >
                  Submit another consultation request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label className="text-xs font-mono text-slate-300 block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Alex Mercer"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A231C] border border-[#1D4A3C] text-white text-xs font-mono placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#10B981] transition-all"
                    />
                  </div>

                  {/* Company Name */}
                  <div>
                    <label className="text-xs font-mono text-slate-300 block mb-1">
                      Company / Organization *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      placeholder="FinTech Scale Corp"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A231C] border border-[#1D4A3C] text-white text-xs font-mono placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#10B981] transition-all"
                    />
                  </div>
                </div>

                {/* Work Email (Corporate check) */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-mono text-slate-300 block">
                      Corporate Work Email *
                    </label>
                    <span className="text-[10px] font-mono text-[#6ee7b7]">
                      No freemail (@gmail/@yahoo)
                    </span>
                  </div>
                  <input
                    type="email"
                    required
                    value={formData.workEmail}
                    onChange={(e) => {
                      setFormData({ ...formData, workEmail: e.target.value });
                      if (emailError) setEmailError('');
                    }}
                    placeholder="alex@fintechscale.com"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-[#0A231C] border text-white text-xs font-mono placeholder-slate-500 focus:outline-none transition-all ${
                      emailError
                        ? 'border-red-500 focus:ring-2 focus:ring-red-500'
                        : 'border-[#1D4A3C] focus:ring-2 focus:ring-[#10B981]'
                    }`}
                  />
                  {emailError && (
                    <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1 font-mono">
                      <AlertCircle className="w-3 h-3" />
                      {emailError}
                    </p>
                  )}
                </div>

                {/* Cloud Provider & Cluster Size */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono text-slate-300 block mb-1">
                      Primary Cloud Provider *
                    </label>
                    <select
                      value={formData.cloudProvider}
                      onChange={(e) => setFormData({ ...formData, cloudProvider: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A231C] border border-[#1D4A3C] text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#10B981] transition-all cursor-pointer"
                    >
                      <option value="AWS">Amazon Web Services (EKS)</option>
                      <option value="GCP">Google Cloud (GKE / Anthos)</option>
                      <option value="Azure">Microsoft Azure (AKS)</option>
                      <option value="Multi-Cloud">Multi-Cloud Hybrid</option>
                      <option value="Bare-Metal">On-Premises Bare-Metal K8s</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-mono text-slate-300 block mb-1">
                      Cluster Node Scale
                    </label>
                    <select
                      value={formData.clusterSize}
                      onChange={(e) => setFormData({ ...formData, clusterSize: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A231C] border border-[#1D4A3C] text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#10B981] transition-all cursor-pointer"
                    >
                      <option value="1-10 Nodes">1 - 10 Nodes (&lt; 20 Microservices)</option>
                      <option value="10-50 Nodes">10 - 50 Nodes (Scale)</option>
                      <option value="50-250 Nodes">50 - 250 Nodes (Enterprise)</option>
                      <option value="250+ Nodes">250+ Nodes (Hyperscale)</option>
                    </select>
                  </div>
                </div>

                {/* Incident Concerns */}
                <div>
                  <label className="text-xs font-mono text-slate-300 block mb-1">
                    Primary Outage or Incident Concern (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={formData.incidentConcerns}
                    onChange={(e) => setFormData({ ...formData, incidentConcerns: e.target.value })}
                    placeholder="e.g., P99 latency spikes during checkout flash sales, memory leaks in auth cluster..."
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0A231C] border border-[#1D4A3C] text-white text-xs font-mono placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#10B981] transition-all"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#10B981] to-[#059669] text-[#0A231C] font-mono font-bold text-xs uppercase tracking-wider hover:shadow-[0_0_20px_rgba(16,185,129,0.5)] transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 disabled:opacity-75"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Connecting to Cluster...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Request Infrastructure Audit</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
