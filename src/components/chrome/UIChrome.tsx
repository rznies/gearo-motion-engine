import React from 'react';
import { GEARO_BRAND } from '@/theme/tokens';

export interface UIChromeProps {
  url?: string;
  children: React.ReactNode;
  activeTab?: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * UIChrome provides a high-fidelity macOS/browser window frame
 * that simulates a realistic desktop browser viewing gearo.ai
 */
export const UIChrome: React.FC<UIChromeProps> = ({
  url = 'https://gearo.ai/catalog/machinery',
  children,
  className = '',
  style,
}) => {
  return (
    <div
      style={style}
      className={`w-[1600px] h-[920px] rounded-2xl bg-white shadow-2xl border border-gray-300 overflow-hidden flex flex-col font-sans ${className}`}
    >
      {/* Window Title Bar */}
      <div className="h-12 bg-[#F1F3F5] border-b border-gray-200 px-5 flex items-center justify-between select-none">
        {/* macOS Window Controls */}
        <div className="flex items-center space-x-2.5 w-24">
          <div className="w-3.5 h-3.5 rounded-full bg-[#FF5F56] border border-[#E0443E]" />
          <div className="w-3.5 h-3.5 rounded-full bg-[#FFBD2E] border border-[#DEA123]" />
          <div className="w-3.5 h-3.5 rounded-full bg-[#27C93F] border border-[#1AAB29]" />
        </div>

        {/* Address Bar */}
        <div className="flex-1 max-w-2xl mx-6">
          <div className="h-8 bg-white rounded-lg border border-gray-200 flex items-center px-3.5 text-xs text-gray-600 shadow-sm">
            <span className="text-emerald-500 mr-2">🔒</span>
            <span className="text-gray-900 font-medium tracking-tight">{url}</span>
          </div>
        </div>

        {/* Branding Indicator */}
        <div className="text-xs font-bold text-[#E85D24] tracking-wider uppercase">
          {GEARO_BRAND.domain}
        </div>
      </div>

      {/* Main Browser Viewport */}
      <div className="flex-1 overflow-hidden relative bg-[#F8F9FA] flex flex-col">
        {children}
      </div>
    </div>
  );
};
