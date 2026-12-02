import React, { useState } from 'react';
import { Radio, ShieldCheck, Activity, Cpu, Server } from 'lucide-react';

const edgePops = [
  { id: 'iad', code: 'IAD', city: 'Ashburn', country: 'United States', region: 'North America', x: 28, y: 36, latency: 0.84, load: '64.2k req/s', tier: 'Primary Backbone', hardware: 'AMD EPYC 9654 (96c) · 384GB DDR5 ECC', transit: 'Level 3 · Telia · Lumen · Arelion' },
  { id: 'jfk', code: 'JFK', city: 'New York', country: 'United States', region: 'North America', x: 30, y: 34, latency: 0.92, load: '58.9k req/s', tier: 'Primary Backbone', hardware: 'AMD EPYC 9654 (96c) · 384GB DDR5 ECC', transit: 'NTT · GTT · Arelion · Zayo' },
  { id: 'sfo', code: 'SFO', city: 'San Francisco', country: 'United States', region: 'North America', x: 17, y: 37, latency: 1.08, load: '49.1k req/s', tier: 'Core Cluster', hardware: 'AMD EPYC 9654 (96c) · 256GB DDR5 ECC', transit: 'Telia · Zayo · Hurricane Electric' },
  { id: 'dfw', code: 'DFW', city: 'Dallas', country: 'United States', region: 'North America', x: 23, y: 43, latency: 1.14, load: '38.4k req/s', tier: 'Regional POP', hardware: 'AMD EPYC 9354 (32c) · 128GB DDR5 ECC', transit: 'Lumen · Cogent · Telia' },
  { id: 'lhr', code: 'LHR', city: 'London', country: 'United Kingdom', region: 'Europe', x: 47, y: 28, latency: 1.02, load: '72.4k req/s', tier: 'Primary Backbone', hardware: 'AMD EPYC 9654 (96c) · 384GB DDR5 ECC', transit: 'LINX · Telia · Colt · Lumen' },
  { id: 'fra', code: 'FRA', city: 'Frankfurt', country: 'Germany', region: 'Europe', x: 51, y: 30, latency: 0.98, load: '68.0k req/s', tier: 'Core Cluster', hardware: 'AMD EPYC 9654 (96c) · 384GB DDR5 ECC', transit: 'DE-CIX · Arelion · Lumen · NTT' },
  { id: 'ams', code: 'AMS', city: 'Amsterdam', country: 'Netherlands', region: 'Europe', x: 49, y: 27, latency: 1.05, load: '41.2k req/s', tier: 'Edge Ring', hardware: 'AMD EPYC 9354 (32c) · 128GB DDR5 ECC', transit: 'AMS-IX · Telia · GTT' },
  { id: 'arn', code: 'ARN', city: 'Stockholm', country: 'Sweden', region: 'Europe', x: 53, y: 22, latency: 1.28, load: '29.0k req/s', tier: 'Nordic Ring', hardware: 'AMD EPYC 9354 (32c) · 128GB DDR5 ECC', transit: 'Netnod · Arelion · Telia' },
  { id: 'hnd', code: 'HND', city: 'Tokyo', country: 'Japan', region: 'Asia-Pacific', x: 84, y: 38, latency: 1.42, load: '55.3k req/s', tier: 'APAC Primary', hardware: 'AMD EPYC 9654 (96c) · 256GB DDR5 ECC', transit: 'JPIX · NTT · KDDI · SingTel' },
  { id: 'sin', code: 'SIN', city: 'Singapore', country: 'Singapore', region: 'Asia-Pacific', x: 76, y: 58, latency: 1.34, load: '44.8k req/s', tier: 'APAC Core', hardware: 'AMD EPYC 9654 (96c) · 256GB DDR5 ECC', transit: 'SingTel · Equinix · NTT · StarHub' },
  { id: 'icn', code: 'ICN', city: 'Seoul', country: 'South Korea', region: 'Asia-Pacific', x: 81, y: 36, latency: 1.48, load: '32.1k req/s', tier: 'Regional POP', hardware: 'AMD EPYC 9354 (32c) · 128GB DDR5 ECC', transit: 'KINX · KT Corp · SK Broadband' },
  { id: 'syd', code: 'SYD', city: 'Sydney', country: 'Australia', region: 'Oceania', x: 89, y: 78, latency: 1.82, load: '24.6k req/s', tier: 'Oceania Hub', hardware: 'AMD EPYC 9354 (32c) · 128GB DDR5 ECC', transit: 'Telstra · Vocus · Optus' },
  { id: 'bom', code: 'BOM', city: 'Mumbai', country: 'India', region: 'South Asia', x: 67, y: 46, latency: 1.64, load: '36.8k req/s', tier: 'South Asia Core', hardware: 'AMD EPYC 9354 (32c) · 128GB DDR5 ECC', transit: 'Tata Communications · Airtel · Jio' },
  { id: 'gru', code: 'GRU', city: 'São Paulo', country: 'Brazil', region: 'South America', x: 36, y: 72, latency: 1.78, load: '21.4k req/s', tier: 'LATAM Hub', hardware: 'AMD EPYC 9354 (32c) · 128GB DDR5 ECC', transit: 'IX.br · Lumen · Claro' },
  { id: 'dxb', code: 'DXB', city: 'Dubai', country: 'United Arab Emirates', region: 'Middle East', x: 61, y: 42, latency: 1.52, load: '28.1k req/s', tier: 'Middle East Hub', hardware: 'AMD EPYC 9354 (32c) · 128GB DDR5 ECC', transit: 'UAE-IX · Etisalat · du' },
];

export default function EdgeMap() {
  const [selectedPop, setSelectedPop] = useState(edgePops[0]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [sweeping, setSweeping] = useState(false);
  const [pingData, setPingData] = useState({});

  const regions = ['All', 'North America', 'Europe', 'Asia-Pacific'];

  const filteredPops = activeFilter === 'All' 
    ? edgePops 
    : edgePops.filter(p => p.region === activeFilter);

  const runPingSweep = () => {
    setSweeping(true);
    setPingData({});
    
    edgePops.forEach((pop, idx) => {
      setTimeout(() => {
        const jittered = (pop.latency + (Math.random() * 0.12 - 0.06)).toFixed(2);
        setPingData(prev => ({ ...prev, [pop.id]: `${jittered} ms` }));
        if (idx === edgePops.length - 1) {
          setSweeping(false);
        }
      }, idx * 90);
    });
  };

  const currentLatency = pingData[selectedPop.id] || `${selectedPop.latency} ms`;

  return (
    <section id="network" className="py-24 border-t border-white/10 bg-[#07080B] select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="space-y-2">
            <div className="text-xs text-slate-400 font-mono">
              Global Bare-Metal Edge Fabric
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white font-heading tracking-tight">
              38 Points of Presence. Sub-2ms P99 Worldwide.
            </h2>
            <p className="text-sm text-slate-400 max-w-xl font-normal leading-relaxed">
              Every edge node runs single-tenant Firecracker microVMs over QUIC 0-RTT backbones. Click any regional hub to probe live network telemetry.
            </p>
          </div>

          {/* Sweep & Filter Controls */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="inline-flex p-1 rounded-[5px] bg-[#0A0D15] border border-white/10 text-xs font-mono">
              {regions.map((reg) => (
                <button
                  key={reg}
                  onClick={() => setActiveFilter(reg)}
                  className={`px-3 py-1 rounded-[4px] font-medium transition-all ${
                    activeFilter === reg 
                      ? 'bg-white/10 text-white font-semibold' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>

            <button
              onClick={runPingSweep}
              disabled={sweeping}
              className="h-8 px-3.5 rounded-[5px] bg-[#FF5E2B] hover:bg-[#e84f20] active:scale-[0.98] text-white font-semibold text-xs flex items-center gap-1.5 transition-colors disabled:opacity-50"
            >
              {sweeping ? (
                <>
                  <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  <span>Sweeping POPs...</span>
                </>
              ) : (
                <>
                  <Radio className="w-3.5 h-3.5" />
                  <span>Run Global Ping Sweep</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Global Edge Network Canvas */}
        <div className="relative rounded-[8px] bg-[#0A0D15] border border-white/10 overflow-hidden p-6 sm:p-8 flex flex-col justify-between">
          
          {/* SVG Fiber Connection Backbone Paths & Continent Geometries */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-white/10 stroke-[1.2]" fill="none">
            {/* World Continent Silhouettes in clean technical hairlines */}
            <g stroke="rgba(255,255,255,0.08)" strokeWidth="1" fill="rgba(255,255,255,0.015)">
              {/* North America outline approximation */}
              <polygon points="120,70 210,60 320,80 340,150 290,190 230,190 190,170 140,120" />
              {/* South America outline */}
              <polygon points="260,220 330,220 350,280 310,340 270,300" />
              {/* Europe & Scandinavia outline */}
              <polygon points="420,60 520,60 540,110 480,140 440,120" />
              {/* Africa outline */}
              <polygon points="440,160 520,160 550,240 490,290 440,240" />
              {/* Asia outline */}
              <polygon points="560,70 820,70 850,160 740,210 600,160" />
              {/* Australia outline */}
              <polygon points="760,250 860,250 870,320 780,320" />
            </g>

            {/* Transatlantic Backbone */}
            <path d="M 28% 36% Q 37% 25% 47% 28%" strokeDasharray="3 3" />
            <path d="M 30% 34% Q 38% 22% 47% 28%" strokeDasharray="3 3" />
            {/* European Ring */}
            <path d="M 47% 28% L 51% 30% L 49% 27% L 53% 22%" />
            {/* Transpacific Backbone */}
            <path d="M 17% 37% Q 50% 12% 84% 38%" strokeDasharray="4 4" strokeOpacity="0.6" />
            {/* APAC Ring */}
            <path d="M 84% 38% L 81% 36% L 76% 58% L 89% 78%" />
            {/* Middle East & South Asia */}
            <path d="M 51% 30% L 61% 42% L 67% 46% L 76% 58%" />
            {/* Americas North-South Backbone */}
            <path d="M 28% 36% L 23% 43% L 36% 72%" strokeDasharray="3 3" />
          </svg>

          {/* Network Canvas Top Strip */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-white font-semibold">38 Active POPs Online</span>
              <span className="text-white/20">/</span>
              <span>QUIC RFC 9000 Full Mesh</span>
            </div>

            <div className="flex items-center gap-4">
              <span>Avg Latency: <strong className="text-emerald-400">1.18 ms</strong></span>
              <span className="text-white/20">/</span>
              <span>Zero Drop SLA: <strong className="text-white">99.999%</strong></span>
            </div>
          </div>

          {/* Plotted Interactive Edge Nodes */}
          <div className="relative w-full h-[320px] sm:h-[350px] my-4">
            {filteredPops.map((pop) => {
              const isSelected = selectedPop.id === pop.id;
              const hasPing = pingData[pop.id];

              return (
                <div
                  key={pop.id}
                  onClick={() => setSelectedPop(pop)}
                  style={{ left: `${pop.x}%`, top: `${pop.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-20"
                >
                  {/* Ping Animation Ring */}
                  <span className={`absolute -inset-1.5 rounded-full transition-opacity ${
                    isSelected 
                      ? 'bg-[#FF5E2B]/40 animate-ping' 
                      : 'bg-white/0 group-hover:bg-white/20'
                  }`} />

                  {/* Node Dot */}
                  <div className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center transition-all ${
                    isSelected 
                      ? 'bg-[#FF5E2B] border-white scale-125' 
                      : 'bg-[#0B0D14] border-emerald-400 group-hover:border-white'
                  }`}>
                    <span className={`w-1 h-1 rounded-full ${isSelected ? 'bg-white' : 'bg-emerald-400'}`} />
                  </div>

                  {/* Hover / Label Card */}
                  <div className={`absolute left-1/2 -translate-x-1/2 bottom-full mb-2 pointer-events-none transition-all whitespace-nowrap z-30 ${
                    isSelected 
                      ? 'opacity-100 scale-100' 
                      : 'opacity-0 group-hover:opacity-100 scale-95'
                  }`}>
                    <div className="px-2 py-1 rounded-[4px] bg-[#07080B] border border-white/20 text-[10px] font-mono text-white flex items-center gap-1.5 shadow-xl">
                      <span className="font-bold text-[#FF5E2B]">{pop.code}</span>
                      <span className="text-slate-400">{pop.city}</span>
                      <span className="text-emerald-400 font-semibold">{hasPing || `${pop.latency}ms`}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Redesigned Bottom Telemetry Inspector Panel (No Truncation, Enclosed Card) */}
          <div className="relative z-10 mt-3 p-4 sm:p-5 rounded-[6px] bg-[#07090E] border border-white/10 space-y-4">
            
            {/* Top 4 Primary Metric Columns */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 font-mono text-xs">
              <div className="space-y-1">
                <div className="text-[10px] text-slate-500 uppercase font-semibold">Active Node</div>
                <div className="text-white font-bold text-sm sm:text-base">{selectedPop.code} · {selectedPop.city}</div>
                <div className="text-[11px] text-slate-400">{selectedPop.country} ({selectedPop.region})</div>
              </div>

              <div className="space-y-1">
                <div className="text-[10px] text-slate-500 uppercase font-semibold">Roundtrip P99</div>
                <div className="text-emerald-400 font-bold text-sm sm:text-base">{currentLatency}</div>
                <div className="text-[11px] text-slate-400">QUIC 0-RTT · TLS 1.3</div>
              </div>

              <div className="space-y-1">
                <div className="text-[10px] text-slate-500 uppercase font-semibold">Stream Throughput</div>
                <div className="text-white font-bold text-sm sm:text-base">{selectedPop.load}</div>
                <div className="text-[11px] text-[#FF7A00] font-medium">{selectedPop.tier}</div>
              </div>

              <div className="space-y-1">
                <div className="text-[10px] text-slate-500 uppercase font-semibold">Consensus Engine</div>
                <div className="text-white font-bold text-sm sm:text-base">Strict Raft</div>
                <div className="text-[11px] text-emerald-400">Zero-Lock Memory Ring</div>
              </div>
            </div>

            {/* Bottom Full Specifications Strip (Zero Truncation) */}
            <div className="pt-3 border-t border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-3 text-[11px] font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <span className="text-slate-500 uppercase font-semibold">Compute Core:</span>
                <span className="text-slate-200">{selectedPop.hardware}</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-slate-500 uppercase font-semibold">Transit Upstreams:</span>
                <span className="text-slate-200">{selectedPop.transit}</span>
              </div>

              <div className="text-emerald-400 font-semibold flex items-center gap-1.5 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>BGP Anycast Synced</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}