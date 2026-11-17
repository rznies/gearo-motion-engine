import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export const RiskReversalScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance springs
  const headerSpring = spring({ frame: frame - 5, fps, config: { damping: 14, stiffness: 100 } });
  const card1Spring = spring({ frame: frame - 15, fps, config: { damping: 13, stiffness: 100 } });
  const card2Spring = spring({ frame: frame - 28, fps, config: { damping: 13, stiffness: 100 } });
  const card3Spring = spring({ frame: frame - 41, fps, config: { damping: 13, stiffness: 100 } });
  const footerSpring = spring({ frame: frame - 55, fps, config: { damping: 14, stiffness: 100 } });

  const cards = [
    {
      spring: card1Spring,
      icon: '📄',
      tag: '100% LEGITIMATE',
      title: '100% GST Invoicing',
      highlight: 'Save up to 18% in ITC',
      desc: 'Never risk GST scrutiny with fake or cash bills. Every machine ships with a verified B2B GST tax invoice valid for Input Tax Credit.',
      borderAccent: 'border-emerald-500/40',
      badgeBg: 'bg-emerald-950/60 text-emerald-400 border-emerald-800/40',
    },
    {
      spring: card2Spring,
      icon: '🔧',
      tag: 'FACTORY TECHNICIANS',
      title: 'Bhosari Engineer Support',
      highlight: 'On-Site Setup & Levelling',
      desc: 'Our certified Bhosari MIDC engineers handle doorstep machine delivery, precision levelling, and live first-article test runs.',
      borderAccent: 'border-[#E85D24]/50',
      badgeBg: 'bg-orange-950/60 text-[#E85D24] border-orange-800/40',
    },
    {
      spring: card3Spring,
      icon: '⚡',
      tag: 'ZERO DOWNTIME',
      title: '48-Hour Spare Parts',
      highlight: 'Bhosari Warehouse Dispatch',
      desc: 'Keep spindles turning. Genuine factory spare parts, collets, and electronic components dispatched in under 48 hours.',
      borderAccent: 'border-blue-500/40',
      badgeBg: 'bg-blue-950/60 text-blue-400 border-blue-800/40',
    },
  ];

  return (
    <div className="relative w-full h-full bg-[#0D0E10] text-white flex flex-col items-center justify-center p-12 overflow-hidden select-none font-sans">
      {/* Background glow */}
      <div
        className="absolute w-[900px] h-[500px] rounded-full pointer-events-none blur-[140px] opacity-20"
        style={{
          background: 'radial-gradient(circle, #E85D24 0%, transparent 70%)',
          transform: 'translateY(-60px)',
        }}
      />

      {/* Header */}
      <div
        style={{
          opacity: headerSpring,
          transform: `translateY(${interpolate(headerSpring, [0, 1], [-20, 0])}px)`,
        }}
        className="text-center mb-12"
      >
        <div className="inline-block px-4 py-1.5 rounded-full bg-[#1A1D20] border border-[#2A2E33] text-[#E85D24] text-xs font-bold tracking-wider uppercase mb-3">
          Risk-Free Machinery Procurement
        </div>
        <h2 className="text-5xl font-black tracking-tight">
          Three Guarantees Behind Every Machine
        </h2>
        <p className="text-lg text-gray-400 mt-2">
          One accountable Pune partner — no untraceable brokers or middlemen
        </p>
      </div>

      {/* 3 Pillars Grid */}
      <div className="grid grid-cols-3 gap-6 max-w-6xl w-full">
        {cards.map((c, i) => (
          <div
            key={i}
            style={{
              opacity: c.spring,
              transform: `translateY(${interpolate(c.spring, [0, 1], [40, 0])}px)`,
            }}
            className={`bg-[#16181B] border ${c.borderAccent} rounded-3xl p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden`}
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-4xl">{c.icon}</span>
                <span
                  className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${c.badgeBg}`}
                >
                  {c.tag}
                </span>
              </div>

              <h3 className="text-2xl font-black text-white tracking-tight">{c.title}</h3>
              <div className="text-sm font-bold text-gray-300 mt-1 mb-4">{c.highlight}</div>

              <p className="text-xs text-gray-400 leading-relaxed">{c.desc}</p>
            </div>

            <div className="mt-8 pt-4 border-t border-[#2A2E33]/60 flex items-center gap-2 text-xs text-gray-400">
              <span className="text-[#10B981] font-bold">✔</span>
              <span>Guaranteed by Gearo AI</span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Assurance Banner */}
      <div
        style={{
          opacity: footerSpring,
          transform: `translateY(${interpolate(footerSpring, [0, 1], [20, 0])}px)`,
        }}
        className="mt-10 px-8 py-3 rounded-full bg-[#1A1D20] border border-[#2A2E33] text-gray-300 text-sm font-medium flex items-center gap-4"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
        <span>Direct Factory Invoicing · Bhosari MIDC Service Network · OEM Warranty Coverage</span>
      </div>
    </div>
  );
};
