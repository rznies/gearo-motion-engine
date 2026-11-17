import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, Img, staticFile } from 'remotion';
import { GEARO_BRAND } from '@/theme/tokens';

export const OutroCTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance springs
  const logoSpring = spring({ frame: frame - 5, fps, config: { damping: 14, stiffness: 100 } });
  const textSpring = spring({ frame: frame - 18, fps, config: { damping: 13, stiffness: 100 } });
  const ctaSpring = spring({ frame: frame - 30, fps, config: { damping: 12, stiffness: 110 } });
  const detailsSpring = spring({ frame: frame - 45, fps, config: { damping: 14, stiffness: 100 } });

  // Pulsing animation for WhatsApp CTA button
  const pulseScale = interpolate(Math.sin((frame / 12) * Math.PI), [-1, 1], [0.98, 1.03]);
  const ringScale = interpolate(frame % 40, [0, 40], [1, 1.35]);
  const ringOpacity = interpolate(frame % 40, [0, 40], [0.6, 0]);

  return (
    <div className="relative w-full h-full bg-[#0D0E10] text-white flex flex-col items-center justify-center p-12 overflow-hidden select-none font-sans">
      {/* Background radial glow */}
      <div
        className="absolute w-[900px] h-[600px] rounded-full pointer-events-none blur-[150px] opacity-25"
        style={{
          background: 'radial-gradient(circle, #E85D24 0%, transparent 70%)',
          transform: `scale(${interpolate(frame, [0, 120], [1, 1.1])})`,
        }}
      />

      {/* Industrial Dot Grid */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #E85D24 1px, transparent 0)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Official Gearo Logo */}
      <div
        style={{
          opacity: logoSpring,
          transform: `scale(${interpolate(logoSpring, [0, 1], [0.85, 1])})`,
        }}
        className="mb-8"
      >
        <Img
          src={staticFile('assets/gearo-logo.png')}
          alt="Gearo AI"
          className="h-16 object-contain drop-shadow-2xl"
        />
      </div>

      {/* Main Punchy Tagline */}
      <div
        style={{
          opacity: textSpring,
          transform: `translateY(${interpolate(textSpring, [0, 1], [20, 0])}px)`,
        }}
        className="text-center max-w-4xl"
      >
        <h2 className="text-4xl font-black tracking-tight text-white">
          Procure Heavy Machinery Direct from{' '}
          <span className="text-[#E85D24]">Bhosari MIDC</span>
        </h2>
        <p className="text-xl text-gray-400 mt-3 font-normal">
          Save up to 25% on Lathes, Milling Machines, VMCs, and Press Brakes.
        </p>
      </div>

      {/* Pulsing WhatsApp CTA Action Button */}
      <div
        style={{
          opacity: ctaSpring,
          transform: `scale(${interpolate(ctaSpring, [0, 1], [0.8, 1]) * pulseScale})`,
        }}
        className="relative mt-10"
      >
        {/* Pulsing Outer Glow Ring */}
        <div
          className="absolute inset-0 rounded-2xl bg-[#10B981] pointer-events-none"
          style={{
            transform: `scale(${ringScale})`,
            opacity: ringOpacity,
          }}
        />

        {/* WhatsApp Button */}
        <div className="relative px-10 py-5 rounded-2xl bg-gradient-to-r from-[#10B981] to-[#059669] text-white font-extrabold text-xl shadow-2xl flex items-center gap-4 cursor-pointer border border-emerald-400/40">
          <span className="text-3xl">💬</span>
          <div className="text-left">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-100">
              Immediate Factory Quotations
            </div>
            <div className="text-2xl font-black">
              Inquire on WhatsApp: {GEARO_BRAND.supportPhone}
            </div>
          </div>
        </div>
      </div>

      {/* Domain & Hub Badges */}
      <div
        style={{
          opacity: detailsSpring,
          transform: `translateY(${interpolate(detailsSpring, [0, 1], [20, 0])}px)`,
        }}
        className="mt-10 flex flex-col items-center gap-4"
      >
        <div className="flex items-center gap-6">
          <div className="px-5 py-2 rounded-xl bg-[#1A1D20] border border-[#2A2E33] text-sm text-gray-300 font-semibold flex items-center gap-2">
            <span className="text-[#E85D24] font-black">🌐</span>
            <span>Visit <strong className="text-white">{GEARO_BRAND.domain}</strong></span>
          </div>

          <div className="px-5 py-2 rounded-xl bg-[#1A1D20] border border-[#2A2E33] text-sm text-gray-300 font-semibold flex items-center gap-2">
            <span className="text-[#10B981] font-black">📍</span>
            <span>Sector 7, Bhosari MIDC, Pune</span>
          </div>
        </div>

        <div className="text-xs text-gray-500 font-medium">
          Verified Machinery Suppliers · Doorstep Delivery Across India · 100% GST Compliant
        </div>
      </div>
    </div>
  );
};
