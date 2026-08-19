import React, { useState } from 'react';
import { X, Shield, Building2, Sparkles, Save, CheckCircle2, TrendingUp, AlertTriangle } from 'lucide-react';
import { InflationHedgeItem, Currency, Language } from '../../types';
import { translations } from '../../translations';
import { formatCurrency } from '../../data/initialData';

interface InflationShieldModalProps {
  isOpen: boolean;
  onClose: () => void;
  inflationHedges: InflationHedgeItem[];
  onSave: (updatedHedges: InflationHedgeItem[]) => void;
  currency: Currency;
  language: Language;
}

export const InflationShieldModal: React.FC<InflationShieldModalProps> = ({
  isOpen,
  onClose,
  inflationHedges,
  onSave,
  currency,
  language,
}) => {
  if (!isOpen) return null;
  const t = translations[language];

  const reItem = inflationHedges.find((h) => h.id === 'real-estate') || inflationHedges[0];
  const goldItem = inflationHedges.find((h) => h.id === 'gold') || inflationHedges[1];

  const [reAllocation, setReAllocation] = useState(reItem.allocationPercent);
  const [reAmountUSD, setReAmountUSD] = useState(reItem.amountUSD);
  const [goldAllocation, setGoldAllocation] = useState(goldItem.allocationPercent);
  const [goldAmountUSD, setGoldAmountUSD] = useState(goldItem.amountUSD);
  const [expectedInflation, setExpectedInflation] = useState(4.5);
  const [isSaved, setIsSaved] = useState(false);

  const totalShieldUSD = reAmountUSD + goldAmountUSD;
  const totalPercent = reAllocation + goldAllocation;

  const handleSave = () => {
    const updated: InflationHedgeItem[] = [
      {
        ...reItem,
        allocationPercent: reAllocation,
        amountUSD: reAmountUSD,
        amountVND: reAmountUSD * 25000,
      },
      {
        ...goldItem,
        allocationPercent: goldAllocation,
        amountUSD: goldAmountUSD,
        amountVND: goldAmountUSD * 25000,
      },
    ];
    onSave(updated);
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0b1626] border border-teal-500/40 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#07101d]">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-teal-500/15 border border-teal-500/30 text-teal-300">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-teal-400 font-mono">
                {language === 'vi' ? 'Cấu hình Phòng Thủ Lạm Phát' : 'Inflation Shield Configuration'}
              </span>
              <h3 className="text-lg font-bold text-slate-100 font-display">
                {t.subnavInflationShield}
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
          <div className="p-4 rounded-xl bg-gradient-to-r from-teal-950/60 to-slate-900 border border-teal-500/30 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-300">
                {language === 'vi' ? 'Tổng giá trị danh mục lá chắn' : 'Total Shield Asset Value'}
              </p>
              <p className="text-xl font-bold text-amber-300 font-mono mt-0.5">
                {formatCurrency(totalShieldUSD, currency)}
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-300">{language === 'vi' ? 'Tỷ lệ phòng hộ' : 'Shield Ratio'}</span>
              <p className="text-xl font-bold text-teal-300 font-mono">{totalPercent}%</p>
            </div>
          </div>

          {/* Form 1: Real Estate */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
            <div className="flex items-center space-x-2 text-teal-300 font-bold text-sm">
              <Building2 className="w-4 h-4 text-teal-400" />
              <span>{t.realEstate}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  {language === 'vi' ? 'Tỷ lệ phân bổ (%)' : 'Allocation (%)'}
                </label>
                <input
                  type="number"
                  value={reAllocation}
                  onChange={(e) => setReAllocation(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-100 text-xs font-mono focus:border-teal-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  {language === 'vi' ? 'Số tiền vốn (USD)' : 'Amount (USD)'}
                </label>
                <input
                  type="number"
                  value={reAmountUSD}
                  onChange={(e) => setReAmountUSD(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-100 text-xs font-mono focus:border-teal-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Form 2: Gold & Precious Metals */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
            <div className="flex items-center space-x-2 text-amber-300 font-bold text-sm">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{t.goldPreciousMetals}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  {language === 'vi' ? 'Tỷ lệ phân bổ (%)' : 'Allocation (%)'}
                </label>
                <input
                  type="number"
                  value={goldAllocation}
                  onChange={(e) => setGoldAllocation(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-100 text-xs font-mono focus:border-amber-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  {language === 'vi' ? 'Số tiền vốn (USD)' : 'Amount (USD)'}
                </label>
                <input
                  type="number"
                  value={goldAmountUSD}
                  onChange={(e) => setGoldAmountUSD(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-100 text-xs font-mono focus:border-amber-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Form 3: Expected Inflation Rate */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-300 font-semibold">
                {language === 'vi' ? 'Tỷ lệ lạm phát kỳ vọng (%/năm):' : 'Expected Annual Inflation Rate (%):'}
              </span>
              <span className="text-amber-400 font-mono font-bold">{expectedInflation}%</span>
            </div>
            <input
              type="range"
              min="1"
              max="15"
              step="0.5"
              value={expectedInflation}
              onChange={(e) => setExpectedInflation(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
            <p className="text-[11px] text-slate-400 italic mt-1">
              💡 {language === 'vi'
                ? `Với lạm phát ${expectedInflation}%/năm, danh mục BĐS dòng tiền & Vàng giúp duy trì sức mua của tài sản sau 10 năm.`
                : `At ${expectedInflation}% inflation, Real Estate & Gold shield maintain asset purchasing power over 10 years.`}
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
            className="px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-400 hover:to-emerald-500 text-slate-950 shadow-lg flex items-center space-x-2 transition-all cursor-pointer"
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
