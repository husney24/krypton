import React from 'react';
import { complianceBadges } from '../data/kryptonData';
import { ShieldCheck, Lock, Award, CheckCircle2, ArrowRight, ArrowUpRight, FileText } from 'lucide-react';

export default function SecurityCompliance() {
  return (
    <section id="compliance" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 select-none space-y-12">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
        <div className="space-y-2">
          <div className="text-xs text-slate-400 font-mono">
            Security & Enterprise Compliance
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white font-heading tracking-tight">
            Financial-Grade Reliability & Isolation.
          </h2>
          <p className="text-sm text-slate-400 max-w-xl font-normal leading-relaxed">
            Krypton operates on single-tenant Firecracker microVM partitions with continuous cryptographic audit logging and zero data retention invariants.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="h-8 px-3.5 rounded-[5px] bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors">
            <FileText className="w-3.5 h-3.5 text-[#FF5E2B]" />
            <span>Download SOC-2 Report</span>
          </button>
        </div>
      </div>

      {/* Compliance Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {complianceBadges.map((badge, idx) => (
          <div
            key={idx}
            className="p-5 rounded-[6px] bg-[#0A0D15] border border-white/10 hover:border-white/25 transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono text-emerald-400 font-semibold">Active Invariant</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              </div>
              <h3 className="text-sm font-bold text-white tracking-tight">
                {badge.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">
                {badge.subtitle}
              </p>
            </div>

            <div className="pt-3 border-t border-white/5 text-[10px] font-mono text-slate-500 uppercase">
              Audit Verified 2026
            </div>
          </div>
        ))}
      </div>

      {/* Security Architecture Callout */}
      <div className="p-6 rounded-[8px] bg-[#0A0D15] border border-white/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-[6px] bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <div className="text-sm font-bold text-white">Zero Data Retention Policy (ZDR) & Ring-0 Memory Wiping</div>
            <p className="text-xs text-slate-400 max-w-2xl leading-relaxed font-normal">
              Stream payloads are processed exclusively in volatile RAM inside hardware-isolated microVMs. When connections terminate, buffer memory is zero-wiped with cryptographic validation, preventing post-execution forensics.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button className="px-4 py-2 rounded-[5px] bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-white font-semibold text-xs whitespace-nowrap transition-colors">
            Security Whitepaper ↗
          </button>
        </div>
      </div>

      {/* Pre-Footer Enterprise Callout */}
      <div className="p-8 sm:p-12 rounded-[8px] bg-[#07090E] border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="text-xs font-mono text-[#FF7A00]">
            Ready to Build on Zero Latency?
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-white font-heading tracking-tight">
            Deploy your first real-time stream in under 60 seconds.
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed font-normal">
            Join engineering teams streaming high-frequency data over bare-metal edge quorums with sub-2ms guaranteed delivery.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <button
            onClick={() => {
              const el = document.getElementById('pricing');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="h-10 px-5 rounded-[5px] bg-[#FF5E2B] hover:bg-[#e84f20] active:scale-[0.98] text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
          >
            <span>Deploy Engine</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => {
              const el = document.getElementById('playground');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="h-10 px-5 rounded-[5px] bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
          >
            <span>Live Playground</span>
          </button>
        </div>
      </div>

    </section>
  );
}