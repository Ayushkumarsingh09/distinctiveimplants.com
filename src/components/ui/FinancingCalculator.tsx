"use client";

import { useState } from "react";
import { SITE } from "@/lib/constants";

export default function FinancingCalculator() {
  const [teeth, setTeeth] = useState(1);
  const [membership, setMembership] = useState(false);

  const baseCost = teeth * SITE.implantPrice;
  const membershipDiscount = membership ? baseCost * 0.1 : 0;
  const estimated = baseCost - membershipDiscount;
  const monthly = Math.round(estimated / 24);

  return (
    <div className="glass-card rounded-3xl p-8 md:p-10">
      <h3 className="font-display text-2xl font-semibold text-deep-navy md:text-3xl">
        Estimate Your Investment
      </h3>
      <p className="mt-2 text-text-muted">
        Starting at ${SITE.implantPrice.toLocaleString()} per implant. Get a personalized quote during your free consultation.
      </p>

      <div className="mt-8 space-y-8">
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-semibold text-deep-navy">Number of Implants</label>
            <span className="text-2xl font-display font-semibold text-champagne-gold">{teeth}</span>
          </div>
          <input
            type="range"
            min={1}
            max={8}
            value={teeth}
            onChange={(e) => setTeeth(Number(e.target.value))}
            className="w-full h-2 rounded-full appearance-none bg-soft-gray-dark accent-champagne-gold cursor-pointer"
          />
          <div className="flex justify-between mt-1 text-xs text-text-muted">
            <span>1</span>
            <span>8</span>
          </div>
        </div>

        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={membership}
            onChange={(e) => setMembership(e.target.checked)}
            className="h-5 w-5 rounded border-soft-gray-dark accent-champagne-gold"
          />
          <span className="text-sm text-deep-navy">
            Include in-office membership savings (est. 10%)
          </span>
        </label>

        <div className="rounded-2xl bg-deep-navy p-6 text-luxury-white">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-sm text-luxury-white/60 uppercase tracking-wider">Estimated Total</p>
              <p className="font-display text-4xl font-semibold text-champagne-gold">
                ${estimated.toLocaleString()}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-luxury-white/60">From</p>
              <p className="text-xl font-semibold">${monthly}/mo</p>
              <p className="text-xs text-luxury-white/50">24-month estimate</p>
            </div>
          </div>
        </div>

        <p className="text-xs text-text-muted leading-relaxed">
          * This is an estimate only. Actual costs vary based on your treatment plan, insurance coverage, and any additional procedures. Schedule a free consultation for an exact quote.
        </p>
      </div>
    </div>
  );
}
