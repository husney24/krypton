import React, { useState } from 'react';
import { codeSnippets } from '../data/kryptonData';
import { ArrowRight, Copy, Check, Play, Terminal } from 'lucide-react';

export default function Hero() {
  const [activeLang, setActiveLang] = useState('typescript');
  const [copied, setCopied] = useState(false);
  const [simulating, setSimulating] = useState(false);
  const [simResult, setSimResult] = useState(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippets[activeLang].code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const runSimulation = () => {
    setSimulating(true);
    setSimResult(null);
    setTimeout(() => {
      setSimulating(false);
      setSimResult({
        latency: '1.18ms',
        status: '200 OK',
        throughput: '100,000 events/sec',
        edgePop: 'US-East-BareMetal (IAD)',
      });
    }, 600);
  };

  return (
    <section className="relative pt-16 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Top Headline Section */}
      <div className="text-center max-w-3xl mx-auto space-y-5">
        
        {/* Monospace Eyebrow Indicator */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[5px] bg-[#0A0D15] border border-white/10 text-xs text-slate-400 font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
          <span className="text-white font-semibold whitespace-nowrap">Engine v2.4 Release</span>
          <span className="text-white/20 hidden sm:inline">/</span>
          <span className="hidden sm:inline whitespace-nowrap text-slate-400">Zero-Latency Stream Fabric</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white font-heading tracking-tight leading-[1.08]">
          Deterministic Real-Time Developer Engine.
        </h1>

        <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto font-normal leading-relaxed">
          Sub-2ms edge consensus, Firecracker microVM sandboxing, and strict monotonic stream deduplication. Built for software systems that cannot afford latency.
        </p>

        {/* Dual CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={() => {
              const el = document.getElementById('pricing');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto h-10 px-5 rounded-[5px] bg-[#FF5E2B] hover:bg-[#e84f20] active:scale-[0.98] text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <span>Start Deploying</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => {
              const el = document.getElementById('benchmarks');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto h-10 px-5 rounded-[5px] bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <span>Inspect Benchmarks</span>
          </button>
        </div>

      </div>

      {/* Interactive Code Switcher & Live Simulation Canvas */}
      <div className="mt-14 max-w-4xl mx-auto rounded-[8px] bg-[#0A0D15] border border-white/10 overflow-hidden">
        
        {/* Terminal Header */}
        <div className="p-3 bg-[#07090E] border-b border-white/10 flex items-center justify-between gap-4 flex-wrap">
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-white/20"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-white/20"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-white/20"></span>
            </div>
            <span className="text-xs font-mono text-slate-400">
              {codeSnippets[activeLang].filename}
            </span>
          </div>

          {/* Language Tabs */}
          <div className="flex items-center gap-1">
            {Object.keys(codeSnippets).map((lang) => (
              <button
                key={lang}
                onClick={() => {
                  setActiveLang(lang);
                  setSimResult(null);
                }}
                className={`px-2.5 py-1 rounded-[4px] font-mono text-xs font-semibold transition-colors uppercase ${
                  activeLang === lang 
                    ? 'bg-white/10 text-white' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {lang}
              </button>
            ))}

            <button
              onClick={handleCopy}
              className="ml-2 p-1 rounded-[4px] text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
              title="Copy snippet"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

        </div>

        {/* Code View Area */}
        <div className="p-5 bg-[#0A0D15] font-mono text-xs sm:text-[13px] text-slate-300 overflow-x-auto leading-relaxed">
          <pre>{codeSnippets[activeLang].code}</pre>
        </div>

        {/* Interactive Ingestion Test Footer */}
        <div className="p-3.5 bg-[#07090E] border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          
          <div className="flex items-center gap-3">
            <button
              onClick={runSimulation}
              disabled={simulating}
              className="px-3 py-1.5 rounded-[4px] bg-[#FF5E2B] hover:bg-[#e84f20] text-white font-semibold text-xs flex items-center gap-1.5 transition-colors disabled:opacity-50"
            >
              {simulating ? (
                <>
                  <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  <span>Executing Pipeline...</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 fill-current" />
                  <span>Execute Ingestion Test</span>
                </>
              )}
            </button>

            {simResult && (
              <div className="flex items-center gap-3 text-xs">
                <span className="text-emerald-400 font-semibold">{simResult.status}</span>
                <span className="text-white/20">/</span>
                <span className="text-slate-300">p99: <strong className="text-white">{simResult.latency}</strong></span>
                <span className="text-white/20">/</span>
                <span className="text-slate-400 hidden sm:inline">{simResult.edgePop}</span>
              </div>
            )}
          </div>

          <div className="text-slate-500 text-[11px]">
            TLS 1.3 // QUIC RFC 9000
          </div>

        </div>

      </div>

    </section>
  );
}