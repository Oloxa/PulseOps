import React from 'react';
import { ShieldCheck, Lock, Key, Users, EyeOff, Server, FileText } from 'lucide-react';

export const SecurityCompliance: React.FC = () => {
  const securityFeatures = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#10B981]" />,
      title: 'SOC 2 Type II Certified',
      description:
        'Continuous automated compliance verification with annual AICPA audits covering security, confidentiality, and availability.',
      badge: 'Certified',
    },
    {
      icon: <FileText className="w-5 h-5 text-[#10B981]" />,
      title: 'ISO 27001 & GDPR Compliant',
      description:
        'Full adherence to global information security management systems with rigorous European data residency controls.',
      badge: 'Audited',
    },
    {
      icon: <Users className="w-5 h-5 text-[#10B981]" />,
      title: 'Granular RBAC & Audit Trails',
      description:
        'Multi-role access delegation (SRE Commander, Triage Analyst, Auditor). Every command execution is cryptographically signed.',
      badge: 'Enforced',
    },
    {
      icon: <Key className="w-5 h-5 text-[#10B981]" />,
      title: 'Enterprise SAML 2.0 & OIDC SSO',
      description:
        'Seamless integration with Okta, Azure Active Directory, Google Workspace, PingIdentity, and OneLogin with SCIM provisioning.',
      badge: 'Supported',
    },
    {
      icon: <EyeOff className="w-5 h-5 text-[#10B981]" />,
      title: 'Zero-Log Payload Obfuscation',
      description:
        'Kernel eBPF filters sanitize and redact Authorization headers, JWT tokens, credit card tokens, and PII before payload transit.',
      badge: 'Zero-PII',
    },
    {
      icon: <Server className="w-5 h-5 text-[#10B981]" />,
      title: 'Air-Gapped & Sovereign Deployments',
      description:
        'Deploy PulseOps Control Plane in AWS GovCloud, isolated VPC peering, or on-premises Kubernetes with zero outbound phone-home.',
      badge: 'Isolated',
    },
  ];

  return (
    <section className="w-full py-16 px-4 sm:px-6 max-w-7xl mx-auto border-t border-[#CBD5E1]">
      <div className="max-w-3xl mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-[#0A231C] text-xs font-mono font-bold mb-3">
          <Lock className="w-3.5 h-3.5 text-[#059669]" />
          <span>ENTERPRISE HARDENING</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
          Enterprise Security & Zero-Trust Architecture
        </h2>
        <p className="text-sm sm:text-base text-[#475569] mt-2 font-normal leading-relaxed">
          Engineered for regulated banking, defense, healthcare, and enterprise multi-cloud environments.
          We never store application credentials or unredacted customer data.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {securityFeatures.map((feat, idx) => (
          <div
            key={idx}
            className="bg-white border border-[#CBD5E1] rounded-2xl p-6 shadow-xs hover:border-[#10B981] hover:shadow-md transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#0A231C] text-[#34D399] flex items-center justify-center group-hover:scale-105 transition-transform">
                {feat.icon}
              </div>
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-50 text-[#059669] border border-emerald-200 font-semibold">
                {feat.badge}
              </span>
            </div>
            <h3 className="text-base font-bold text-[#0F172A] mb-2 font-['Outfit']">
              {feat.title}
            </h3>
            <p className="text-xs text-[#475569] leading-relaxed">
              {feat.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
