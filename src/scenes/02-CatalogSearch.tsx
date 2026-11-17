import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, Img, staticFile } from 'remotion';
import { UIChrome } from '@/components/chrome/UIChrome';
import { Cursor } from '@/components/cursor/Cursor';

export const CatalogSearchScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring for browser window
  const windowSpring = spring({ frame, fps, config: { damping: 14, stiffness: 100 } });

  // Search input typing animation
  const fullText = 'Turret Milling Machine';
  const charsTyped = Math.floor(
    interpolate(frame, [15, 45], [0, fullText.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const currentText = fullText.slice(0, charsTyped);

  // Result card entrance spring
  const cardSpring = spring({ frame: frame - 52, fps, config: { damping: 14, stiffness: 110 } });

  // Cursor coordinates path
  // Frame 0-15: move to search bar (x: 750, y: 155)
  // Frame 15-48: stay at search bar
  // Frame 48-55: click search icon
  // Frame 55-95: move to CTA button on product card (x: 1260, y: 550)
  // Frame 95-105: click CTA
  let cursorX = 900;
  let cursorY = 750;
  let clicking = false;

  if (frame < 15) {
    cursorX = interpolate(frame, [0, 15], [1100, 750], { extrapolateRight: 'clamp' });
    cursorY = interpolate(frame, [0, 15], [600, 155], { extrapolateRight: 'clamp' });
  } else if (frame < 48) {
    cursorX = 750 + charsTyped * 11;
    cursorY = 155;
  } else if (frame < 55) {
    cursorX = 1060;
    cursorY = 155;
    clicking = frame >= 50 && frame <= 54;
  } else if (frame < 95) {
    cursorX = interpolate(frame, [55, 95], [1060, 1260], { extrapolateRight: 'clamp' });
    cursorY = interpolate(frame, [55, 95], [155, 550], { extrapolateRight: 'clamp' });
  } else {
    cursorX = 1260;
    cursorY = 550;
    clicking = frame >= 100 && frame <= 106;
  }

  return (
    <div className="relative w-full h-full bg-[#0D0E10] flex items-center justify-center p-8 overflow-hidden select-none">
      {/* Background radial glow */}
      <div
        className="absolute w-[900px] h-[600px] rounded-full pointer-events-none blur-[140px] opacity-20"
        style={{ background: 'radial-gradient(circle, #E85D24 0%, transparent 70%)' }}
      />

      {/* High-Fidelity UI Chrome Container */}
      <UIChrome
        url="https://gearo.ai/catalog/milling-machines"
        style={{
          transform: `scale(${interpolate(windowSpring, [0, 1], [0.94, 1])})`,
          opacity: windowSpring,
        }}
      >
        {/* Gearo Navbar Inside Browser */}
        <div className="h-16 bg-white border-b border-gray-200 px-8 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-8">
            <Img
              src={staticFile('assets/gearo-logo.png')}
              alt="Gearo AI"
              className="h-8 object-contain"
            />
            <div className="flex items-center gap-6 text-sm font-semibold text-gray-700">
              <span className="text-[#E85D24]">Machinery</span>
              <span>Tooling</span>
              <span>Spare Parts</span>
              <span>Bhosari MIDC Hub</span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium text-gray-600">
            <span className="px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
              ● 10,000+ Verified Stock
            </span>
            <span className="px-3 py-1.5 rounded-full bg-gray-100 text-gray-800 font-bold">
              GST ITC Eligible
            </span>
          </div>
        </div>

        {/* Main Search Bar Beat */}
        <div className="px-10 pt-7 pb-4">
          <div className="max-w-3xl mx-auto">
            <div className="h-14 bg-white rounded-2xl border-2 border-[#E85D24] shadow-md flex items-center px-5 justify-between">
              <div className="flex items-center gap-3 flex-1">
                <span className="text-xl text-gray-400">🔍</span>
                <span className="text-gray-900 font-bold text-lg font-mono">
                  {currentText}
                  {frame < 52 && (
                    <span className="inline-block w-2 h-5 bg-[#E85D24] ml-1 animate-pulse" />
                  )}
                </span>
                {charsTyped === 0 && (
                  <span className="text-gray-400 text-base">Search machinery (e.g. Turret Milling, Lathe, VMC)...</span>
                )}
              </div>
              <div className="px-5 py-2 rounded-xl bg-[#E85D24] text-white font-bold text-sm shadow hover:bg-[#D44F18]">
                Search Bhosari Stock
              </div>
            </div>
          </div>
        </div>

        {/* Search Results Area */}
        <div className="flex-1 px-10 pb-8 flex flex-col justify-start">
          {frame >= 50 && (
            <div
              style={{
                opacity: cardSpring,
                transform: `translateY(${interpolate(cardSpring, [0, 1], [30, 0])}px)`,
              }}
              className="max-w-5xl mx-auto w-full"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Verified Bhosari Manufacturer Result · Direct Factory Supply
                </div>
                <div className="text-xs text-emerald-600 font-bold flex items-center gap-1">
                  <span>✔ Verified Physical Stock</span>
                  <span className="text-gray-400 font-normal">· Bhosari MIDC, Pune</span>
                </div>
              </div>

              {/* Product Card */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-xl p-6 flex gap-8 items-center">
                {/* Real Machinery Product Photo */}
                <div className="relative w-64 h-64 flex-shrink-0 bg-white rounded-xl border border-gray-100 p-2 flex items-center justify-center overflow-hidden">
                  <Img
                    src={staticFile('assets/product-1.webp')}
                    alt="Pentagon Turret Milling Machine"
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute top-2 left-2 bg-emerald-600 text-white text-[10px] font-black px-2 py-0.5 rounded shadow">
                    VERIFIED STOCK
                  </div>
                </div>

                {/* Details Column */}
                <div className="flex-1 flex flex-col justify-between h-64">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="px-2.5 py-0.5 rounded bg-orange-100 text-[#E85D24] text-xs font-bold">
                        PENTAGON MACHINERY
                      </span>
                      <span className="px-2.5 py-0.5 rounded bg-gray-100 text-gray-700 text-xs font-medium">
                        Model: 3S Heavy Duty
                      </span>
                    </div>

                    <h2 className="text-2xl font-black text-gray-900 tracking-tight">
                      Pentagon 3S Turret Milling Machine
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">
                      Manufacturer: Pentagon Machinery Corporation · Bhosari MIDC Sector 7, Pune
                    </p>

                    {/* Specification Badges */}
                    <div className="grid grid-cols-3 gap-2.5 mt-4">
                      <div className="bg-gray-50 border border-gray-100 rounded-lg p-2 text-center">
                        <div className="text-[10px] text-gray-400 font-bold uppercase">Table Size</div>
                        <div className="text-xs font-bold text-gray-800">1270 × 254 mm</div>
                      </div>
                      <div className="bg-gray-50 border border-gray-100 rounded-lg p-2 text-center">
                        <div className="text-[10px] text-gray-400 font-bold uppercase">Spindle Taper</div>
                        <div className="text-xs font-bold text-gray-800">ISO 40 / 3 HP</div>
                      </div>
                      <div className="bg-gray-50 border border-gray-100 rounded-lg p-2 text-center">
                        <div className="text-[10px] text-gray-400 font-bold uppercase">Speed Range</div>
                        <div className="text-xs font-bold text-gray-800">16 Steps (Hi/Lo)</div>
                      </div>
                    </div>
                  </div>

                  {/* Price & Direct Purchase Footer */}
                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <div className="flex items-baseline gap-3">
                        <span className="text-3xl font-black text-gray-900">₹2,45,000</span>
                        <span className="text-sm text-gray-400 line-through font-semibold">₹3,20,000</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-700 text-xs font-black">
                          SAVE ₹75,000 (23%)
                        </span>
                      </div>
                      <div className="text-[11px] text-emerald-600 font-semibold mt-0.5">
                        ✔ 100% GST Tax Invoice · Full ₹44,100 Input Tax Credit
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button className="px-6 py-3 rounded-xl bg-[#E85D24] text-white font-bold text-sm shadow-lg hover:bg-[#D44F18] flex items-center gap-2">
                        <span>Procure Direct From Bhosari</span>
                        <span>→</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Animated Mouse Cursor */}
        <Cursor x={cursorX} y={cursorY} clicking={clicking} />
      </UIChrome>
    </div>
  );
};
