export const docsCategories = [
  {
    name: 'Getting Started',
    items: [
      { id: 'overview', title: 'Platform Overview', label: 'Architecture' },
      { id: 'quickstart', title: 'Quickstart Guide', label: '60s Setup' },
      { id: 'installation', title: 'Installation & CLI', label: 'Packages' },
    ]
  },
  {
    name: 'Core Engine',
    items: [
      { id: 'quic-transport', title: 'QUIC Edge Consensus', label: 'Transport' },
      { id: 'microvms', title: 'Firecracker MicroVMs', label: 'Sandboxing' },
      { id: 'deduplication', title: 'Stream Deduplication', label: 'Exact-Once' },
    ]
  },
  {
    name: 'SDK Reference',
    items: [
      { id: 'sdk-typescript', title: 'TypeScript / Node.js', label: 'SDK' },
      { id: 'sdk-python', title: 'Python Client', label: 'SDK' },
      { id: 'sdk-go', title: 'Go Package', label: 'SDK' },
    ]
  },
  {
    name: 'Production & Security',
    items: [
      { id: 'security-soc2', title: 'SOC-2 & Zero Retention', label: 'Compliance' },
      { id: 'sla-guarantees', title: 'Quorum & SLA Guarantees', label: '99.999%' },
    ]
  }
];

export const docsContent = {
  overview: {
    title: 'Platform Overview & Architectural Invariants',
    category: 'Getting Started',
    readTime: '4 min read',
    version: 'Engine v2.4',
    summary: 'Krypton is a high-throughput, deterministic real-time stream execution platform distributed across 38 bare-metal points of presence (POPs). It replaces legacy pub/sub queues and high-latency message brokers with hardware-partitioned atomic memory rings.',
    sections: [
      {
        heading: 'Why Krypton Was Engineered',
        content: `Traditional message queues (Kafka, RabbitMQ, SQS) and serverless function runtimes suffer from variable tail latencies (p99 > 80ms) and unpredictable cold starts. Krypton operates on a radically different invariant: sub-2ms deterministic consensus across globally distributed bare-metal edge nodes. Every stream is isolated within an ephemeral Ring-0 Firecracker microVM, eliminating tenant interference and memory contention.`
      },
      {
        heading: 'Core Architectural Invariants',
        content: `1. Sub-2ms P99 Latency: QUIC RFC 9000 0-RTT handshakes over UDP avoid multi-roundtrip TCP overhead.\n2. Strict Monotonic Order: Raft state machines with distributed vector clocks enforce exact-once delivery across multi-region quorums.\n3. Zero Data Retention by Default (ZDR): Stream context is held purely in volatile RAM partitions and evicted the millisecond socket connections terminate.\n4. Formal Verification: Ingestion schemas undergo Z3 theorem prover verification to mathematically eliminate runtime faults.`
      },
      {
        heading: 'System Topology Diagram',
        code: `[Client Ingestion] 
       │ (QUIC 0-RTT / TLS 1.3)
       ▼
[Edge Gateway: 38 POPs] ──► [Z3 Schema Verification]
       │
       ▼
[Firecracker MicroVM Partition] ──► [Zero-Lock Memory Ring]
       │
       ▼
[Raft-over-QUIC Quorum Consensus] ──► [Downstream Webhooks / CDC Stream]`,
        language: 'text'
      }
    ]
  },

  quickstart: {
    title: 'Quickstart Guide: Stream Ingestion in 60s',
    category: 'Getting Started',
    readTime: '3 min read',
    version: 'Engine v2.4',
    summary: 'Provision an API key and dispatch your first zero-latency stream payload to the Krypton quorum in under 60 seconds using your language of choice.',
    sections: [
      {
        heading: '1. Prerequisites & API Authentication',
        content: `Every request to Krypton requires a cryptographically signed Bearer token. You can generate development and production tokens directly from your Krypton Console dashboard.`
      },
      {
        heading: '2. Install the Official Client SDK',
        code: `# Install TypeScript / Node.js SDK
npm install @krypton/engine

# Or install Python SDK
pip install krypton-engine

# Or import Go package
go get github.com/krypton/krypton-go/v2`,
        language: 'bash'
      },
      {
        heading: '3. Dispatch Real-Time Stream Payload',
        code: `import { Krypton } from '@krypton/engine';

const client = new Krypton({
  apiKey: process.env.KRYPTON_API_KEY || 'kp_live_948f2b18',
  edgeRegion: 'auto' // Selects lowest-latency POP automatically
});

async function main() {
  const stream = await client.pipelines.stream({
    channel: 'telemetry.realtime',
    bufferMaxMs: 2,
    dedupPolicy: 'strict_monotonic'
  });

  // Push high-frequency telemetry event
  const receipt = await stream.push({
    deviceId: 'edge-sensor-448',
    temperature: 24.8,
    timestamp: Date.now()
  });

  console.log(\`Ingested in \${receipt.latencyMs}ms. Status: \${receipt.status}\`);
}

main();`,
        language: 'typescript'
      },
      {
        heading: '4. Expected Engine Response Payload',
        code: `{
  "status": "COMMITTED",
  "stream_id": "strm_01h8x9",
  "dedup_seq": 184920,
  "edge_pop": "us-east-va (IAD)",
  "p99_latency_ms": 1.18,
  "quorum_confirmations": 3
}`,
        language: 'json'
      }
    ]
  },

  installation: {
    title: 'Installation, CLI Tools & Package Setup',
    category: 'Getting Started',
    readTime: '3 min read',
    version: 'Engine v2.4',
    summary: 'Comprehensive guide to installing the Krypton developer CLI and configuring your local workstation for low-latency testing.',
    sections: [
      {
        heading: 'Krypton CLI Tool (krypton-cli)',
        content: `The official CLI provides local microVM emulation, telemetry packet inspection, and edge latency probing directly from your terminal.`
      },
      {
        heading: 'Install via Homebrew or Curl',
        code: `# macOS Homebrew
brew install krypton/tap/krypton

# Linux / WSL curl script
curl -fsSL https://cli.krypton.dev/install.sh | bash

# Windows PowerShell
iwr -useb https://cli.krypton.dev/install.ps1 | iex`,
        language: 'bash'
      },
      {
        heading: 'Authenticate Your Terminal Session',
        code: `krypton auth login --token kp_live_948f2b18

# Verify connectivity to closest 38 Edge POPs
krypton ping --all-pops`,
        language: 'bash'
      }
    ]
  },

  'quic-transport': {
    title: 'QUIC RFC 9000 Edge Transport & Latency Invariants',
    category: 'Core Engine',
    readTime: '5 min read',
    version: 'Engine v2.4',
    summary: 'How Krypton leverages QUIC over UDP and zero-round-trip time (0-RTT) handshakes to eliminate head-of-line blocking and achieve sub-2ms network guarantees.',
    sections: [
      {
        heading: 'Bypassing TCP Head-of-Line Blocking',
        content: `Traditional HTTPS and WebSocket connections utilize TCP streams. When a single packet is dropped over standard TCP, the entire window stalls until the lost segment is retransmitted. Krypton utilizes native QUIC (RFC 9000). Independent streams multiplex within a single UDP datagram context, ensuring that packet loss on stream A never delays execution of stream B.`
      },
      {
        heading: '0-RTT Resumption & TLS 1.3 Key Exchange',
        content: `Clients that have established a previous cryptographic session with any of Krypton's 38 POPs can dispatch stream payloads immediately in the initial connection packet (0-RTT), eliminating 15–40ms of handshake latency inherent in legacy TLS negotiations.`
      }
    ]
  },

  microvms: {
    title: 'Firecracker MicroVM Isolation & Cold Start Invariants',
    category: 'Core Engine',
    readTime: '4 min read',
    version: 'Engine v2.4',
    summary: 'Hardware-level tenant isolation using lightweight KVM-backed microVMs that boot in under 18ms with zero cross-tenant memory contamination.',
    sections: [
      {
        heading: 'Why Container Namespaces Are Insufficient',
        content: `Shared Linux kernel namespaces (Docker/Kubernetes) introduce noisy-neighbor performance degradation and vulnerability surface area. Krypton boots an isolated Firecracker microVM for every active enterprise pipeline, backed by hardware-assisted virtualization (Intel VT-x / AMD-V) at Ring 0.`
      },
      {
        heading: 'Boot Optimization (< 18ms)',
        content: `By stripping unneeded kernel drivers, ACPI tables, and legacy bus initializers, the Krypton customized Alpine Linux kernel boots into an operational gRPC listener in 18.2ms p99.`
      }
    ]
  },

  deduplication: {
    title: 'Strict Monotonic Stream Deduplication',
    category: 'Core Engine',
    readTime: '4 min read',
    version: 'Engine v2.4',
    summary: 'Distributed vector clocks and Bloom filters enforce exact-once delivery semantics even during multi-region network partitions and client retry storms.',
    sections: [
      {
        heading: 'The Problem with At-Least-Once Delivery',
        content: `Standard distributed messaging queues promise 'at-least-once' delivery, which forces downstream applications to write complex idempotent database guards. Krypton guarantees exact-once processing at the engine layer.`
      },
      {
        heading: 'Monotonic Sequence Verifier',
        content: `Each payload is tagged with an incremental sequence vector. Re-transmitted packets resulting from client timeouts or edge handover are discarded atomically before memory buffer allocation, with 0% duplicated state mutations.`
      }
    ]
  },

  'sdk-typescript': {
    title: 'TypeScript / Node.js SDK Reference',
    category: 'SDK Reference',
    readTime: '5 min read',
    version: 'v2.4.1',
    summary: 'Complete type-safe client library for Node.js, Bun, Deno, and modern Edge runtimes (Vercel Edge, Cloudflare Workers).',
    sections: [
      {
        heading: 'Client Configuration Options',
        code: `import { Krypton, type KryptonOptions } from '@krypton/engine';

const options: KryptonOptions = {
  apiKey: process.env.KRYPTON_API_KEY!,
  maxBufferMs: 2,               // Flush threshold (default: 2ms)
  concurrencyLimit: 10000,      // Max concurrent in-flight streams
  retryPolicy: {
    maxRetries: 3,
    initialBackoffMs: 50,
    jitter: true
  }
};

export const krypton = new Krypton(options);`,
        language: 'typescript'
      },
      {
        heading: 'High-Throughput Batch Ingestion',
        code: `const batch = krypton.createBatch({ channel: 'orders.v1' });

for (const order of orderList) {
  batch.add(order);
}

// Atomically commit batch to Raft quorum
const summary = await batch.commit();
console.log(\`Committed \${summary.count} events in \${summary.durationMs}ms\`);`,
        language: 'typescript'
      }
    ]
  },

  'sdk-python': {
    title: 'Python Client & Async Engine Reference',
    category: 'SDK Reference',
    readTime: '4 min read',
    version: 'v2.4.0',
    summary: 'Asyncio-native Python client with zero-copy NumPy and PyTorch tensor streaming support.',
    sections: [
      {
        heading: 'Async Stream Producer Example',
        code: `import asyncio
from krypton import KryptonClient

async def main():
    async with KryptonClient(api_key="kp_live_948f2b18") as client:
        stream = await client.create_stream(
            channel="ml.embeddings",
            throughput_cap=50_000
        )
        
        for i in range(100):
            receipt = await stream.push({"vector_id": i, "status": "READY"})
            print(f"Pushed {i} in {receipt.latency_ms}ms")

asyncio.run(main())`,
        language: 'python'
      }
    ]
  },

  'sdk-go': {
    title: 'Go Package Reference (krypton-go)',
    category: 'SDK Reference',
    readTime: '4 min read',
    version: 'v2.4.0',
    summary: 'High-performance Go package optimized for sub-10ms microservice pipelines and zero GC allocations.',
    sections: [
      {
        heading: 'Go Stream Worker Implementation',
        code: `package main

import (
  "context"
  "fmt"
  "github.com/krypton/krypton-go/v2"
)

func main() {
  client := krypton.NewClient("kp_live_948f2b18")
  defer client.Close()

  stream, err := client.CreateStream(context.Background(), &krypton.StreamConfig{
    Channel:       "telemetry.fleet",
    ThroughputCap: 100000,
    MaxBufferMs:   2,
  })
  if err != nil {
    panic(err)
  }

  receipt, _ := stream.Push(context.Background(), map[string]interface{}{
    "sensor": "core_temp_01",
    "val":    98.4,
  })

  fmt.Printf("Committed in %v\\n", receipt.Duration)
}`,
        language: 'go'
      }
    ]
  },

  'security-soc2': {
    title: 'SOC-2 Type II & Zero Data Retention Architecture',
    category: 'Production & Security',
    readTime: '4 min read',
    version: 'Engine v2.4',
    summary: 'In-depth explanation of our SOC-2 Type II continuous audit invariants, cryptographic tenant separation, and RAM-only zero retention policies.',
    sections: [
      {
        heading: 'Continuous AICPA Verification',
        content: `Krypton undergoes 24/7 automated security posture monitoring verified by independent AICPA-accredited auditors. Every code deployment and cluster state modification is cryptographically signed and immutable.`
      },
      {
        heading: 'Volatile RAM Execution (Zero Disk Persistence)',
        content: `Unless explicitly configured with cold cloud archiving, stream payloads are processed solely in volatile RAM inside hardware-isolated microVMs. When a stream completes or a socket disconnects, the memory space is zero-wiped, preventing forensic recovery.`
      }
    ]
  },

  'sla-guarantees': {
    title: 'Quorum Invariants & 99.999% SLA Guarantees',
    category: 'Production & Security',
    readTime: '3 min read',
    version: 'Engine v2.4',
    summary: 'Contractual uptime guarantees, automated edge failover mechanisms, and mathematical quorum assertions.',
    sections: [
      {
        heading: 'Bare-Metal Edge Redundancy',
        content: `Each of Krypton's 38 POPs maintains a minimum of three independent bare-metal server chassis with distinct BGP upstream multi-homing. Hardware failure automatically triggers sub-millisecond route convergence with zero dropped stream packets.`
      },
      {
        heading: 'Financial SLA Terms',
        content: `Production and Enterprise tiers include a 99.999% monthly uptime guarantee with automatic billing credits if monthly service level targets are not met.`
      }
    ]
  }
};