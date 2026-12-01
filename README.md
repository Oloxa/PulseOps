# PulseOps — DevOps Incident Command & Infrastructure Triage Workspace

[![License](https://img.shields.io/badge/license-Apache--2.0-green.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19.0-61dafb.svg)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4.1-38bdf8.svg)](https://tailwindcss.com/)

**PulseOps** is a high-fidelity Site Reliability Engineering (SRE) incident command center enabling DevOps engineers, SREs, and CTOs to simulate infrastructure outages, visualize real-time SVG topology dependency maps, inspect monospaced kernel log streams, and orchestrate zero-downtime automated incident response.

---

## 1. Design System & Aesthetic Archetype

* **Visual Style:** Forest Tech & Organic Cyber-Editorial Light Mode
* **Color Palette:**
  * **Canvas:** Soft Sage Linen `#F2F5F0`
  * **Primary Surfaces & Cards:** Deep Forest `#0A231C`, Elevated Glass Panels `#13382D` (Border `#1D4A3C`)
  * **Accents & Signals:** Neon Mint `#10B981`, Pulse Emerald `#059669`, Alert Crimson `#EF4444`, Warning Amber `#F59E0B`
  * **Text & Terminal:** Charcoal Headings `#0F172A`, Subtext `#475569`, Monospaced Terminal Log `#34D399`
* **Typography:** `Outfit` and `Plus Jakarta Sans` for clean, modern headings; `JetBrains Mono` and `Fira Code` for infrastructure metrics, gauges, and log streams.

---

## 2. Project Architecture & Directory Layout

```
├── public/
├── src/
│   ├── components/
│   │   ├── Header.tsx                 # Floating frosted-emerald pill navbar & live cluster status
│   │   ├── HeroSection.tsx            # Editorial Tech Hero with layered live telemetry preview
│   │   ├── EcosystemMarquee.tsx       # Cloud-native infinite logo ticker (K8s, AWS, GCP, etc.)
│   │   ├── CommandWorkspace.tsx       # Core Feature: Live gauges, failure injector, SVG topology & CLI
│   │   ├── RadialGauge.tsx            # High-precision SVG circular arc metric gauges
│   │   ├── BlastRadiusShowcase.tsx    # eBPF causality tree & blast-radius containment breakdown
│   │   ├── ProblemSolutionMatrix.tsx  # Chaos monitoring vs. PulseOps single-pane triage
│   │   ├── SlaCalculator.tsx          # Interactive SLA downtime financial loss calculator
│   │   ├── SecurityCompliance.tsx     # SOC2 Type II, ISO 27001, RBAC & Zero-Log transit grid
│   │   ├── CaseStudies.tsx            # FinScale Bank, CloudNova, StreamFlow SRE impact metrics
│   │   ├── PricingMatrix.tsx          # Tiered transparent pricing with annual toggle (20% savings)
│   │   ├── FaqAccordion.tsx           # Expandable technical architecture FAQ accordion
│   │   ├── AuditConsultationForm.tsx  # Infrastructure audit request with corporate email validation
│   │   ├── Footer.tsx                 # Asymmetric 3-col footer with live UTC clock & status matrix
│   │   └── AuxiliaryModals.tsx        # Modal views for /docs, /status, /privacy, /terms & quick incident
│   ├── data/
│   │   └── mockData.ts                # Topology nodes, edges, initial logs, and failure scenarios
│   ├── types.ts                       # Shared TypeScript interfaces & union types
│   ├── App.tsx                        # Master state machine orchestration & toast notifications
│   ├── main.tsx                       # React 19 application entry point
│   └── index.css                      # Tailwind CSS v4, custom keyframes & scrollbar styling
├── index.html                         # Entry HTML with meta tags, title & Google Fonts
├── metadata.json                      # AI Studio application metadata
├── package.json                       # Dependencies and build scripts
├── tsconfig.json                      # TypeScript strict configuration
└── vite.config.ts                     # Vite + Tailwind plugin configuration
```

---

## 3. State Machine Lifecycle & Failure Scenarios

The interactive command workspace implements a state machine managing four primary metrics:
* `cpuLoad` (0–100%)
* `memoryUsage` (0–100%)
* `latencyMs` (14ms baseline up to 2000ms)
* `errorRate` (0.01% baseline up to 100%)

### Available Injections:
1. **💣 Memory Leak (`MEM_LEAK`):** Ramps RAM to 98%, shifts gauge to alert crimson, triggers OOMKilled log output and highlights `auth-svc-v2` and `redis-cluster-cache`.
2. **⚡ Latency Spike (`LATENCY`):** Elevates API latency from 14ms to 1850ms, initiates HTTP 504 Gateway Timeout log alerts, impacting `envoy-ingress-01` and `checkout-order-api`.
3. **🔒 DB Deadlock (`DEADLOCK`):** Fails Aurora database node connectivity, spikes CPU thread contention to 94%, triggers lock wait timeout logs.
4. **🛡️ DDoS Traffic Surge (`DDOS`):** Floods HTTP traffic with 250k req/s, elevating error rate to 67.5% and activating eBPF XDP rate limiting.
5. **🟢 Reset Cluster Health:** Restores all gauges and SVG topology nodes to healthy green baseline (`#10B981`).
6. **🛠️ Auto-Remediation Playbook:** Step-by-step zero-downtime execution (canary drain, cache purge, rollback) to restore SLAs within seconds.

---

## 4. Route Specifications & External Connections

* **Header Navigation Routes:**
  * `Command Center` $\rightarrow$ `#command`
  * `Topology` $\rightarrow$ `#topology`
  * `Integrations` $\rightarrow$ `#integrations`
  * `SLA Calculator` $\rightarrow$ `#calculator`
  * `Pricing` $\rightarrow$ `#pricing`
* **Auxiliary Modals & Views:**
  * `/docs` — SRE & OpenTelemetry Integration Manual
  * `/status` — Live Global System Uptime & Regional Health Dashboard
  * `/privacy` — SOC2 Data Handling & Zero-PII Scrubbing Protocols
  * `/terms` — SLA Guarantee & Service Credit Policies
  * `Quick Incident Drawer` — 1-Click P0/P1/P2 Emergency Escalation
* **External Channels:**
  * **WhatsApp Direct Chat:** `https://wa.me/2349032486346?text=I%20am%20interested%20in%20DevOps%20Incident%20Command%20Platform`
  * **LinkedIn:** `https://linkedin.com/company/pulseops`
  * **X / Twitter:** `https://x.com/pulseops_sre`
  * **GitHub:** `https://github.com/pulseops`

---

## 5. Deployment Guide

### A. AWS Amplify Deployment
1. Connect your GitHub repository to the **AWS Amplify Console**.
2. Set the build settings (`amplify.yml`):
```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: dist
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```
3. Set the custom rewrite rule for Single Page Applications:
   * Source address: `</^[^.]+$|\.(?!(css|gif|ico|jpg|js|png|txt|svg|woff|woff2|ttf|map|json)$)([^.]+$)/>`
   * Target address: `/index.html`
   * Type: `200 (Rewrite)`
4. Deploy the pipeline.

### B. Vercel Deployment
1. Import the project in **Vercel**.
2. Framework Preset: **Vite**.
3. Build Command: `npm run build`
4. Output Directory: `dist`
5. Install Command: `npm install`
6. Click **Deploy**. Vercel will build and serve the application globally over edge CDN.

---

## 6. License

Licensed under the Apache License, Version 2.0.
