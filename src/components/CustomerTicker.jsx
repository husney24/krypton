import React from 'react';
import { customerLogos } from '../data/kryptonData';

export default function CustomerTicker() {
  return (
    <section className="border-y border-white/10 bg-[#07080B] py-10 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        
        <div className="text-center text-[11px] font-mono font-medium text-slate-500 uppercase tracking-widest">
          Continuous Real-Time Ingestion Across High-Scale Teams
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-stretch">
          {customerLogos.map((cust, i) => (
            <div 
              key={i}
              className="group p-3.5 rounded-[5px] bg-[#0A0D15] border border-white/5 hover:border-white/15 transition-all flex flex-col items-center justify-center gap-1.5"
            >
              <div className="h-6 flex items-center justify-center w-full">
                <img
                  src={cust.logo}
                  alt={cust.name}
                  className={`w-auto max-w-[120px] object-contain opacity-90 group-hover:opacity-100 transition-opacity ${cust.logoClass || 'h-[18px]'}`}
                />
              </div>
              <div className="text-[11px] font-mono text-emerald-400">
                {cust.metric}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}