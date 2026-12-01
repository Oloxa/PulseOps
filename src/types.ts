export type IncidentType = 'MEM_LEAK' | 'LATENCY' | 'DEADLOCK' | 'DDOS' | null;

export interface HealthMetrics {
  cpuLoad: number; // percentage (0 - 100)
  memoryUsage: number; // percentage (0 - 100)
  latencyMs: number; // milliseconds (e.g. 14 to 2000)
  errorRate: number; // percentage (0 - 100)
}

export type NodeStatus = 'healthy' | 'warning' | 'critical';

export interface TopologyNode {
  id: string;
  name: string;
  role: string;
  type: 'gateway' | 'service' | 'database' | 'cache' | 'worker';
  x: number;
  y: number;
  status: NodeStatus;
  podCount: number;
  memoryMb: number;
  cpuCores: number;
  restarts: number;
  description: string;
  version: string;
  zone: string;
}

export interface TopologyEdge {
  id: string;
  from: string;
  to: string;
  status: 'normal' | 'congested' | 'failed';
  protocol: string;
  latencyMs: number;
}

export type LogLevel = 'INFO' | 'WARN' | 'CRITICAL' | 'REMEDY' | 'SYSTEM';

export interface LogEntry {
  id: string;
  timestamp: string;
  level: LogLevel;
  service: string;
  message: string;
}

export type ActiveTab =
  | 'command'
  | 'topology'
  | 'integrations'
  | 'calculator'
  | 'pricing'
  | 'docs'
  | 'status'
  | 'privacy'
  | 'terms';

export interface AuditFormData {
  fullName: string;
  workEmail: string;
  companyName: string;
  cloudProvider: string;
  clusterSize: string;
  incidentConcerns: string;
}
