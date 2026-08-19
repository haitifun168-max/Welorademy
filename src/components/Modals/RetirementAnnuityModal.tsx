import React, { useState } from 'react';
import { X, Shield, DollarSign, Calculator, Save, CheckCircle2, HeartPulse, User } from 'lucide-react';
import { AnnuityPlanData, Currency, Language } from '../../types';
import { translations } from '../../translations';
import { formatCurrency } from '../../data/initialData';

interface RetirementAnnuityModalProps {
  isOpen: boolean;
  onClose: () => void;
  annuityPlan: AnnuityPlanData;
  onSave: (updatedPlan: AnnuityPlanData) => void;
  currency: Currency;
  language: Language;
}

export const RetirementAnnuityModal: React.FC<RetirementAnnuityModalProps> = ({
  isOpen,
  onClose,
  annuityPlan,
  onSave,
  currency,
  language,
}) => {
  if (!isOpen) return null;
  const t = translations[language];

  const [principalUSD, setPrincipalUSD] = useState(annuityPlan.principalUSD);
  const [guaranteedMonthlyUSD, setGuaranteedMonthlyUSD] = useState(annuityPlan.guaranteedMonthlyUSD);
  const [retirementAge, setRetirementAge] = useState(60);
  const [annuityYieldPercent, setAnnuityYieldPercent] = useState(5.5);
  const [isSaved, setIsSaved] = useState(false);

  // Recalculate estimated monthly pension based on yield and principal
  const calculatedMonthlyUSD = Math.round((principalUSD * (annuityYieldPercent / 100)) / 12);

  const handleSave = () => {
    const updated: AnnuityPlanData = {
      ...annuityPlan,
      principalUSD: principalUSD,
      principalVND: principalUSD * 25000,
      guaranteedMonthlyUSD: guaranteedMonthlyUSD > 0 ? guaranteedMonthlyUSD : calculatedMonthlyUSD,
      guaranteedMonthlyVND: (guaranteedMonthlyUSD > 0 ? guaranteedMonthlyUSD : calculatedMonthlyUSD) * 25000,
    };
    onSave(updated);
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0b1626] border border-amber-500/40 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl gold-glow">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#07101d]">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 font-mono">
                {language === 'vi' ? 'Cấu hình Niên Kim & Hưu Trí' : 'Annuity & Retirement Plan'}
              </span>
              <h3 className="text-lg font-bold text-slate-100 font-display">
                {t.annuityPlan}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto custom-scrollbar">
          {/* Summary Box */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-amber-950/60 to-slate-900 border border-amber-500/30 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-300">
                {t.projectedMonthlyIncome}
              </p>
              <p className="text-2xl font-bold text-amber-400 font-mono mt-0.5">
                {formatCurrency(guaranteedMonthlyUSD, currency)} / {language === 'vi' ? 'tháng' : 'mo'}
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs text-emerald-400 font-bold">({t.guaranteedForLife})</span>
              <p className="text-xs text-slate-400 font-mono mt-1">
                {t.annuityInvestment}: <strong className="text-slate-100">{formatCurrency(principalUSD, currency)}</strong>
              </p>
            </div>
          </div>

          {/* Inputs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
              <label className="block text-xs text-slate-400 font-semibold">
                {language === 'vi' ? 'Tổng Vốn Tích Lũy Hưu Trí (USD)' : 'Retirement Capital Principal (USD)'}
              </label>
              <input
                type="number"
                value={principalUSD}
                onChange={(e) => setPrincipalUSD(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-100 text-xs font-mono focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
              <label className="block text-xs text-slate-400 font-semibold">
                {language === 'vi' ? 'Thu Nhập Hưu Trí Hàng Tháng (USD)' : 'Guaranteed Monthly Income (USD)'}
              </label>
              <input
                type="number"
                value={guaranteedMonthlyUSD}
                onChange={(e) => setGuaranteedMonthlyUSD(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-100 text-xs font-mono focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
              <label className="block text-xs text-slate-400 font-semibold">
                {language === 'vi' ? 'Tuổi Nghỉ Hưu Dự Kiến' : 'Target Retirement Age'}
              </label>
              <input
                type="number"
                value={retirementAge}
                onChange={(e) => setRetirementAge(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-100 text-xs font-mono focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
              <label className="block text-xs text-slate-400 font-semibold">
                {language === 'vi' ? 'Lợi Tức Niên Kim Kỳ Vọng (%/năm)' : 'Expected Annuity Yield (%/yr)'}
              </label>
              <input
                type="number"
                step="0.1"
                value={annuityYieldPercent}
                onChange={(e) => setAnnuityYieldPercent(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-100 text-xs font-mono focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Guidance Note */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
            <div className="flex items-center space-x-2 text-amber-300 font-bold text-xs">
              <HeartPulse className="w-4 h-4 text-amber-400" />
              <span>{language === 'vi' ? 'Mục tiêu An dưỡng Tuổi già' : 'Senior Care & Longevity Protection'}</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed pt-1">
              {t.annuityDesc}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-800 bg-[#07101d]">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            {t.close}
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-lg flex items-center space-x-2 transition-all cursor-pointer"
          >
            {isSaved ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>{language === 'vi' ? 'Đã lưu!' : 'Saved!'}</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>{language === 'vi' ? 'Lưu cấu hình' : 'Save Configuration'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
