import React, { useState, useEffect, useRef } from 'react';
import {
  Bomb,
  Zap,
  Lock,
  ShieldAlert,
  RotateCcw,
  Wrench,
  Terminal,
  Activity,
  Server,
  Database,
  Cpu,
  HardDrive,
  Copy,
  Check,
  Pause,
  Play,
  Trash2,
  ExternalLink,
  Sliders,
  AlertTriangle,
  Info,
  ChevronRight,
  Filter,
} from 'lucide-react';
import { RadialGauge } from './RadialGauge';
import { HealthMetrics, IncidentType, TopologyNode, LogEntry, LogLevel } from '../types';
import { INITIAL_NODES, INITIAL_EDGES, INITIAL_LOGS, INCIDENT_SCENARIOS } from '../data/mockData';

interface CommandWorkspaceProps {
  metrics: HealthMetrics;
  activeIncident: IncidentType;
  onInjectIncident: (type: IncidentType) => void;
  onResetCluster: () => void;
  onRemediate: () => void;
  logs: LogEntry[];
  onClearLogs: () => void;
  onAddManualLog: (msg: string, level?: LogLevel) => void;
}

export const CommandWorkspace: React.FC<CommandWorkspaceProps> = ({
  metrics,
  activeIncident,
  onInjectIncident,
  onResetCluster,
  onRemediate,
  logs,
  onClearLogs,
  onAddManualLog,
}) => {
  const [selectedNode, setSelectedNode] = useState<TopologyNode | null>(INITIAL_NODES[0]);
  const [logFilter, setLogFilter] = useState<string>('ALL');
  const [isAutoScroll, setIsAutoScroll] = useState<boolean>(true);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [cliInput, setCliInput] = useState<string>('');
  const [remediating, setRemediating] = useState<boolean>(false);

  const terminalEndRef = useRef<HTMLDivElement>(null);
  const terminalContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll terminal to bottom when new logs arrive (if auto-scroll enabled and not paused)
  useEffect(() => {
    if (isAutoScroll && !isPaused && terminalContainerRef.current) {
      terminalContainerRef.current.scrollTop = terminalContainerRef.current.scrollHeight;
    }
  }, [logs, isAutoScroll, isPaused]);

  // Handle remediation flow with simulated progress
  const handleAutoRemediate = () => {
    if (!activeIncident || remediating) return;
    setRemediating(true);
    onAddManualLog(`[PLAYBOOK-START] Initializing zero-downtime automated remediation sequence...`, 'REMEDY');

    setTimeout(() => {
      onAddManualLog(`[STEP 1/3] Cordone & draining contaminated pods in default namespace...`, 'REMEDY');
    }, 600);

    setTimeout(() => {
      onAddManualLog(`[STEP 2/3] Evicting memory caches & rolling back deployment canary to known stable image...`, 'REMEDY');
    }, 1300);

    setTimeout(() => {
      onAddManualLog(`[STEP 3/3] Dynamic routing health check verified. Latency normalized to 14ms.`, 'REMEDY');
      onRemediate();
      setRemediating(false);
    }, 2100);
  };

  // CLI command execution
  const handleCliSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = cliInput.trim().toLowerCase();
    if (!cmd) return;

    onAddManualLog(`$ ${cliInput}`, 'SYSTEM');

    if (cmd === 'help') {
      onAddManualLog(`Available commands: status, remediate, reset, top, nodes, clear, inject <leak|latency|deadlock|ddos>`, 'INFO');
    } else if (cmd === 'status') {
      onAddManualLog(`Cluster status: ${activeIncident ? `FAILURE IN PROGRESS [${activeIncident}]` : 'ALL SYSTEMS OPERATIONAL (99.998%)'}`, 'INFO');
      onAddManualLog(`CPU: ${Math.round(metrics.cpuLoad)}% | RAM: ${Math.round(metrics.memoryUsage)}% | Latency: ${Math.round(metrics.latencyMs)}ms | Errors: ${metrics.errorRate.toFixed(2)}%`, 'INFO');
    } else if (cmd === 'remediate') {
      handleAutoRemediate();
    } else if (cmd === 'reset') {
      onResetCluster();
      onAddManualLog(`Cluster metrics and topology hard reset to baseline.`, 'INFO');
    } else if (cmd === 'top') {
      onAddManualLog(`TOP PODS: auth-svc-v2 (CPU: ${metrics.cpuLoad.toFixed(1)}%, RAM: ${metrics.memoryUsage.toFixed(1)}%) | checkout-order-api (OK) | envoy-ingress (OK)`, 'INFO');
    } else if (cmd === 'clear') {
      onClearLogs();
    } else if (cmd.startsWith('inject ')) {
      const type = cmd.split(' ')[1];
      if (type === 'leak') onInjectIncident('MEM_LEAK');
      else if (type === 'latency') onInjectIncident('LATENCY');
      else if (type === 'deadlock') onInjectIncident('DEADLOCK');
      else if (type === 'ddos') onInjectIncident('DDOS');
      else onAddManualLog(`Unknown injection type: "${type}". Use leak, latency, deadlock, or ddos`, 'WARN');
    } else {
      onAddManualLog(`Command not found: "${cmd}". Type "help" for a list of commands.`, 'WARN');
    }

    setCliInput('');
  };

  const copyAllLogs = () => {
    const text = logs.map((l) => `[${l.timestamp}] [${l.level}] [${l.service}] ${l.message}`).join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Filter logs
  const filteredLogs = logs.filter((log) => {
    if (logFilter === 'ALL') return true;
    return log.level === logFilter;
  });

  // Calculate current node status dynamically
  const getNodeStatus = (nodeId: string) => {
    if (!activeIncident) return 'healthy';
    const scenario = INCIDENT_SCENARIOS[activeIncident];
    if (scenario && scenario.affectedNodes.includes(nodeId)) {
      return 'critical';
    }
    return 'healthy';
  };

  // Node icon mapping
  const getNodeIcon = (type: TopologyNode['type']) => {
    switch (type) {
      case 'gateway':
        return <Activity className="w-3.5 h-3.5" />;
      case 'database':
        return <Database className="w-3.5 h-3.5" />;
      case 'cache':
        return <HardDrive className="w-3.5 h-3.5" />;
      case 'worker':
        return <Cpu className="w-3.5 h-3.5" />;
      default:
        return <Server className="w-3.5 h-3.5" />;
    }
  };

  return (
    <section id="command" className="w-full py-12 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-[#CBD5E1] gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-[#0A231C] text-xs font-mono font-bold mb-2">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
            LIVE SRE WORKSPACE
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Incident Command & Triage Workspace
          </h2>
          <p className="text-sm text-[#475569] mt-1 font-normal max-w-2xl">
            Simulate real-world cloud failures, trace real-time eBPF packet degradation,
            and verify automated recovery playbooks before customer SLAs rupture.
          </p>
        </div>

        {/* Global Action Bar */}
        <div className="flex items-center gap-2.5">
          {activeIncident && (
            <button
              onClick={handleAutoRemediate}
              disabled={remediating}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#0284c7] to-[#0ea5e9] text-white text-xs font-mono font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 active:scale-95 disabled:opacity-60 cursor-pointer"
            >
              <Wrench className={`w-3.5 h-3.5 ${remediating ? 'animate-spin' : ''}`} />
              <span>{remediating ? 'Executing Playbook...' : 'Auto-Remediate Incident'}</span>
            </button>
          )}

          <button
            onClick={onResetCluster}
            className="px-3.5 py-2 rounded-xl bg-white border border-[#CBD5E1] hover:border-[#10B981] text-[#0F172A] text-xs font-mono font-medium shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
            title="Reset to 100% healthy baseline"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#059669]" />
            <span>Reset Health</span>
          </button>
        </div>
      </div>

      {/* 1. TOP METRICS PANEL: Live Radial Gauges */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        <RadialGauge
          label="Cluster CPU Load"
          value={metrics.cpuLoad}
          unit="%"
          max={100}
          thresholdWarn={70}
          thresholdAlert={85}
          subtext="36 Cores Allocated"
        />
        <RadialGauge
          label="Memory Usage"
          value={metrics.memoryUsage}
          unit="%"
          max={100}
          thresholdWarn={75}
          thresholdAlert={90}
          subtext="64 GB Pooled RAM"
        />
        <RadialGauge
          label="P99 API Latency"
          value={metrics.latencyMs}
          unit="ms"
          max={2000}
          thresholdWarn={200}
          thresholdAlert={800}
          subtext="SLA Target: < 50ms"
          isInteger
        />
        <RadialGauge
          label="HTTP Error Rate"
          value={metrics.errorRate}
          unit="%"
          max={100}
          thresholdWarn={2}
          thresholdAlert={10}
          subtext="SLO Tolerance: < 0.05%"
        />
      </div>

      {/* MAIN WORKSPACE GRID: Control Column (Left) + Center SVG Topology + Bottom/Right Terminal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT CONTROL COLUMN: Event Injection Engine */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="bg-[#0A231C] border border-[#1D4A3C] rounded-2xl p-4 sm:p-5 shadow-xl text-white">
            <div className="flex items-center justify-between pb-3 border-b border-[#1D4A3C] mb-4">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[#10B981]/20 text-[#34D399] flex items-center justify-center">
                  <Sliders className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm tracking-tight text-white font-['Outfit']">
                    Failure Injection Engine
                  </h3>
                  <p className="text-[11px] font-mono text-[#6ee7b7]/70">Chaos Engineering Controls</p>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#13382D] text-[#34D399] border border-[#1D4A3C]">
                eBPF INJECTOR
              </span>
            </div>

            <p className="text-xs text-slate-300 mb-4 leading-relaxed font-sans">
              Inject synthetic infrastructure outages to evaluate automated detection, telemetry tracing,
              and blast-radius containment in real-time.
            </p>

            {/* Injection Buttons */}
            <div className="space-y-2.5">
              <button
                onClick={() => onInjectIncident('MEM_LEAK')}
                className={`w-full p-3 rounded-xl border text-left text-xs font-mono transition-all flex items-center justify-between group cursor-pointer ${
                  activeIncident === 'MEM_LEAK'
                    ? 'bg-[#EF4444]/20 border-[#EF4444] text-[#fca5a5] shadow-[0_0_15px_rgba(239,68,68,0.3)]'
                    : 'bg-[#13382D]/70 border-[#1D4A3C] text-slate-200 hover:bg-[#13382D] hover:border-[#10B981]/50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#EF4444]/20 text-[#EF4444] flex items-center justify-center shrink-0">
                    <Bomb className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold block text-slate-100">Inject Memory Leak</span>
                    <span className="text-[10px] text-slate-400 block">Ramps RAM to 98%, OOMKill pod</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                onClick={() => onInjectIncident('LATENCY')}
                className={`w-full p-3 rounded-xl border text-left text-xs font-mono transition-all flex items-center justify-between group cursor-pointer ${
                  activeIncident === 'LATENCY'
                    ? 'bg-[#F59E0B]/20 border-[#F59E0B] text-[#fde68a] shadow-[0_0_15px_rgba(245,158,11,0.3)]'
                    : 'bg-[#13382D]/70 border-[#1D4A3C] text-slate-200 hover:bg-[#13382D] hover:border-[#10B981]/50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#F59E0B]/20 text-[#F59E0B] flex items-center justify-center shrink-0">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold block text-slate-100">Trigger Latency Spike</span>
                    <span className="text-[10px] text-slate-400 block">Spikes P99 from 14ms to 1850ms</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                onClick={() => onInjectIncident('DEADLOCK')}
                className={`w-full p-3 rounded-xl border text-left text-xs font-mono transition-all flex items-center justify-between group cursor-pointer ${
                  activeIncident === 'DEADLOCK'
                    ? 'bg-[#EF4444]/20 border-[#EF4444] text-[#fca5a5] shadow-[0_0_15px_rgba(239,68,68,0.3)]'
                    : 'bg-[#13382D]/70 border-[#1D4A3C] text-slate-200 hover:bg-[#13382D] hover:border-[#10B981]/50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#EF4444]/20 text-[#EF4444] flex items-center justify-center shrink-0">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold block text-slate-100">Simulate DB Deadlock</span>
                    <span className="text-[10px] text-slate-400 block">Locks Aurora connection pool</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                onClick={() => onInjectIncident('DDOS')}
                className={`w-full p-3 rounded-xl border text-left text-xs font-mono transition-all flex items-center justify-between group cursor-pointer ${
                  activeIncident === 'DDOS'
                    ? 'bg-[#EF4444]/20 border-[#EF4444] text-[#fca5a5] shadow-[0_0_15px_rgba(239,68,68,0.3)]'
                    : 'bg-[#13382D]/70 border-[#1D4A3C] text-slate-200 hover:bg-[#13382D] hover:border-[#10B981]/50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#EF4444]/20 text-[#EF4444] flex items-center justify-center shrink-0">
                    <ShieldAlert className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold block text-slate-100">Inject DDoS Surge</span>
                    <span className="text-[10px] text-slate-400 block">Floods 250k req/s & 500 errors</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
              </button>

              {/* Reset Button */}
              <button
                onClick={onResetCluster}
                className="w-full p-2.5 rounded-xl border border-[#10B981]/40 bg-[#10B981]/15 text-[#34D399] hover:bg-[#10B981]/25 text-xs font-mono font-bold transition-all flex items-center justify-center gap-2 cursor-pointer mt-3"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset Cluster Health (Green State)</span>
              </button>
            </div>

            {/* Active Incident Details Card */}
            {activeIncident && INCIDENT_SCENARIOS[activeIncident] && (
              <div className="mt-4 p-3 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 text-xs font-mono">
                <div className="flex items-center gap-1.5 text-[#EF4444] font-bold mb-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>BLAST RADIUS DIAGNOSTIC:</span>
                </div>
                <p className="text-[11px] text-slate-300 mb-2 leading-relaxed">
                  {INCIDENT_SCENARIOS[activeIncident].description}
                </p>
                <div className="flex flex-wrap gap-1">
                  <span className="text-[10px] text-slate-400">Impacted Nodes:</span>
                  {INCIDENT_SCENARIOS[activeIncident].affectedNodes.map((n) => (
                    <span
                      key={n}
                      className="px-1.5 py-0.2 rounded bg-[#EF4444]/20 text-[#fca5a5] text-[10px] border border-[#EF4444]/40"
                    >
                      {n}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Node Inspector Panel */}
          {selectedNode && (
            <div className="bg-white border border-[#CBD5E1] rounded-2xl p-4 shadow-sm">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200 mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md bg-[#0A231C] text-[#34D399] flex items-center justify-center">
                    {getNodeIcon(selectedNode.type)}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0F172A] font-mono">
                      {selectedNode.name}
                    </h4>
                    <span className="text-[10px] text-slate-500 font-mono">
                      {selectedNode.id}
                    </span>
                  </div>
                </div>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                    getNodeStatus(selectedNode.id) === 'critical'
                      ? 'bg-red-100 text-red-700 border border-red-300'
                      : 'bg-emerald-100 text-emerald-700 border border-emerald-300'
                  }`}
                >
                  {getNodeStatus(selectedNode.id)}
                </span>
              </div>

              <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                {selectedNode.description}
              </p>

              <div className="grid grid-cols-2 gap-2 text-[11px] font-mono mb-3">
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-slate-400 block text-[10px]">POD REPLICAS</span>
                  <span className="font-bold text-[#0F172A]">
                    {selectedNode.podCount} Running
                  </span>
                </div>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-slate-400 block text-[10px]">MEMORY POOL</span>
                  <span className="font-bold text-[#0F172A]">
                    {selectedNode.memoryMb} MB
                  </span>
                </div>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-slate-400 block text-[10px]">AZ LOCATION</span>
                  <span className="font-bold text-[#0F172A]">
                    {selectedNode.zone}
                  </span>
                </div>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-slate-400 block text-[10px]">ENGINE VERSION</span>
                  <span className="font-bold text-[#0F172A]">
                    {selectedNode.version}
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  onAddManualLog(`[RESTART] Gracefully cycling pods for node ${selectedNode.name}...`, 'INFO');
                  setTimeout(() => {
                    onAddManualLog(`[RESTART] ${selectedNode.name} returned healthy response in 820ms.`, 'INFO');
                  }, 800);
                }}
                className="w-full py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0F172A] text-xs font-mono font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3 text-[#059669]" />
                <span>Cycle Pods / Rolling Restart</span>
              </button>
            </div>
          )}
        </div>

        {/* CENTER & BOTTOM: Center SVG Topology Map + Terminal Console */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          {/* CENTER PANEL: Interactive SVG Topology Map */}
          <div className="bg-[#0A231C] border border-[#1D4A3C] rounded-2xl p-4 sm:p-5 shadow-xl relative overflow-hidden">
            {/* Window Bar */}
            <div className="flex flex-wrap items-center justify-between pb-3 border-b border-[#1D4A3C] mb-4 gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-pulse" />
                <h3 className="font-bold text-sm text-white font-['Outfit']">
                  Live Infrastructure SVG Topology Map
                </h3>
                <span className="text-[10px] font-mono text-[#6ee7b7]/70 hidden sm:inline">
                  (Click any node to inspect telemetry)
                </span>
              </div>

              <div className="flex items-center gap-3 text-xs font-mono">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                  <span className="text-slate-300 text-[11px]">Normal Flow</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#EF4444]" />
                  <span className="text-slate-300 text-[11px]">Degraded / Alert</span>
                </div>
              </div>
            </div>

            {/* SVG Canvas */}
            <div className="w-full h-80 sm:h-96 relative bg-[#071914] rounded-xl border border-[#143d31] overflow-hidden flex items-center justify-center select-none">
              {/* Grid Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                <defs>
                  <pattern id="topologyGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1D4A3C" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#topologyGrid)" />
              </svg>

              {/* Real Topology SVG */}
              <svg className="w-full h-full" viewBox="0 0 840 380">
                <defs>
                  {/* Gradients */}
                  <linearGradient id="healthyFlow" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#10B981" />
                    <stop offset="100%" stopColor="#34D399" />
                  </linearGradient>
                  <linearGradient id="criticalFlow" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#EF4444" />
                    <stop offset="100%" stopColor="#F87171" />
                  </linearGradient>

                  {/* Filter for glowing nodes */}
                  <filter id="glowGreen" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#10B981" floodOpacity="0.6" />
                  </filter>
                  <filter id="glowRed" x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#EF4444" floodOpacity="0.8" />
                  </filter>
                </defs>

                {/* 1. BEZIER CURVE EDGES */}
                {/* Edge 1: Ingress (80, 190) -> Auth (290, 100) */}
                <path
                  d="M 80 190 C 180 190, 180 100, 290 100"
                  fill="none"
                  stroke={activeIncident === 'DDOS' || activeIncident === 'LATENCY' ? '#EF4444' : '#10B981'}
                  strokeWidth="2.5"
                  className={activeIncident ? 'animate-packet-flow-fast' : 'animate-packet-flow'}
                />

                {/* Edge 2: Ingress (80, 190) -> Checkout (290, 280) */}
                <path
                  d="M 80 190 C 180 190, 180 280, 290 280"
                  fill="none"
                  stroke={activeIncident === 'DDOS' || activeIncident === 'LATENCY' ? '#EF4444' : '#10B981'}
                  strokeWidth="2.5"
                  className={activeIncident ? 'animate-packet-flow-fast' : 'animate-packet-flow'}
                />

                {/* Edge 3: Auth (290, 100) -> Redis Cache (520, 80) */}
                <path
                  d="M 290 100 C 400 100, 400 80, 520 80"
                  fill="none"
                  stroke={activeIncident === 'MEM_LEAK' ? '#EF4444' : '#10B981'}
                  strokeWidth="2.5"
                  className={activeIncident === 'MEM_LEAK' ? 'animate-packet-flow-critical' : 'animate-packet-flow'}
                />

                {/* Edge 4: Auth (290, 100) -> PostgreSQL (520, 240) */}
                <path
                  d="M 290 100 C 400 100, 400 240, 520 240"
                  fill="none"
                  stroke={activeIncident === 'DEADLOCK' ? '#EF4444' : '#10B981'}
                  strokeWidth="2.5"
                  className={activeIncident === 'DEADLOCK' ? 'animate-packet-flow-critical' : 'animate-packet-flow'}
                />

                {/* Edge 5: Checkout (290, 280) -> PostgreSQL (520, 240) */}
                <path
                  d="M 290 280 C 400 280, 400 240, 520 240"
                  fill="none"
                  stroke={activeIncident === 'DEADLOCK' || activeIncident === 'LATENCY' ? '#EF4444' : '#10B981'}
                  strokeWidth="2.5"
                  className={activeIncident === 'DEADLOCK' ? 'animate-packet-flow-critical' : 'animate-packet-flow'}
                />

                {/* Edge 6: Checkout (290, 280) -> Kafka Workers (740, 200) */}
                <path
                  d="M 290 280 C 500 280, 550 200, 740 200"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="2"
                  className="animate-packet-flow"
                />

                {/* Edge 7: PostgreSQL (520, 240) -> Kafka Workers (740, 200) */}
                <path
                  d="M 520 240 C 630 240, 630 200, 740 200"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="2"
                  className="animate-packet-flow"
                />

                {/* 2. NODES RENDERING */}
                {INITIAL_NODES.map((node) => {
                  const status = getNodeStatus(node.id);
                  const isSelected = selectedNode?.id === node.id;
                  const isCritical = status === 'critical';

                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      onClick={() => setSelectedNode(node)}
                      className="cursor-pointer group"
                    >
                      {/* Pulse rings for critical status */}
                      {isCritical && (
                        <>
                          <circle
                            r="34"
                            fill="none"
                            stroke="#EF4444"
                            strokeWidth="1.5"
                            className="animate-ping"
                            opacity="0.75"
                          />
                          <circle
                            r="42"
                            fill="#EF4444"
                            opacity="0.12"
                            className="animate-pulse"
                          />
                        </>
                      )}

                      {/* Selection ring */}
                      {isSelected && (
                        <circle
                          r="30"
                          fill="none"
                          stroke="#34D399"
                          strokeWidth="2"
                          strokeDasharray="4 4"
                          className="animate-spin"
                          style={{ animationDuration: '8s' }}
                        />
                      )}

                      {/* Main Node Shell */}
                      <circle
                        r="24"
                        fill="#0A231C"
                        stroke={isCritical ? '#EF4444' : '#10B981'}
                        strokeWidth={isSelected ? '3' : '2'}
                        filter={isCritical ? 'url(#glowRed)' : 'url(#glowGreen)'}
                        className="transition-all duration-300 group-hover:scale-110"
                      />

                      {/* Inner Core */}
                      <circle
                        r="8"
                        fill={isCritical ? '#EF4444' : '#34D399'}
                        className={isCritical ? 'animate-pulse' : ''}
                      />

                      {/* Node Label Card */}
                      <g transform="translate(0, 36)">
                        <rect
                          x="-65"
                          y="0"
                          width="130"
                          height="28"
                          rx="6"
                          fill="#071914"
                          stroke={isCritical ? '#EF4444' : '#1D4A3C'}
                          strokeWidth="1"
                        />
                        <text
                          x="0"
                          y="13"
                          fill="#F8FAFC"
                          fontSize="10"
                          fontWeight="bold"
                          textAnchor="middle"
                          fontFamily="sans-serif"
                        >
                          {node.name}
                        </text>
                        <text
                          x="0"
                          y="23"
                          fill={isCritical ? '#fca5a5' : '#34D399'}
                          fontSize="8"
                          fontFamily="monospace"
                          textAnchor="middle"
                        >
                          {isCritical ? 'ALERT BREACH' : `${node.podCount} pods · ok`}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* RIGHT / BOTTOM PANEL: Streaming Monospaced Terminal Console */}
          <div className="bg-[#081a15] border border-[#1D4A3C] rounded-2xl shadow-xl overflow-hidden flex flex-col">
            {/* Terminal Header Bar */}
            <div className="bg-[#051310] border-b border-[#143d31] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                </div>
                <span className="text-xs font-mono font-bold text-[#34D399] ml-1 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-[#10B981]" />
                  pulseops-ebpf-stream // telemetry-logd
                </span>
              </div>

              {/* Terminal Controls */}
              <div className="flex items-center gap-2">
                {/* Filter */}
                <div className="flex items-center gap-1 bg-[#0A231C] px-2 py-1 rounded-lg border border-[#1D4A3C] text-[11px] font-mono text-slate-300">
                  <Filter className="w-3 h-3 text-[#10B981]" />
                  <select
                    value={logFilter}
                    onChange={(e) => setLogFilter(e.target.value)}
                    className="bg-transparent text-slate-200 outline-none cursor-pointer"
                  >
                    <option value="ALL">ALL LEVELS</option>
                    <option value="CRITICAL">CRITICAL</option>
                    <option value="WARN">WARN</option>
                    <option value="INFO">INFO</option>
                    <option value="REMEDY">REMEDY</option>
                  </select>
                </div>

                {/* Pause / Resume */}
                <button
                  onClick={() => setIsPaused(!isPaused)}
                  className="p-1.5 rounded-lg bg-[#0A231C] border border-[#1D4A3C] text-slate-300 hover:text-white hover:border-[#10B981] transition-colors cursor-pointer"
                  title={isPaused ? 'Resume stream' : 'Pause stream'}
                >
                  {isPaused ? <Play className="w-3 h-3 text-[#10B981]" /> : <Pause className="w-3 h-3" />}
                </button>

                {/* Copy logs */}
                <button
                  onClick={copyAllLogs}
                  className="p-1.5 rounded-lg bg-[#0A231C] border border-[#1D4A3C] text-slate-300 hover:text-white hover:border-[#10B981] transition-colors cursor-pointer"
                  title="Copy all logs"
                >
                  {copied ? <Check className="w-3 h-3 text-[#10B981]" /> : <Copy className="w-3 h-3" />}
                </button>

                {/* Clear */}
                <button
                  onClick={onClearLogs}
                  className="p-1.5 rounded-lg bg-[#0A231C] border border-[#1D4A3C] text-slate-300 hover:text-[#EF4444] hover:border-[#EF4444] transition-colors cursor-pointer"
                  title="Clear console"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Scrollable Terminal Output */}
            <div
              ref={terminalContainerRef}
              className="h-60 sm:h-72 p-3 sm:p-4 overflow-y-auto font-mono text-xs text-slate-300 space-y-1 custom-terminal-scrollbar"
            >
              {filteredLogs.length === 0 ? (
                <div className="text-slate-500 py-8 text-center">
                  No logs matching level "{logFilter}".
                </div>
              ) : (
                filteredLogs.map((log) => {
                  let levelColor = 'text-[#34D399] bg-[#10B981]/10 border-[#10B981]/30';
                  if (log.level === 'CRITICAL') {
                    levelColor = 'text-[#fca5a5] bg-[#EF4444]/20 border-[#EF4444]/50 font-bold';
                  } else if (log.level === 'WARN') {
                    levelColor = 'text-[#fde68a] bg-[#F59E0B]/20 border-[#F59E0B]/40';
                  } else if (log.level === 'REMEDY') {
                    levelColor = 'text-[#7dd3fc] bg-[#0284c7]/20 border-[#0284c7]/40';
                  } else if (log.level === 'SYSTEM') {
                    levelColor = 'text-[#c4b5fd] bg-[#7c3aed]/20 border-[#7c3aed]/40';
                  }

                  return (
                    <div
                      key={log.id}
                      className="flex items-start gap-2 leading-relaxed hover:bg-[#0A231C]/60 px-1 py-0.5 rounded transition-colors"
                    >
                      <span className="text-slate-400 select-none shrink-0 text-[11px]">
                        [{log.timestamp.split('T')[1]?.replace('Z', '') || log.timestamp}]
                      </span>
                      <span
                        className={`px-1.5 py-0.2 rounded text-[10px] uppercase border shrink-0 ${levelColor}`}
                      >
                        {log.level}
                      </span>
                      <span className="text-slate-300 shrink-0 text-[11px]">
                        [{log.service}]
                      </span>
                      <span
                        className={
                          log.level === 'CRITICAL'
                            ? 'text-red-300 font-medium'
                            : log.level === 'REMEDY'
                            ? 'text-sky-300 font-medium'
                            : 'text-slate-200'
                        }
                      >
                        {log.message}
                      </span>
                    </div>
                  );
                })
              )}
              <div ref={terminalEndRef} />
            </div>

            {/* Terminal Command Input Line */}
            <form
              onSubmit={handleCliSubmit}
              className="bg-[#051310] border-t border-[#143d31] px-4 py-2 flex items-center gap-2"
            >
              <span className="text-[#10B981] font-mono text-xs font-bold">$</span>
              <input
                type="text"
                value={cliInput}
                onChange={(e) => setCliInput(e.target.value)}
                placeholder="Type command ('help', 'status', 'remediate', 'reset', 'clear')..."
                className="w-full bg-transparent text-xs font-mono text-white placeholder-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#10B981]/20 text-[#34D399] border border-[#10B981]/40 hover:bg-[#10B981]/30 transition-colors"
              >
                EXEC
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
