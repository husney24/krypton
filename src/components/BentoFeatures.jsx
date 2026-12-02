import React from 'react';
import { bentoFeatures } from '../data/kryptonData';

export default function BentoFeatures() {
  return (
    <section id="features" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 select-none">
      
      {/* Section Header */}
      <div className="max-w-2xl mb-14 space-y-2">
        <div className="text-xs text-slate-400 font-mono">
          Architecture Breakdown
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white font-heading tracking-tight">
          Engineered for Mathematical Invariants.
        </h2>
        <p className="text-sm text-slate-400 font-normal leading-relaxed">
          Every layer of the Krypton engine eliminates CPU cycles, network roundtrips, and memory contention.
        </p>
      </div>

      {/* 6-Card Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {bentoFeatures.map((feat) => (
          <div
            key={feat.id}
            className="p-6 rounded-[8px] bg-[#0A0D15] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <div className="text-xs font-mono text-slate-400">
                {feat.tag}
              </div>
              <h3 className="text-lg font-bold text-white leading-snug">
                {feat.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">
                {feat.description}
              </p>
            </div>

            <div className="pt-4 border-t border-white/5 flex items-baseline justify-between">
              <div className="text-2xl font-black text-white font-mono">
                {feat.stat}
              </div>
              <div className="text-[11px] text-slate-500 font-mono">
                {feat.statLabel}
              </div>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}