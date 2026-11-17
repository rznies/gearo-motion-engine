import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export const DirectPricingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Staggered springs
  const headerSpring = spring({ frame: frame - 5, fps, config: { damping: 14, stiffness: 100 } });
  const brokerSpring = spring({ frame: frame - 20, fps, config: { damping: 13, stiffness: 90 } });
  const gearoSpring = spring({ frame: frame - 35, fps, config: { damping: 13, stiffness: 90 } });
  const savingsSpring = spring({ frame: frame - 55, fps, config: { damping: 12, stiffness: 110 } });

  // Pulsing scale for winner badge
  const pulse = interpolate(Math.sin((frame / 15) * Math.PI), [-1, 1], [0.98, 1.02]);

  return (
    <div className="relative w-full h-full bg-[#0D0E10] text-white flex flex-col items-center justify-center p-12 overflow-hidden select-none font-sans">
      {/* Background glow */}
      <div
        className="absolute w-[1000px] h-[500px] rounded-full pointer-events-none blur-[150px] opacity-20"
        style={{
          background: 'radial-gradient(circle, #E85D24 0%, transparent 70%)',
          transform: 'translateY(-50px)',
        }}
      />

      {/* Header */}
      <div
        style={{
          opacity: headerSpring,
          transform: `translateY(${interpolate(headerSpring, [0, 1], [-20, 0])}px)`,
        }}
        className="text-center mb-10"
      >
        <div className="inline-block px-4 py-1.5 rounded-full bg-[#1A1D20] border border-[#2A2E33] text-[#E85D24] text-xs font-bold tracking-wider uppercase mb-3">
          Transparent Cost Breakdown
        </div>
        <h2 className="text-5xl font-black tracking-tight">
          Traditional Broker vs. Gearo Direct
        </h2>
        <p className="text-lg text-gray-400 mt-2">
          Compare total machine acquisition cost for Indian workshop owners
        </p>
      </div>

      {/* Side-by-Side Comparison Matrix */}
      <div className="grid grid-cols-2 gap-8 max-w-5xl w-full">
        {/* Left Column: Traditional Broker (Warning / Red) */}
        <div
          style={{
            opacity: brokerSpring,
            transform: `translateX(${interpolate(brokerSpring, [0, 1], [-40, 0])}px)`,
          }}
          className="relative bg-[#16181B] border border-red-900/40 rounded-3xl p-8 flex flex-col justify-between shadow-2xl"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-red-400 uppercase tracking-wider px-3 py-1 bg-red-950/60 rounded-full border border-red-800/50">
                Traditional Offline Broker
              </span>
              <span className="text-xs text-gray-500">Unregulated</span>
            </div>

            <div className="text-gray-400 text-sm">Quoted Buyer Price</div>
            <div className="text-4xl font-black text-red-400 mt-1">₹3,20,000</div>
            <div className="text-xs text-red-300/80 mt-1">+ Hidden commission markups</div>

            <div className="h-px bg-red-950/80 my-6" />

            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-red-500 font-bold text-base">✕</span>
                <span>
                  <strong className="text-white">Cash "Kachha" Bill:</strong> 0% GST Input Tax Credit (Loss of ₹44,100)
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 font-bold text-base">✕</span>
                <span>
                  <strong className="text-white">Ghost Broker Risk:</strong> Middleman disappears after taking his cut
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 font-bold text-base">✕</span>
                <span>
                  <strong className="text-white">Zero Warranty:</strong> Factory refuses warranty claims made via unauthorized dealers
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 font-bold text-base">✕</span>
                <span>
                  <strong className="text-white">Delivery Delays:</strong> Up to 4-6 weeks waiting for stock to be sourced
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column: Gearo AI Direct (Winner / Industrial Orange & Green) */}
        <div
          style={{
            opacity: gearoSpring,
            transform: `translateX(${interpolate(gearoSpring, [0, 1], [40, 0])}px)`,
          }}
          className="relative bg-[#1A1D21] border-2 border-[#E85D24] rounded-3xl p-8 flex flex-col justify-between shadow-2xl shadow-[#E85D24]/10"
        >
          {/* Winner Pill Badge */}
          <div className="absolute -top-3.5 right-6 px-4 py-1 rounded-full bg-[#E85D24] text-white text-xs font-black tracking-wide shadow-lg uppercase">
            Direct Bhosari Factory Supply
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-[#10B981] uppercase tracking-wider px-3 py-1 bg-emerald-950/60 rounded-full border border-emerald-800/50">
                Gearo AI Direct
              </span>
              <span className="text-xs text-[#10B981] font-semibold">Verified MIDC Rate</span>
            </div>

            <div className="text-gray-400 text-sm">Direct Ex-Factory Price</div>
            <div className="text-4xl font-black text-[#10B981] mt-1">₹2,45,000</div>
            <div className="text-xs text-emerald-400 mt-1">+ Full 18% GST Input Credit Claimable</div>

            <div className="h-px bg-[#2A2E33] my-6" />

            <ul className="space-y-4 text-sm text-gray-200">
              <li className="flex items-start gap-3">
                <span className="text-[#10B981] font-bold text-base">✔</span>
                <span>
                  <strong className="text-white">100% Valid GST Tax Invoice:</strong> Direct ITC claim saves ₹44,100 on tax
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#10B981] font-bold text-base">✔</span>
                <span>
                  <strong className="text-white">Direct Ex-Factory Pricing:</strong> Completely eliminates 25% broker markup
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#10B981] font-bold text-base">✔</span>
                <span>
                  <strong className="text-white">1-Year OEM Warranty:</strong> Backed directly by Bhosari manufacturing team
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#10B981] font-bold text-base">✔</span>
                <span>
                  <strong className="text-white">Immediate Dispatch:</strong> 48-Hour delivery directly from Bhosari MIDC hub
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Floating Animated Savings Banner */}
      <div
        style={{
          opacity: savingsSpring,
          transform: `scale(${interpolate(savingsSpring, [0, 1], [0.85, 1]) * pulse})`,
        }}
        className="mt-8 max-w-5xl w-full bg-gradient-to-r from-[#E85D24] via-[#D44F18] to-[#10B981] p-[2px] rounded-2xl shadow-2xl"
      >
        <div className="bg-[#111315] rounded-2xl px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-3xl">💰</span>
            <div>
              <div className="text-base font-black text-white">
                Total Direct Purchase Benefit: <span className="text-[#10B981]">₹1,19,100 Net Savings</span>
              </div>
              <div className="text-xs text-gray-400">
                ₹75,000 Direct Price Discount + ₹44,100 Input Tax Credit back in your bank account
              </div>
            </div>
          </div>
          <div className="px-5 py-2 rounded-xl bg-[#E85D24] text-white font-black text-sm tracking-wide uppercase">
            Instant 37% Net ROI
          </div>
        </div>
      </div>
    </div>
  );
};
