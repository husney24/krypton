import React from 'react';

export default function Footer({ onOpenDocs }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#05060A] pt-16 pb-12 px-4 sm:px-6 lg:px-8 select-none overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Top Header & Operational Status Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-white/10 pb-10">
          
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-[5px] bg-[#FF5E2B] flex items-center justify-center text-white font-bold text-xs">
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
                  <line x1="12" y1="22" x2="12" y2="15.5" />
                  <polyline points="22 8.5 12 15.5 2 8.5" />
                </svg>
              </div>
              <span className="font-heading font-black text-2xl text-white tracking-tight leading-none">
                Krypton<span className="text-[#FF5E2B]">.</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono">
              Zero-Latency Deterministic Real-Time Stream Engine.
            </p>
          </div>

          {/* Operational Status Pill */}
          <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-white font-semibold">All 38 Bare-Metal Edge POPs Operational</span>
            </div>
            <span className="text-white/20 hidden sm:inline">/</span>
            <span className="text-slate-400 hidden sm:inline">P99: <strong className="text-emerald-400 font-normal">1.18ms</strong></span>
          </div>

        </div>

        {/* 4-Column Navigation Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-xs font-mono">
          
          <div className="space-y-3">
            <div className="text-[11px] uppercase font-bold text-slate-400 tracking-wider">Platform Engine</div>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={() => scrollTo('features')} className="hover:text-white transition-colors">Edge Quorum</button></li>
              <li><button onClick={() => scrollTo('network')} className="hover:text-white transition-colors">Global Network (38 POPs)</button></li>
              <li><button onClick={() => scrollTo('features')} className="hover:text-white transition-colors">Firecracker MicroVMs</button></li>
              <li><button onClick={() => scrollTo('features')} className="hover:text-white transition-colors">Stream Deduplication</button></li>
              <li><button onClick={() => scrollTo('benchmarks')} className="hover:text-white transition-colors">Latency Benchmarks</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-[11px] uppercase font-bold text-slate-400 tracking-wider">Developers</div>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={onOpenDocs} className="hover:text-white transition-colors text-white font-medium">Documentation Hub ↗</button></li>
              <li><button onClick={onOpenDocs} className="hover:text-white transition-colors">Quickstart Guide (60s)</button></li>
              <li><button onClick={onOpenDocs} className="hover:text-white transition-colors">TypeScript / Node SDK</button></li>
              <li><button onClick={onOpenDocs} className="hover:text-white transition-colors">Python Async Client</button></li>
              <li><button onClick={onOpenDocs} className="hover:text-white transition-colors">Go Package Reference</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-[11px] uppercase font-bold text-slate-400 tracking-wider">Enterprise & SLA</div>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={() => scrollTo('compliance')} className="hover:text-white transition-colors">SOC-2 Type II Audit</button></li>
              <li><button onClick={() => scrollTo('compliance')} className="hover:text-white transition-colors">ISO/IEC 27001 Specs</button></li>
              <li><button onClick={() => scrollTo('compliance')} className="hover:text-white transition-colors">Zero Data Retention (ZDR)</button></li>
              <li><button onClick={() => scrollTo('pricing')} className="hover:text-white transition-colors">99.999% SLA Contract</button></li>
              <li><button onClick={() => scrollTo('playground')} className="hover:text-white transition-colors">Stream Playground</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-[11px] uppercase font-bold text-slate-400 tracking-wider">Studio Attribution</div>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              Engineered by <strong className="text-white font-sans">BuildOps Tech</strong> Digital Systems Studio. Designed with zero emojis, zero cheap badges, and mathematical performance guarantees.
            </p>
            <div className="pt-2">
              <span className="text-emerald-400 font-semibold text-[11px]">v2.4.0 High-Throughput Core</span>
            </div>
          </div>

        </div>

        {/* Large Bold Typography Footer Statement (As Requested) */}
        <div className="pt-10 border-t border-white/5 space-y-4">
          
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 text-slate-400 font-mono text-xs">
            <span className="text-slate-500 uppercase tracking-widest text-[10px] font-semibold">Infrastructure Slogan</span>
            <span className="text-white font-bold">Sub-2ms Deterministic Execution</span>
          </div>

          {/* Massive Bold Brand Watermark */}
          <div className="text-[12.5vw] sm:text-[13vw] font-black font-heading tracking-tighter text-white/[0.06] hover:text-white/[0.09] transition-colors leading-none select-none text-center pointer-events-none uppercase">
            KRYPTON.
          </div>

        </div>

        {/* Bottom Legal Row */}
        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div>
            © 2026 Krypton Systems Inc. All global rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <button onClick={() => scrollTo('playground')} className="hover:text-white transition-colors">Status</button>
            <button onClick={() => scrollTo('compliance')} className="hover:text-white transition-colors">Privacy Policy</button>
            <button onClick={() => scrollTo('compliance')} className="hover:text-white transition-colors">Security Whitepaper</button>
            <button onClick={() => scrollTo('pricing')} className="hover:text-white transition-colors">Terms of Service</button>
          </div>
        </div>

      </div>
    </footer>
  );
}