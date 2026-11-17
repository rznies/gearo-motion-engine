import React from 'react';
import { UIChrome } from '@/components/chrome/UIChrome';

export const CatalogSearchScene: React.FC = () => {
  return (
    <div className="w-full h-full bg-slate-900 flex items-center justify-center p-8">
      <UIChrome url="https://gearo.ai/products">
        <div className="p-8">
          <div className="max-w-xl mx-auto mb-8">
            <div className="h-12 bg-white rounded-xl border-2 border-gearo-orange shadow-lg flex items-center px-4">
              <span className="text-gray-400 mr-3">🔍</span>
              <span className="text-gray-900 font-semibold text-lg">
                Universal Knee Type Milling Machine...
              </span>
            </div>
          </div>
          <div className="text-center text-sm text-gray-500">
            [Catalog Search Simulation Beat]
          </div>
        </div>
      </UIChrome>
    </div>
  );
};
