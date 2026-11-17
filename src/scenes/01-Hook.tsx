import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{ opacity }}
      className="w-full h-full bg-gearo-dark flex flex-col items-center justify-center text-white font-sans px-12"
    >
      <div className="inline-block px-4 py-1.5 rounded-full bg-gearo-orange/20 text-gearo-orange text-sm font-semibold tracking-wide uppercase mb-6">
        Industrial Procurement · India
      </div>
      <h1 className="text-6xl font-extrabold text-center max-w-4xl leading-tight">
        Buying Factory Machinery Shouldn't Be a{' '}
        <span className="text-gearo-orange underline decoration-wavy">
          Gamble
        </span>
        .
      </h1>
      <p className="mt-6 text-xl text-gray-400 max-w-2xl text-center">
        No broker markups. No missing GST invoices. Just direct procurement from
        10,000+ verified Indian manufacturers.
      </p>
    </div>
  );
};
