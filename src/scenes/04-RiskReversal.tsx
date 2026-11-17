import React from 'react';

export const RiskReversalScene: React.FC = () => {
  return (
    <div className="w-full h-full bg-slate-900 flex flex-col items-center justify-center text-white px-12">
      <h2 className="text-4xl font-bold mb-4">Three Guarantees Behind Every Order</h2>
      <p className="text-gray-400 mb-12">One accountable seller of record.</p>
      <div className="grid grid-cols-3 gap-6 max-w-5xl w-full">
        <div className="p-6 rounded-xl bg-slate-800 border border-slate-700">
          <div className="text-3xl mb-3">📄</div>
          <h4 className="font-bold text-lg mb-1">100% GST Invoice</h4>
          <p className="text-xs text-gray-400">Save up to 18% in ITC directly.</p>
        </div>
        <div className="p-6 rounded-xl bg-slate-800 border border-slate-700">
          <div className="text-3xl mb-3">🛡️</div>
          <h4 className="font-bold text-lg mb-1">1-Year Warranty</h4>
          <p className="text-xs text-gray-400">Backed and serviced by Gearo AI.</p>
        </div>
        <div className="p-6 rounded-xl bg-slate-800 border border-slate-700">
          <div className="text-3xl mb-3">🚚</div>
          <h4 className="font-bold text-lg mb-1">Installation & Spares</h4>
          <p className="text-xs text-gray-400">Doorstep setup & genuine parts.</p>
        </div>
      </div>
    </div>
  );
};
