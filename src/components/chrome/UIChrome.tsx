import React from 'react';
import { GEARO_BRAND } from '@/theme/tokens';

export interface UIChromeProps {
  url?: string;
  children: React.ReactNode;
  activeTab?: string;
}

/**
 * UIChrome provides a high-fidelity macOS/browser window frame
 * that simulates a realistic desktop browser viewing gearo.ai
 */
export const UIChrome: React.FC<UIChromeProps> = ({
  url = 'https://gearo.ai/catalog/machinery',
  children,
}) => {
  return (
    <div className="w-[1600px] h-[900px] rounded-2xl bg-white shadow-2xl border border-gray-200 overflow-hidden flex flex-col font-sans">
      {/* Window Title Bar */}
      <div className="h-12 bg-[#F1F3F5] border-b border-gray-200 px-4 flex items-center justify-between select-none">
        {/* macOS Window Controls */}
        <div className="flex items-center space-x-2 w-20">
          <div className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]" />
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]" />
          <div className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]" />
        </div>

        {/* Address Bar */}
        <div className="flex-1 max-w-xl mx-4">
          <div className="h-8 bg-white rounded-lg border border-gray-200 flex items-center px-3 text-xs text-gray-600 shadow-sm">
            <span className="text-gray-400 mr-2">🔒</span>
            <span className="text-gray-800 font-medium">{url}</span>
          </div>
        </div>

        {/* Branding Indicator */}
        <div className="text-xs font-semibold text-gearo-orange">
          {GEARO_BRAND.domain}
        </div>
      </div>

      {/* Main Browser Viewport */}
      <div className="flex-1 overflow-hidden relative bg-[#F8F9FA]">
        {children}
      </div>
    </div>
  );
};
