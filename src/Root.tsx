import React from 'react';
import { Composition, Sequence, useVideoConfig } from 'remotion';
import { VIDEO_CONFIG } from '@/theme/tokens';
import { HookScene } from '@/scenes/01-Hook';
import { CatalogSearchScene } from '@/scenes/02-CatalogSearch';
import { DirectPricingScene } from '@/scenes/03-DirectPricing';
import { RiskReversalScene } from '@/scenes/04-RiskReversal';
import { OutroCTAScene } from '@/scenes/05-OutroCTA';

export const MainComposition: React.FC = () => {
  const { width, height } = useVideoConfig();
  const isVertical = height > width;

  const content = (
    <>
      {/* Scene 1: Hook (0-90 frames / 3.0s) */}
      <Sequence from={0} durationInFrames={90}>
        <HookScene />
      </Sequence>

      {/* Scene 2: Catalog Search (90-240 frames / 5.0s) */}
      <Sequence from={90} durationInFrames={150}>
        <CatalogSearchScene />
      </Sequence>

      {/* Scene 3: Direct Pricing (240-390 frames / 5.0s) */}
      <Sequence from={240} durationInFrames={150}>
        <DirectPricingScene />
      </Sequence>

      {/* Scene 4: Risk Reversal (390-510 frames / 4.0s) */}
      <Sequence from={390} durationInFrames={120}>
        <RiskReversalScene />
      </Sequence>

      {/* Scene 5: Outro CTA (510-630 frames / 4.0s) */}
      <Sequence from={510} durationInFrames={120}>
        <OutroCTAScene />
      </Sequence>
    </>
  );

  if (isVertical) {
    const scale = width / 1920;
    return (
      <div className="w-full h-full bg-[#0D0E10] flex flex-col items-center justify-between overflow-hidden select-none font-sans">
        {/* Top Vertical Brand Header */}
        <div className="w-full py-8 px-10 flex items-center justify-between border-b border-[#2A2E33] bg-[#111315] z-20">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-[#E85D24] animate-pulse" />
            <span className="text-[#E85D24] font-black text-2xl tracking-tight">GEARO AI</span>
          </div>
          <span className="text-gray-400 text-sm font-semibold uppercase tracking-wider">
            Bhosari MIDC Direct Hub
          </span>
        </div>

        {/* Scaled Center Stage */}
        <div
          className="flex-1 flex items-center justify-center overflow-hidden"
          style={{
            width: 1920,
            height: 1080,
            transform: `scale(${scale})`,
            transformOrigin: 'center center',
          }}
        >
          {content}
        </div>

        {/* Bottom Vertical CTA Footer */}
        <div className="w-full py-8 px-10 flex items-center justify-between border-t border-[#2A2E33] bg-[#111315] z-20">
          <span className="text-gray-300 text-sm font-medium">
            WhatsApp Inquiry: +91 97306 94934
          </span>
          <span className="px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 text-xs font-bold border border-emerald-800">
            100% GST Tax Invoices
          </span>
        </div>
      </div>
    );
  }

  return <div className="w-full h-full bg-[#0D0E10] overflow-hidden">{content}</div>;
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Primary Landscape 16:9 Master Composition */}
      <Composition
        id="GearoProductPromoLandscape"
        component={MainComposition}
        durationInFrames={VIDEO_CONFIG.durationInFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />

      {/* Vertical 9:16 Mobile / Reels Composition */}
      <Composition
        id="GearoProductPromoVertical"
        component={MainComposition}
        durationInFrames={VIDEO_CONFIG.durationInFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.vertical.width}
        height={VIDEO_CONFIG.vertical.height}
      />

      {/* Aliases for backwards compatibility with default scripts */}
      <Composition
        id="GearoPromo"
        component={MainComposition}
        durationInFrames={VIDEO_CONFIG.durationInFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
      <Composition
        id="GearoPromoVertical"
        component={MainComposition}
        durationInFrames={VIDEO_CONFIG.durationInFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.vertical.width}
        height={VIDEO_CONFIG.vertical.height}
      />
    </>
  );
};
