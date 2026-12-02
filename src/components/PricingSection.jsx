import React, { useState } from 'react';
import { pricingPlans } from '../data/kryptonData';
import { Check, ArrowRight } from 'lucide-react';

export default function PricingSection() {
  const [annualBilling, setAnnualBilling] = useState(true);

  return (
    <section id="pricing" className="py-24 border-t border-white/10 bg-[#07080B] select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header & Annual Toggle */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="text-xs text-slate-400 font-mono">
            Transparent Capacity Tiers
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white font-heading tracking-tight">
            Predictable Pricing for Deterministic Throughput.
          </h2>
          <p className="text-sm text-slate-400 font-normal leading-relaxed">
            No surprise bandwidth fees or per-invocation penalty taxes. Scale smoothly from local prototype to global multi-region quorum.
          </p>

          {/* Segmented Control Switcher */}
          <div className="pt-4 flex items-center justify-center">
            <div className="inline-flex p-1 rounded-[6px] bg-[#0A0D15] border border-white/10 text-xs font-mono">
              <button
                onClick={() => setAnnualBilling(false)}
                className={`px-4 py-1.5 rounded-[4px] font-medium transition-all ${
                  !annualBilling 
                    ? 'bg-white/10 text-white font-semibold' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Monthly Billing
              </button>
              <button
                onClick={() => setAnnualBilling(true)}
                className={`px-4 py-1.5 rounded-[4px] font-medium flex items-center gap-2 transition-all ${
                  annualBilling 
                    ? 'bg-[#FF5E2B] text-white font-semibold' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>Annual Billing</span>
                <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-[3px] font-bold ${
                  annualBilling ? 'bg-white text-black' : 'text-emerald-400'
                }`}>
                  Save 20%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {pricingPlans.map((plan) => {
            const isPopular = plan.popular;
            const price = annualBilling ? plan.annualPrice : plan.monthlyPrice;
            
            // Dynamic card color & elevation based on annual state
            const cardBg = isPopular
              ? (annualBilling ? 'bg-[#0E1528] border-[#FF5E2B]' : 'bg-[#0E121E] border-white/20')
              : 'bg-[#0A0D15] border-white/10 hover:border-white/20';

            return (
              <div
                key={plan.id}
                className={`p-7 rounded-[8px] flex flex-col justify-between space-y-6 transition-all duration-300 border ${cardBg} relative`}
              >
                {/* Precision top highlight hairline for Popular Card */}
                {isPopular && (
                  <div className={`absolute top-0 left-6 right-6 h-[2px] rounded-full transition-colors ${
                    annualBilling ? 'bg-[#FF5E2B]' : 'bg-white/30'
                  }`} />
                )}

                <div className="space-y-4">
                  {/* Card Title & Annual Status */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">{plan.description}</p>
                    </div>

                    {isPopular && annualBilling && (
                      <span className="text-[10px] font-mono text-emerald-400 font-semibold tracking-wider uppercase shrink-0 pt-1">
                        Save 20%
                      </span>
                    )}
                  </div>

                  {/* Price Tag with Strikethrough on Annual */}
                  <div className="pt-2 border-t border-white/5 space-y-1">
                    <div className="flex items-baseline gap-1">
                      {isPopular && annualBilling && (
                        <span className="text-lg font-normal text-slate-500 line-through font-mono mr-1">
                          $49
                        </span>
                      )}
                      <span className="text-3xl sm:text-4xl font-black text-white font-mono">
                        {typeof price === 'number' ? `$${price}` : price}
                      </span>
                      {typeof price === 'number' && (
                        <span className="text-xs text-slate-400 font-mono">/ month</span>
                      )}
                    </div>

                    {/* Annual value callout */}
                    {isPopular && annualBilling && (
                      <div className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5 pt-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        <span>$468 billed annually (Save $120/yr)</span>
                      </div>
                    )}
                  </div>

                  {/* Features List */}
                  <div className="space-y-2.5 pt-4">
                    {plan.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}

                    {/* Extra Annual perk for Production */}
                    {isPopular && annualBilling && (
                      <div className="flex items-start gap-2.5 text-xs text-emerald-300 font-medium pt-1 border-t border-white/5">
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>Priority Edge Routing (2 Months Free Included)</span>
                      </div>
                    )}
                  </div>
                </div>

                <button
                  className={`w-full py-2.5 rounded-[5px] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    isPopular
                      ? 'bg-[#FF5E2B] hover:bg-[#e84f20] text-white'
                      : 'bg-white/[0.05] hover:bg-white/[0.1] text-white border border-white/10'
                  }`}
                >
                  <span>{plan.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}