import React, { useState } from 'react';
import { Play, RotateCcw, CheckCircle2, Clock, ShieldCheck, Cpu } from 'lucide-react';

const streamProfiles = [
  {
    id: 'fintech',
    title: 'Financial Transaction Stream',
    protocol: 'gRPC / Raft Monotonic',
    payloadSize: '2.4 KB',
    stages: [
      { name: 'QUIC RFC 9000 TLS 1.3 Ingestion', time: '0.28 ms' },
      { name: 'MicroVM Ring-0 Sandbox Validation', time: '0.41 ms' },
      { name: 'Strict Monotonic Vector Clock Dedup', time: '0.19 ms' },
      { name: 'Quorum Consensus Replication (38 POPs)', time: '0.38 ms' }
    ],
    sampleOutput: '{"tx_id":"tx_99841f","status":"COMMITTED","dedup_token":"seq_18842","p99_latency_ms":1.26}'
  },
  {
    id: 'ai-stream',
    title: 'Multi-Agent AI Vector Buffer',
    protocol: 'WebSocket / HNSW Stream',
    payloadSize: '12.8 KB',
    stages: [
      { name: 'WebSocket Binary Frame Ingestion', time: '0.32 ms' },
      { name: 'Qdrant Vector Context Partitioning', time: '0.48 ms' },
      { name: 'Zero-Copy Shared Memory Broadcast', time: '0.24 ms' },
      { name: 'Agent Swarm Handshake Confirmation', time: '0.42 ms' }
    ],
    sampleOutput: '{"stream_id":"swarm_delta_04","status":"SYNCED","vectors_broadcast":24,"p99_latency_ms":1.46}'
  },
  {
    id: 'iot-telemetry',
    title: 'High-Throughput IoT Fleet Telemetry',
    protocol: 'UDP / QUIC Datagrams',
    payloadSize: '0.8 KB',
    stages: [
      { name: 'Bare-Metal Edge POP UDP Ingestion', time: '0.18 ms' },
      { name: 'Nanosecond Time-Series Indexing', time: '0.22 ms' },
      { name: 'Mathematical Schema Fence Validation', time: '0.14 ms' },
      { name: 'Atomic Append to Hot Memory Buffer', time: '0.29 ms' }
    ],
    sampleOutput: '{"sensor_batch":"batch_88410","events":10000,"status":"INGESTED","p99_latency_ms":0.83}'
  }
];

export default function LivePlayground() {
  const [selectedProfile, setSelectedProfile] = useState(streamProfiles[0]);
  const [running, setRunning] = useState(false);
  const [completedStep, setCompletedStep] = useState(-1);

  const triggerStream = () => {
    setRunning(true);
    setCompletedStep(0);

    setTimeout(() => setCompletedStep(1), 300);
    setTimeout(() => setCompletedStep(2), 650);
    setTimeout(() => setCompletedStep(3), 950);
    setTimeout(() => setRunning(false), 1200);
  };

  const resetStream = () => {
    setCompletedStep(-1);
    setRunning(false);
  };

  return (
    <section id="playground" className="py-24 border-t border-white/10 bg-[#07080B] select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="space-y-2">
            <div className="text-xs text-slate-400 font-mono">
              Live Stream Engine Playground
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white font-heading tracking-tight">
              Interactive Latency Telemetry Simulator.
            </h2>
            <p className="text-sm text-slate-400 max-w-xl font-normal leading-relaxed">
              Select an enterprise stream workload and trigger end-to-end execution across bare-metal QUIC nodes.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={resetStream}
              disabled={running || completedStep === -1}
              className="px-3.5 py-2 rounded-[5px] bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 font-semibold text-xs flex items-center gap-1.5 transition-colors disabled:opacity-40"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>

            <button
              onClick={triggerStream}
              disabled={running}
              className="px-5 py-2 rounded-[5px] bg-[#FF5E2B] hover:bg-[#e84f20] active:scale-[0.98] text-white font-semibold text-xs flex items-center gap-2 transition-colors disabled:opacity-50"
            >
              {running ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  <span>Streaming...</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Dispatch Stream</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Workload Profile Selectors */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {streamProfiles.map((p) => {
            const isSelected = selectedProfile.id === p.id;
            return (
              <button
                key={p.id}
                onClick={() => {
                  setSelectedProfile(p);
                  resetStream();
                }}
                className={`p-4 rounded-[6px] text-left border transition-all ${
                  isSelected 
                    ? 'bg-[#121626] border-[#FF5E2B]' 
                    : 'bg-[#0A0D15] border-white/10 hover:border-white/20'
                }`}
              >
                <div className="text-[11px] font-mono text-slate-400 mb-1">
                  {p.protocol} · {p.payloadSize}
                </div>
                <div className="text-sm font-bold text-white">
                  {p.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Real-time Pipeline Execution Stages */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left: Stage Visualizer */}
          <div className="lg:col-span-7 p-6 rounded-[8px] bg-[#0A0D15] border border-white/10 space-y-4">
            <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center justify-between border-b border-white/10 pb-3">
              <span>Pipeline Stage Breakdown</span>
              <span className="text-emerald-400 font-mono font-semibold">Sub-2ms Guarantee</span>
            </div>

            <div className="space-y-3">
              {selectedProfile.stages.map((st, idx) => {
                const isFinished = completedStep >= idx;
                const isCurrent = completedStep === idx && running;
                return (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-[5px] border transition-all flex items-center justify-between ${
                      isCurrent
                        ? 'bg-[#15192A] border-[#FF5E2B]'
                        : isFinished
                          ? 'bg-emerald-500/[0.04] border-emerald-500/20'
                          : 'bg-white/[0.02] border-white/5 opacity-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-slate-500">0{idx + 1}</span>
                      <span className="text-xs font-semibold text-white">
                        {st.name}
                      </span>
                    </div>

                    <div className="font-mono text-xs text-slate-400">
                      {isFinished ? (
                        <span className="text-emerald-400 font-semibold">{st.time}</span>
                      ) : (
                        <span>--</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs text-slate-400 font-mono">
              <span>Ingestion POP: us-east-va (bare metal)</span>
              <span className="text-emerald-400 font-semibold">State: Deterministic Raft</span>
            </div>
          </div>

          {/* Right: Stream Response Console */}
          <div className="lg:col-span-5 rounded-[8px] bg-[#07090E] border border-white/10 flex flex-col justify-between overflow-hidden">
            <div className="p-3 bg-[#0A0D15] border-b border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>stream-stdout</span>
              <span className="text-emerald-400">HTTP/3 QUIC</span>
            </div>

            <div className="p-4 font-mono text-xs text-slate-300 leading-relaxed overflow-x-auto min-h-[220px] flex items-center">
              {completedStep >= 3 ? (
                <div className="w-full space-y-2">
                  <div className="text-emerald-400 font-semibold">// Stream Committed in {selectedProfile.stages.reduce((acc, s) => acc + parseFloat(s.time), 0).toFixed(2)}ms</div>
                  <pre className="text-slate-200 bg-black/40 p-3 rounded-[4px] border border-white/5 whitespace-pre-wrap">
                    {JSON.stringify(JSON.parse(selectedProfile.sampleOutput), null, 2)}
                  </pre>
                </div>
              ) : running ? (
                <div className="text-slate-400 italic">
                  Processing packets across quorum edge cluster...
                </div>
              ) : (
                <div className="text-slate-500 italic">
                  Click "Dispatch Stream" above to simulate real-time packet transit.
                </div>
              )}
            </div>

            <div className="p-2.5 px-4 bg-[#0A0D15] border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>Memory Footprint: {selectedProfile.payloadSize}</span>
              <span className="text-white">Zero Packet Loss</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}