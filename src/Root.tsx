import React from 'react';
import { Composition, Sequence } from 'remotion';
import { VIDEO_CONFIG } from '@/theme/tokens';
import { HookScene } from '@/scenes/01-Hook';
import { CatalogSearchScene } from '@/scenes/02-CatalogSearch';
import { DirectPricingScene } from '@/scenes/03-DirectPricing';
import { RiskReversalScene } from '@/scenes/04-RiskReversal';
import { OutroCTAScene } from '@/scenes/05-OutroCTA';

export const MainComposition: React.FC = () => {
  return (
    <>
      <Sequence from={0} durationInFrames={60 * 4}>
        <HookScene />
      </Sequence>
      <Sequence from={60 * 4} durationInFrames={60 * 8}>
        <CatalogSearchScene />
      </Sequence>
      <Sequence from={60 * 12} durationInFrames={60 * 8}>
        <DirectPricingScene />
      </Sequence>
      <Sequence from={60 * 20} durationInFrames={60 * 8}>
        <RiskReversalScene />
      </Sequence>
      <Sequence from={60 * 28} durationInFrames={60 * 7}>
        <OutroCTAScene />
      </Sequence>
    </>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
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
