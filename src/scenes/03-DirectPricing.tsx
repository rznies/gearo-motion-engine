import React from 'react';

export const DirectPricingScene: React.FC = () => {
  return (
    <div className="w-full h-full bg-slate-950 flex flex-col items-center justify-center text-white px-12">
      <h2 className="text-4xl font-bold mb-12">The Middleman Tax vs. Gearo Direct</h2>
      <div className="grid grid-cols-2 gap-8 max-w-5xl w-full">
        <div className="p-8 rounded-2xl bg-red-950/30 border border-red-500/30">
          <h3 className="text-xl font-bold text-red-400">Traditional Broker</h3>
          <p className="text-3xl font-extrabold mt-4">₹5,50,000</p>
          <ul className="mt-4 space-y-2 text-sm text-gray-400">
            <li>❌ 3-tier commission markups</li>
            <li>❌ Hand-written bill (No GST ITC)</li>
            <li>❌ Broker disappears after delivery</li>
          </ul>
        </div>
        <div className="p-8 rounded-2xl bg-emerald-950/30 border border-emerald-500/40">
          <h3 className="text-xl font-bold text-emerald-400">Gearo AI Direct</h3>
          <p className="text-3xl font-extrabold mt-4 text-emerald-400">₹4,65,000</p>
          <ul className="mt-4 space-y-2 text-sm text-gray-300">
            <li>✔ Direct Bhosari MIDC factory rate</li>
            <li>✔ 100% Valid GST Tax Invoice</li>
            <li>✔ Single accountable partner for warranty</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
