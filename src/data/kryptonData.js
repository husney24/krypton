import vercelLogo from '../assets/images/brand-logos/vercel/vercel-logotype-dark.png';
import linearLogo from '../assets/images/brand-logos/linear/linear-wordmark-dark.png';
import supabaseLogo from '../assets/images/brand-logos/supabase/supabase-logo-green-white-transparent.png';
import datadogLogo from '../assets/images/brand-logos/datadog/dd_logo_h_white.png';
import scaleLogo from '../assets/images/brand-logos/scale-ai/scale-logo-horizontal-white.png';
import retoolLogo from '../assets/images/brand-logos/retool/retool-wordmark.svg';

export const navLinks = [
  { id: 'features', label: 'Engine' },
  { id: 'network', label: 'Network' },
  { id: 'playground', label: 'Playground' },
  { id: 'benchmarks', label: 'Benchmarks' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'compliance', label: 'Security' },
];

export const customerLogos = [
  { name: 'Vercel', metric: '42M msgs/sec', logo: vercelLogo, logoClass: 'h-[17px]' },
  { name: 'Linear', metric: '0.9ms sync', logo: linearLogo, logoClass: 'h-[19px]' },
  { name: 'Supabase', metric: 'Global CDC', logo: supabaseLogo, logoClass: 'h-[20px]' },
  { name: 'Datadog', metric: 'Edge tracing', logo: datadogLogo, logoClass: 'h-[22px]' },
  { name: 'Scale AI', metric: 'LLM streaming', logo: scaleLogo, logoClass: 'h-[17px]' },
  { name: 'Retool', metric: 'Zero cold-start', logo: retoolLogo, logoClass: 'h-[17px] brightness-0 invert' },
];

export const codeSnippets = {
  curl: {
    language: 'bash',
    filename: 'stream.sh',
    code: `curl -X POST https://api.krypton.dev/v1/stream \\
  -H "Authorization: Bearer kp_live_948f2b18" \\
  -H "Content-Type: application/json" \\
  -d '{
    "channel": "telemetry.realtime",
    "buffer_max_ms": 2,
    "dedup_policy": "strict_monotonic"
  }'`
  },
  typescript: {
    language: 'typescript',
    filename: 'client.ts',
    code: `import { Krypton } from '@krypton/engine';

const client = new Krypton({ apiKey: process.env.KRYPTON_API_KEY });

const stream = await client.pipelines.stream({
  channel: 'telemetry.realtime',
  bufferMaxMs: 2,
  dedupPolicy: 'strict_monotonic',
});

stream.on('event', (payload) => {
  console.log(\`Received in \${payload.latencyMs}ms: \${payload.id}\`);
});`
  },
  python: {
    language: 'python',
    filename: 'pipeline.py',
    code: `from krypton import KryptonClient

client = KryptonClient(api_key="kp_live_948f2b18")

with client.open_channel("telemetry.realtime") as channel:
    channel.push(batch_size=10_000, max_latency_ms=2.1)
    print(f"P99 Latency: {channel.stats.p99}ms | Ingestion: OK")`
  },
  go: {
    language: 'go',
    filename: 'main.go',
    code: `package main

import (
  "context"
  "github.com/krypton/krypton-go/v2"
)

func main() {
  client := krypton.NewClient("kp_live_948f2b18")
  stream, _ := client.CreateStream(context.Background(), &krypton.StreamConfig{
    Channel:       "telemetry.realtime",
    ThroughputCap: 100000,
    MaxBufferMs:   2,
  })
  defer stream.Close()
}`
  }
};

export const bentoFeatures = [
  {
    id: 'edge',
    tag: 'Global Fabric',
    title: 'Sub-2ms Deterministic Edge Consensus',
    description: 'Raft-over-QUIC protocols distributed across 38 bare-metal points of presence guarantee zero replication delay without cold starts.',
    stat: '< 1.4ms',
    statLabel: 'p99 global latency',
  },
  {
    id: 'memory',
    tag: 'Memory Engine',
    title: 'Zero-Lock Distributed Memory Partitions',
    description: 'Hardware-level atomic operations partition state vectors cleanly across workers, eliminating contention bottlenecks at high concurrency.',
    stat: '10M+ ops/s',
    statLabel: 'per partition throughput',
  },
  {
    id: 'microvm',
    tag: 'Sandboxing',
    title: 'Firecracker MicroVM Sandbox Isolation',
    description: 'Each client stream runs inside an isolated microVM spawned in under 18ms with full hardware virtualization and zero cross-tenant bleed.',
    stat: '18ms',
    statLabel: 'microVM cold spin-up',
  },
  {
    id: 'dedup',
    tag: 'Fault Tolerance',
    title: 'Strict Monotonic Stream Deduplication',
    description: 'Distributed vector clocks enforce exact-once delivery semantics even during multi-region network partitions and upstream client retries.',
    stat: '100.00%',
    statLabel: 'exact-once delivery rate',
  },
  {
    id: 'telemetry',
    tag: 'Observability',
    title: 'Nanosecond Distributed Tracing',
    description: 'Built-in OpenTelemetry interceptors record end-to-end trace context tensors with zero CPU cycle penalty on hot path processing.',
    stat: '0.01%',
    statLabel: 'telemetry CPU tax',
  },
  {
    id: 'compliance',
    tag: 'Formal Logic',
    title: 'Mathematical Contract Verification',
    description: 'Payload schemas undergo Z3 theorem prover verification before entering ingestion queues, rejecting malformed transactions upstream.',
    stat: '0',
    statLabel: 'runtime schema faults',
  }
];

export const benchmarkComparison = [
  {
    metric: 'Cold Start Latency',
    krypton: '< 0.8 ms',
    lambda: '250 - 800 ms',
    workers: '5 - 15 ms',
    k8s: '1,500 - 4,000 ms',
  },
  {
    metric: 'P99 Network Jitter',
    krypton: '1.2 ms',
    lambda: '38.4 ms',
    workers: '14.2 ms',
    k8s: '22.0 ms',
  },
  {
    metric: 'State Sync Semantics',
    krypton: 'Strict Monotonic Raft',
    lambda: 'Stateless Only',
    workers: 'Eventual KV',
    k8s: 'Manual Redis / Postgres',
  },
  {
    metric: 'Memory Isolation',
    krypton: 'Hardware MicroVM (Ring 0)',
    lambda: 'Container Namespaces',
    workers: 'V8 Isolate Engine',
    k8s: 'cgroups / Namespaces',
  },
  {
    metric: 'Throughput Cap / Stream',
    krypton: '100,000 events/sec',
    lambda: '1,000 concurrency limit',
    workers: '50,000 events/sec',
    k8s: 'Cluster-dependent',
  },
  {
    metric: 'Edge Points of Presence',
    krypton: '38 Bare-Metal POPs',
    lambda: '32 Regions',
    workers: '300+ Edge Nodes',
    k8s: 'Single / Multi Region',
  }
];

export const pricingPlans = [
  {
    id: 'developer',
    name: 'Developer',
    description: 'For independent engineers, side projects, and microservices proof-of-concepts.',
    monthlyPrice: 0,
    annualPrice: 0,
    features: [
      'Up to 1,000,000 events / month',
      '3 Global Edge POPs',
      'Sub-15ms p99 SLA',
      'Shared Firecracker MicroVMs',
      'Community Discord & Forum Support',
      '7-day Telemetry Retention'
    ],
    cta: 'Start for Free',
    popular: false,
  },
  {
    id: 'pro',
    name: 'Production',
    description: 'For high-growth software teams requiring sub-2ms deterministic SLAs and zero downtime.',
    monthlyPrice: 49,
    annualPrice: 39,
    features: [
      'Up to 25,000,000 events / month',
      'All 38 Global Bare-Metal POPs',
      'Sub-2ms p99 SLA Guarantee',
      'Dedicated Isolated MicroVMs',
      'Strict Monotonic Stream Deduplication',
      '30-day Telemetry & Trace Retention',
      'Priority 1-Hour SLA Support Channel'
    ],
    cta: 'Deploy Production',
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise Core',
    description: 'For mission-critical infrastructure, banking cores, and Fortune 500 scale requirements.',
    monthlyPrice: 'Custom',
    annualPrice: 'Custom',
    features: [
      'Unlimited events & custom throughput',
      'Custom Bare-Metal Cloud VPC Deployment',
      'Sub-1ms Custom Local Ring Topology',
      'SOC-2 Type II & HIPAA Compliance Pack',
      'Mathematical Contract Verification Guard',
      '99.999% Financial-Grade SLA',
      'Dedicated Engineering Lead & Slack Room'
    ],
    cta: 'Speak with Systems Lead',
    popular: false,
  }
];

export const complianceBadges = [
  { title: 'SOC-2 Type II', subtitle: 'Continuous AICPA Audit' },
  { title: 'ISO/IEC 27001', subtitle: 'Information Security Mgmt' },
  { title: 'HIPAA BAA', subtitle: 'Zero Health Record Storage' },
  { title: 'GDPR Article 28', subtitle: 'Zero Data Retention Option' },
  { title: '99.999% SLA', subtitle: 'Financially Backed Guarantee' },
];