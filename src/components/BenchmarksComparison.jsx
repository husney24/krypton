import React from 'react';
import { benchmarkComparison } from '../data/kryptonData';

export default function BenchmarksComparison() {
  return (
    <section id="benchmarks" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 select-none">
      
      {/* Header */}
      <div className="max-w-2xl mb-12 space-y-2">
        <div className="text-xs text-slate-400 font-mono">
          Architectural Benchmarks
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white font-heading tracking-tight">
          Performance Invariants vs Standard Cloud Stacks.
        </h2>
        <p className="text-sm text-slate-400 font-normal leading-relaxed">
          Comparing cold starts, state guarantees, and network jitter against legacy serverless architectures.
        </p>
      </div>

      {/* Comparison Table */}
      <div className="rounded-[8px] border border-white/10 bg-[#0A0D15] overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm font-sans border-collapse">
          <thead>
            <tr className="border-b border-white/10 bg-[#07090E] text-slate-400 font-mono text-xs">
              <th className="p-4 sm:px-6 font-semibold">Architectural Metric</th>
              <th className="p-4 sm:px-6 font-bold text-white bg-white/[0.03]">Krypton Engine</th>
              <th className="p-4 sm:px-6 font-semibold">AWS Lambda</th>
              <th className="p-4 sm:px-6 font-semibold">Cloudflare Workers</th>
              <th className="p-4 sm:px-6 font-semibold">Traditional K8s</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 font-mono text-xs">
            {benchmarkComparison.map((row, idx) => (
              <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                <td className="p-4 sm:px-6 font-sans font-medium text-slate-300">
                  {row.metric}
                </td>
                <td className="p-4 sm:px-6 font-bold text-emerald-400 bg-white/[0.03]">
                  {row.krypton}
                </td>
                <td className="p-4 sm:px-6 text-slate-400">
                  {row.lambda}
                </td>
                <td className="p-4 sm:px-6 text-slate-400">
                  {row.workers}
                </td>
                <td className="p-4 sm:px-6 text-slate-400">
                  {row.k8s}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 text-[11px] font-mono text-slate-500 text-right">
        Measured across 1,000,000 synthetic payload batches on AWS US-East-1 vs Krypton Bare-Metal POPs.
      </div>

    </section>
  );
}