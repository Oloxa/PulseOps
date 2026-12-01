/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { EcosystemMarquee } from './components/EcosystemMarquee';
import { CommandWorkspace } from './components/CommandWorkspace';
import { BlastRadiusShowcase } from './components/BlastRadiusShowcase';
import { ProblemSolutionMatrix } from './components/ProblemSolutionMatrix';
import { SlaCalculator } from './components/SlaCalculator';
import { SecurityCompliance } from './components/SecurityCompliance';
import { CaseStudies } from './components/CaseStudies';
import { PricingMatrix } from './components/PricingMatrix';
import { FaqAccordion } from './components/FaqAccordion';
import { AuditConsultationForm } from './components/AuditConsultationForm';
import { Footer } from './components/Footer';
import { AuxiliaryModals } from './components/AuxiliaryModals';
import { HealthMetrics, IncidentType, LogEntry, LogLevel, ActiveTab } from './types';
import { INITIAL_LOGS, INCIDENT_SCENARIOS } from './data/mockData';
import { CheckCircle2, X } from 'lucide-react';

export default function App() {
  // State 1: Health Metrics
  const [metrics, setMetrics] = useState<HealthMetrics>({
    cpuLoad: 23.4,
    memoryUsage: 37.8,
    latencyMs: 14.2,
    errorRate: 0.01,
  });

  // State 2: Active Incident
  const [activeIncident, setActiveIncident] = useState<IncidentType>(null);

  // State 3: Log Stream Array
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);

  // State 4: Modals & Navigation
  const [currentModal, setCurrentModal] = useState<ActiveTab | 'quick_incident' | null>(null);

  // State 5: Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Periodic heartbeat log simulation in normal state (every 12 seconds)
  useEffect(() => {
    if (activeIncident !== null) return;

    const heartbeatServices = ['envoy-ingress-01', 'pg-primary-aurora', 'redis-cluster-cache', 'pulseops-sentinel'];
    const heartbeatInterval = setInterval(() => {
      const srv = heartbeatServices[Math.floor(Math.random() * heartbeatServices.length)];
      const now = new Date().toISOString();
      const newLog: LogEntry = {
        id: `hb-${Date.now()}`,
        timestamp: now,
        level: 'INFO',
        service: srv,
        message: `Synthetic probe check healthy. Network roundtrip: ${(12 + Math.random() * 4).toFixed(1)}ms.`,
      };
      setLogs((prev) => [...prev.slice(-150), newLog]);
    }, 12000);

    return () => clearInterval(heartbeatInterval);
  }, [activeIncident]);

  // Terminal streaming engine: streams logs at 200ms intervals when an active incident is triggered
  const streamingTimerRef = useRef<NodeJS.Timeout | null>(null);

  const triggerLogStream = (incidentLogs: { level: LogLevel; service: string; message: string }[]) => {
    if (streamingTimerRef.current) {
      clearInterval(streamingTimerRef.current);
    }

    let index = 0;
    streamingTimerRef.current = setInterval(() => {
      if (index < incidentLogs.length) {
        const item = incidentLogs[index];
        const now = new Date().toISOString();
        const newLog: LogEntry = {
          id: `inc-${Date.now()}-${index}`,
          timestamp: now,
          level: item.level,
          service: item.service,
          message: item.message,
        };
        setLogs((prev) => [...prev.slice(-150), newLog]);
        index++;
      } else {
        if (streamingTimerRef.current) {
          clearInterval(streamingTimerRef.current);
        }
      }
    }, 200);
  };

  // Event Injection Handler
  const handleInjectIncident = (type: IncidentType) => {
    if (!type || !INCIDENT_SCENARIOS[type]) return;

    const scenario = INCIDENT_SCENARIOS[type];
    setActiveIncident(type);
    setMetrics(scenario.targetMetrics);

    // Initial alert log
    const now = new Date().toISOString();
    const alertNotice: LogEntry = {
      id: `alert-${Date.now()}`,
      timestamp: now,
      level: 'CRITICAL',
      service: 'chaos-engine',
      message: `[FAILURE INJECTED] Scenario: "${scenario.title}" triggered across target nodes.`,
    };

    setLogs((prev) => [...prev.slice(-150), alertNotice]);

    // Stream logs at 200ms intervals
    triggerLogStream(scenario.logs);

    showToast(`Failure Injected: ${scenario.title}`);
  };

  // Reset Cluster to Green Baseline
  const handleResetCluster = () => {
    if (streamingTimerRef.current) {
      clearInterval(streamingTimerRef.current);
    }

    setActiveIncident(null);
    setMetrics({
      cpuLoad: 23.4,
      memoryUsage: 37.8,
      latencyMs: 14.2,
      errorRate: 0.01,
    });

    const now = new Date().toISOString();
    const resetLog: LogEntry = {
      id: `reset-${Date.now()}`,
      timestamp: now,
      level: 'INFO',
      service: 'cluster-admin',
      message: 'Cluster health restored to 100% green state. All 6 nodes passing eBPF synthetic checks.',
    };

    setLogs((prev) => [...prev.slice(-150), resetLog]);
    showToast('Cluster health reset to 100% normal baseline');
  };

  // Remediate Active Incident
  const handleRemediate = () => {
    setActiveIncident(null);
    setMetrics({
      cpuLoad: 25.1,
      memoryUsage: 39.4,
      latencyMs: 14.8,
      errorRate: 0.02,
    });

    const now = new Date().toISOString();
    const remedyLog: LogEntry = {
      id: `remedy-${Date.now()}`,
      timestamp: now,
      level: 'REMEDY',
      service: 'pulseops-playbook',
      message: 'Playbook execution completed: Canaries rolled back, caches flushed. SLA restored.',
    };

    setLogs((prev) => [...prev.slice(-150), remedyLog]);
    showToast('Automated Remediation Complete! Cluster recovered.');
  };

  const handleAddManualLog = (msg: string, level: LogLevel = 'INFO') => {
    const now = new Date().toISOString();
    const newLog: LogEntry = {
      id: `manual-${Date.now()}`,
      timestamp: now,
      level,
      service: 'terminal-cli',
      message: msg,
    };
    setLogs((prev) => [...prev.slice(-150), newLog]);
  };

  const handleClearLogs = () => {
    setLogs([]);
    showToast('Terminal logs cleared');
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  // Auto-hide toast after 4s
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 4000);
      return () => clearInterval(timer);
    }
  }, [toastMessage]);

  // Section smooth scrolling
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleModalNavigate = (tab: ActiveTab) => {
    if (['command', 'topology', 'integrations', 'calculator', 'pricing'].includes(tab)) {
      scrollToSection(tab);
    } else {
      setCurrentModal(tab);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F2F5F0] text-[#0F172A] selection:bg-[#10B981]/25 selection:text-[#0A231C]">
      {/* 1. Header & Live Status Bar */}
      <Header
        metrics={metrics}
        activeIncident={activeIncident}
        onNavigate={scrollToSection}
        onOpenAuditModal={() => scrollToSection('audit')}
        onOpenQuickIncident={() => setCurrentModal('quick_incident')}
      />

      {/* Main Content Sections */}
      <main className="flex-1 w-full">
        {/* 2. Editorial Tech Hero */}
        <HeroSection
          metrics={metrics}
          activeIncident={activeIncident}
          onLaunchSimulator={() => scrollToSection('command')}
          onOpenConsultation={() => scrollToSection('audit')}
        />

        {/* 3. Cloud Native Ecosystem Marquee */}
        <EcosystemMarquee />

        {/* 4. Core Feature: Interactive Incident Command Workspace */}
        <CommandWorkspace
          metrics={metrics}
          activeIncident={activeIncident}
          onInjectIncident={handleInjectIncident}
          onResetCluster={handleResetCluster}
          onRemediate={handleRemediate}
          logs={logs}
          onClearLogs={handleClearLogs}
          onAddManualLog={handleAddManualLog}
        />

        {/* 5. Topology & Blast-Radius Feature Showcase */}
        <BlastRadiusShowcase />

        {/* 6. Problem vs. Solution Matrix */}
        <ProblemSolutionMatrix />

        {/* 7. Interactive SLA Downtime & Financial Loss Calculator */}
        <SlaCalculator />

        {/* 8. Enterprise Security & Compliance Grid */}
        <SecurityCompliance />

        {/* 9. SRE Case Studies & Performance Impact */}
        <CaseStudies />

        {/* 10. Tiered Transparent Pricing Matrix */}
        <PricingMatrix
          onOpenAuditModal={() => scrollToSection('audit')}
          onOpenSandboxDesk={() => scrollToSection('command')}
        />

        {/* 11. Interactive FAQ Accordion */}
        <FaqAccordion />

        {/* 12. Custom Infrastructure Audit Consultation Form */}
        <AuditConsultationForm onSuccessToast={showToast} />
      </main>

      {/* 13. Asymmetric 3-Column Dark Forest Footer */}
      <Footer
        onNavigateTab={handleModalNavigate}
        onOpenQuickIncident={() => setCurrentModal('quick_incident')}
        onSuccessToast={showToast}
      />

      {/* Auxiliary Modals (/docs, /status, /privacy, /terms, quick incident drawer) */}
      <AuxiliaryModals
        currentModal={currentModal}
        onClose={() => setCurrentModal(null)}
        onTriggerSimulatedIncident={(type) => {
          handleInjectIncident(type);
          scrollToSection('command');
        }}
        onSuccessToast={showToast}
      />

      {/* Floating Confirmation Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="bg-[#0A231C] text-white border border-[#10B981] rounded-xl px-4 py-3 shadow-[0_10px_30px_rgba(10,35,28,0.5)] flex items-center gap-3 text-xs font-mono max-w-md">
            <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
            <span className="flex-1">{toastMessage}</span>
            <button
              onClick={() => setToastMessage(null)}
              className="text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
