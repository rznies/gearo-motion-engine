import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance animations
  const badgeSpring = spring({ frame: frame - 5, fps, config: { damping: 14, stiffness: 120 } });
  const titleSpring = spring({ frame: frame - 15, fps, config: { damping: 12, stiffness: 100 } });
  const subSpring = spring({ frame: frame - 30, fps, config: { damping: 14, stiffness: 100 } });
  const statsSpring = spring({ frame: frame - 45, fps, config: { damping: 14, stiffness: 100 } });

  // Subtle background zoom
  const scale = interpolate(frame, [0, 90], [1, 1.04], { extrapolateRight: 'clamp' });

  return (
    <div className="relative w-full h-full bg-[#0D0E10] text-white flex flex-col items-center justify-center overflow-hidden font-sans select-none">
      {/* Industrial Dot Grid Background */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          transform: `scale(${scale})`,
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #E85D24 1px, transparent 0)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Atmospheric Orange Glow */}
      <div
        className="absolute w-[800px] h-[500px] rounded-full pointer-events-none blur-[140px] opacity-25"
        style={{
          background: 'radial-gradient(circle, #E85D24 0%, transparent 70%)',
          transform: `translateY(${interpolate(frame, [0, 90], [20, -20])}px)`,
        }}
      />

      {/* Top Location Pill Badge */}
      <div
        style={{
          opacity: badgeSpring,
          transform: `translateY(${interpolate(badgeSpring, [0, 1], [-20, 0])}px)`,
        }}
        className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#1A1D20] border border-[#2A2E33] shadow-lg mb-8"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-[#E85D24] animate-pulse" />
        <span className="text-[#E85D24] font-semibold text-sm tracking-wider uppercase">
          Bhosari MIDC · Industrial Procurement
        </span>
      </div>

      {/* Main Punchy Kinetic Hook */}
      <div
        style={{
          opacity: titleSpring,
          transform: `translateY(${interpolate(titleSpring, [0, 1], [30, 0])}px)`,
        }}
        className="text-center max-w-5xl px-8"
      >
        <h1 className="text-6xl font-black leading-tight tracking-tight">
          Why pay{' '}
          <span className="relative inline-block px-3 py-1 text-[#EF4444] bg-[#EF4444]/10 rounded-xl border border-[#EF4444]/30">
            25% middleman markups
          </span>
          <br />
          for workshop machinery?
        </h1>
      </div>

      {/* Subtitle */}
      <div
        style={{
          opacity: subSpring,
          transform: `translateY(${interpolate(subSpring, [0, 1], [20, 0])}px)`,
        }}
        className="mt-6 text-center max-w-3xl px-6"
      >
        <p className="text-2xl text-gray-400 font-normal leading-relaxed">
          Traditional brokers take huge cuts with zero accountability.
          <br />
          <span className="text-white font-medium">
            Gearo AI connects you directly to verified Pune machinery manufacturers.
          </span>
        </p>
      </div>

      {/* Bottom Value Props Banner */}
      <div
        style={{
          opacity: statsSpring,
          transform: `translateY(${interpolate(statsSpring, [0, 1], [25, 0])}px)`,
        }}
        className="mt-12 flex items-center gap-8"
      >
        <div className="flex items-center gap-3 px-6 py-3 rounded-xl bg-[#16191D] border border-[#2A2E33]">
          <span className="text-[#E85D24] text-xl font-bold">0%</span>
          <span className="text-gray-300 text-sm font-medium">Broker Commission</span>
        </div>
        <div className="flex items-center gap-3 px-6 py-3 rounded-xl bg-[#16191D] border border-[#2A2E33]">
          <span className="text-[#10B981] text-xl font-bold">100%</span>
          <span className="text-gray-300 text-sm font-medium">GST Tax Invoices</span>
        </div>
        <div className="flex items-center gap-3 px-6 py-3 rounded-xl bg-[#16191D] border border-[#2A2E33]">
          <span className="text-[#E85D24] text-xl font-bold">1-Year</span>
          <span className="text-gray-300 text-sm font-medium">Factory Warranty</span>
        </div>
      </div>
    </div>
  );
};
