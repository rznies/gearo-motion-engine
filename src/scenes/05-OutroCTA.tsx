import React from 'react';
import { GEARO_BRAND } from '@/theme/tokens';

export const OutroCTAScene: React.FC = () => {
  return (
    <div className="w-full h-full bg-gearo-dark flex flex-col items-center justify-center text-white px-12">
      <div className="text-4xl font-black text-gearo-orange mb-2">GEARO AI</div>
      <p className="text-xl text-gray-300 mb-8">
        India's Trusted Source for Industrial Machinery & Tools
      </p>
      <div className="px-6 py-3 rounded-xl bg-gearo-orange text-white font-bold text-lg shadow-lg">
        Explore Catalog at {GEARO_BRAND.domain}
      </div>
      <p className="mt-4 text-sm text-gray-400">
        WhatsApp & Call: {GEARO_BRAND.supportPhone} · Bhosari MIDC, Pune
      </p>
    </div>
  );
};
