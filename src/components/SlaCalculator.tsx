import React, { useState } from 'react';
import { Calculator, DollarSign, Clock, Users, ArrowRight, ShieldAlert, Check, Copy } from 'lucide-react';

export const SlaCalculator: React.FC = () => {
  const [mau, setMau] = useState<number>(250000);
  const [avgOrderValue, setAvgOrderValue] = useState<number>(85);
  const [mttrMinutes, setMttrMinutes] = useState<number>(54);
  const [copied, setCopied] = useState<boolean>(false);

  // Conversion rate assumption: 8% of MAU generate transactions each month
  const transactionRate = 0.08;
  const estimatedMonthlyRevenue = mau * transactionRate * avgOrderValue;

  // Minutes in a 30-day month = 30 * 24 * 60 = 43,200 minutes
  const totalMonthMinutes = 43200;
  const lossPerMinute = estimatedMonthlyRevenue / totalMonthMinutes;

  // Formula: Estimated Cost per Incident = (Monthly Revenue / 43,200 min) * MTTR (min)
  const currentIncidentCost = lossPerMinute * mttrMinutes;

  // PulseOps 68% MTTR reduction
  const pulseOpsMttr = Math.max(2, Math.round(mttrMinutes * 0.32));
  const pulseOpsIncidentCost = lossPerMinute * pulseOpsMttr;
  const savedPerIncident = currentIncidentCost - pulseOpsIncidentCost;

  // Assuming 4 major/minor incident events per year
  const annualSavings = savedPerIncident * 4;

  const handleCopyBreakdown = () => {
    const text = `PulseOps Downtime ROI Analysis:
- Monthly Active Users: ${mau.toLocaleString()}
- Average Customer Value: $${avgOrderValue}
- Estimated Monthly Revenue: $${Math.round(estimatedMonthlyRevenue).toLocaleString()}
- Baseline MTTR: ${mttrMinutes} minutes
- Downtime Loss / Minute: $${Math.round(lossPerMinute).toLocaleString()}/min
- Cost Per Incident (Legacy): $${Math.round(currentIncidentCost).toLocaleString()}
- Cost Per Incident with PulseOps (MTTR ${pulseOpsMttr}m): $${Math.round(pulseOpsIncidentCost).toLocaleString()}
- Savings Per Incident: $${Math.round(savedPerIncident).toLocaleString()} (68% Reduction)
- Projected Annual Savings: $${Math.round(annualSavings).toLocaleString()}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="calculator" className="w-full py-16 px-4 sm:px-6 max-w-7xl mx-auto border-t border-[#CBD5E1]">
      <div className="max-w-3xl mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-[#0A231C] text-xs font-mono font-bold mb-3">
          <Calculator className="w-3.5 h-3.5 text-[#059669]" />
          <span>SRE BUSINESS IMPACT MODEL</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
          Interactive SLA Downtime & Financial Loss Calculator
        </h2>
        <p className="text-sm sm:text-base text-[#475569] mt-2 font-normal leading-relaxed">
          Quantify the exact revenue loss per minute of infrastructure downtime and see how reducing MTTR
          with PulseOps automated triage safeguards your engineering budget.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Interactive Input Sliders */}
        <div className="lg:col-span-6 bg-white border border-[#CBD5E1] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
          <h3 className="text-lg font-bold text-[#0F172A] pb-3 border-b border-slate-200 font-['Outfit']">
            Infrastructure & Business Scale
          </h3>

          {/* Slider 1: MAU */}
          <div>
            <div className="flex items-center justify-between text-xs font-mono mb-2">
              <span className="text-[#0F172A] font-semibold flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[#059669]" />
                Monthly Active Users (MAU)
              </span>
              <span className="text-sm font-bold text-[#0A231C] font-mono bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                {mau.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min="10000"
              max="2000000"
              step="10000"
              value={mau}
              onChange={(e) => setMau(Number(e.target.value))}
              className="w-full accent-[#059669] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-1">
              <span>10k</span>
              <span>1M</span>
              <span>2M+</span>
            </div>
          </div>

          {/* Slider 2: Average Order / Customer Value */}
          <div>
            <div className="flex items-center justify-between text-xs font-mono mb-2">
              <span className="text-[#0F172A] font-semibold flex items-center gap-1.5">
                <DollarSign className="w-4 h-4 text-[#059669]" />
                Average Order / Customer Value ($)
              </span>
              <span className="text-sm font-bold text-[#0A231C] font-mono bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                ${avgOrderValue}
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="500"
              step="5"
              value={avgOrderValue}
              onChange={(e) => setAvgOrderValue(Number(e.target.value))}
              className="w-full accent-[#059669] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-1">
              <span>$10</span>
              <span>$250</span>
              <span>$500</span>
            </div>
          </div>

          {/* Slider 3: Current MTTR */}
          <div>
            <div className="flex items-center justify-between text-xs font-mono mb-2">
              <span className="text-[#0F172A] font-semibold flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#EF4444]" />
                Current Mean Time to Resolution (MTTR)
              </span>
              <span className="text-sm font-bold text-red-700 font-mono bg-red-50 px-2 py-0.5 rounded border border-red-200">
                {mttrMinutes} Minutes
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="180"
              step="2"
              value={mttrMinutes}
              onChange={(e) => setMttrMinutes(Number(e.target.value))}
              className="w-full accent-[#EF4444] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-1">
              <span>10m (Fast)</span>
              <span>54m (Industry Avg)</span>
              <span>180m (Outage Crisis)</span>
            </div>
          </div>

          {/* SLA Formula Card */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-600">
            <span className="text-[10px] text-slate-400 block mb-1 uppercase font-bold">
              Standard SRE Formula
            </span>
            <code className="text-[#0A231C] font-bold block">
              Estimated Cost = (Monthly Revenue / 43,200 min) × MTTR
            </code>
            <p className="text-[11px] text-slate-500 mt-1">
              Based on continuous 30-day minute denominator (43,200 min/mo).
            </p>
          </div>
        </div>

        {/* Right: Dynamic Financial Loss & Savings Display */}
        <div className="lg:col-span-6 bg-[#0A231C] border border-[#1D4A3C] rounded-2xl p-6 sm:p-8 shadow-xl text-white flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-[#1D4A3C] mb-6">
              <div>
                <h3 className="text-lg font-bold text-white font-['Outfit']">
                  Incident Impact Analysis
                </h3>
                <span className="text-xs font-mono text-[#6ee7b7]">
                  Monthly Run Rate: ${Math.round(estimatedMonthlyRevenue).toLocaleString()}
                </span>
              </div>
              <button
                onClick={handleCopyBreakdown}
                className="px-2.5 py-1.5 rounded-lg bg-[#13382D] border border-[#1D4A3C] hover:border-[#10B981] text-xs font-mono text-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer"
                title="Copy breakdown text"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Share Model'}</span>
              </button>
            </div>

            {/* Metrics Breakdown Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-[#13382D]/70 border border-[#1D4A3C]">
                <span className="text-[11px] font-mono text-slate-300 block">DOWNTIME COST / MINUTE</span>
                <span className="text-2xl sm:text-3xl font-bold font-mono text-[#fca5a5] mt-1 block">
                  ${Math.round(lossPerMinute).toLocaleString()}
                  <span className="text-xs text-slate-400 font-normal"> /min</span>
                </span>
              </div>

              <div className="p-4 rounded-xl bg-[#13382D]/70 border border-[#1D4A3C]">
                <span className="text-[11px] font-mono text-slate-300 block">COST PER OUTAGE (LEGACY)</span>
                <span className="text-2xl sm:text-3xl font-bold font-mono text-[#EF4444] mt-1 block">
                  ${Math.round(currentIncidentCost).toLocaleString()}
                </span>
              </div>
            </div>

            {/* PulseOps Impact Comparison Box */}
            <div className="p-5 rounded-xl bg-gradient-to-br from-[#13382D] to-[#0A231C] border border-[#10B981]/40 shadow-inner space-y-3 mb-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#34D399] font-bold uppercase tracking-wider">
                  WITH PULSE_OPS (68% MTTR DROP)
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#10B981]/20 text-[#34D399] border border-[#10B981]/30">
                  MTTR: {pulseOpsMttr} mins
                </span>
              </div>

              <div className="flex items-baseline justify-between pt-1">
                <div>
                  <span className="text-xs text-slate-300 block">Capital Saved Per Incident:</span>
                  <span className="text-3xl sm:text-4xl font-extrabold font-mono text-[#34D399]">
                    ${Math.round(savedPerIncident).toLocaleString()}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-400 block">Projected Annual Savings:</span>
                  <span className="text-lg sm:text-xl font-bold font-mono text-white">
                    ${Math.round(annualSavings).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#1D4A3C] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-slate-400">
            <span>ROI Factor: 14.8x on Scale Engineering Tier</span>
            <a
              href="#pricing"
              className="text-[#34D399] hover:underline flex items-center gap-1 font-semibold"
            >
              <span>View Transparent Pricing</span>
              <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
