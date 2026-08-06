import React from 'react';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UpgradeModal: React.FC<UpgradeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="glass-panel bg-white/95 rounded-3xl max-w-lg w-full p-8 border border-[#8455ef]/30 shadow-2xl animate-fade-in-up relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-40 h-40 bg-[#8455ef]/20 rounded-full blur-2xl pointer-events-none" />

        <div className="flex justify-between items-start mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-[#8455ef]/10 text-[#6b38d4] text-xs font-bold px-3 py-1 rounded-full mb-2">
              <span className="material-symbols-outlined text-sm">auto_awesome</span>
              ALBLA Pro Executive
            </div>
            <h3 className="font-headline text-2xl font-bold text-[#191c1e]">
              Upgrade to Pro Coach
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-[#737687] hover:text-[#191c1e] p-1 rounded-full hover:bg-[#e0e3e5]"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <p className="text-sm text-[#424656] mb-6">
          Unlock unlimited RCFE plan generation, instant Title 22 regulation audit, multi-facility staff tracking, and priority Gemini 3.6 Pro AI response speed.
        </p>

        <div className="space-y-3 mb-8">
          {[
            'Unlimited Professor Lawrence AI Coach Consultation',
            'Automated LIC 200 Plan of Operation Document Generator',
            'Live Title 22 Physical Plant Mock LPA Inspections',
            'Full 40-Hour Staff Training Tracking & Auto-Certificates',
          ].map((feature, idx) => (
            <div key={idx} className="flex items-center gap-3 text-sm font-semibold text-[#191c1e]">
              <span className="w-5 h-5 rounded-full bg-[#d4ffe5] text-[#006444] flex items-center justify-center text-xs font-bold">
                ✓
              </span>
              {feature}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between p-4 bg-[#f2f4f6] rounded-2xl mb-6 border border-[#c2c6d8]/40">
          <div>
            <span className="text-2xl font-extrabold text-[#191c1e]">$49</span>
            <span className="text-xs text-[#737687] font-medium"> / month</span>
            <p className="text-[11px] text-[#006444] font-bold">7-Day Free Trial Included</p>
          </div>
          <span className="text-xs bg-[#0a63ff] text-white px-3 py-1 rounded-full font-bold">
            Popular Choice
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              alert("Pro Subscription activated! Enjoy full Professor Lawrence AI Coach suite.");
              onClose();
            }}
            className="flex-1 bg-gradient-to-r from-[#004dcd] to-[#6b38d4] text-white rounded-xl py-3.5 px-4 font-bold text-sm shadow-lg hover:shadow-xl transition-all ai-glow"
          >
            Start 7-Day Free Trial
          </button>
          <button
            onClick={onClose}
            className="px-4 py-3.5 text-xs font-bold text-[#737687] hover:bg-[#e0e3e5] rounded-xl"
          >
            Maybe Later
          </button>
        </div>
      </div>
    </div>
  );
};
