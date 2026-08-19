import React, { useState } from 'react';
import { X, Briefcase, Plus, TrendingUp, DollarSign } from 'lucide-react';
import { CashFlowData, Currency, Language } from '../../types';
import { translations } from '../../translations';
import { formatCurrency, USD_TO_VND_RATE } from '../../data/initialData';

interface CashFlowModalProps {
  isOpen: boolean;
  onClose: () => void;
  cashFlow: CashFlowData;
  onUpdate: (updated: CashFlowData) => void;
  currency: Currency;
  language: Language;
}

export const CashFlowModal: React.FC<CashFlowModalProps> = ({
  isOpen,
  onClose,
  cashFlow,
  onUpdate,
  currency,
  language,
}) => {
  if (!isOpen) return null;
  const t = translations[language];

  const [sources, setSources] = useState(cashFlow.sources);
  const [newSourceName, setNewSourceName] = useState('');
  const [newSourceAmount, setNewSourceAmount] = useState<number>(1000);

  const totalUSD = sources.reduce((acc, curr) => acc + curr.amountUSD, 0);

  const handleAddSource = () => {
    if (!newSourceName.trim()) return;
    const amountUSD = currency === 'VND' ? newSourceAmount / USD_TO_VND_RATE : newSourceAmount;
    const updated = [
      ...sources,
      {
        nameVi: newSourceName,
        nameEn: newSourceName,
        amountUSD: amountUSD,
        amountVND: amountUSD * USD_TO_VND_RATE,
        type: 'secondary' as const,
      },
    ];
    setSources(updated);
    setNewSourceName('');
  };

  const handleSave = () => {
    onUpdate({
      ...cashFlow,
      stableSourcesCount: sources.length,
      monthlyNetIncomeUSD: totalUSD,
      monthlyNetIncomeVND: totalUSD * USD_TO_VND_RATE,
      sources,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#0f1c2e] border border-amber-500/30 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl gold-glow">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#0b1422]">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
              <Briefcase className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-100 font-display">
                {language === 'vi' ? 'Cập nhật Dòng Tiền Thu Nhập' : 'Manage Income Cash Flow'}
              </h3>
              <p className="text-xs text-slate-400">
                {language === 'vi'
                  ? 'Quản lý các nguồn thu nhập ổn định và dòng tiền hàng tháng'
                  : 'Maintain healthy, recurring income streams for your financial tree'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Summary */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex justify-between items-center">
            <div>
              <p className="text-xs text-slate-400">{t.monthlyNetIncome}</p>
              <p className="text-xl font-bold text-amber-400 font-mono">
                {formatCurrency(totalUSD, currency)}/mo
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-400">{t.stableSources}</p>
              <p className="text-lg font-bold text-slate-200 font-mono">{sources.length} {language === 'vi' ? 'nguồn' : 'streams'}</p>
            </div>
          </div>

          {/* Sources List */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              {language === 'vi' ? 'Danh sách nguồn thu nhập' : 'Income Streams'}
            </label>
            {sources.map((s, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-lg bg-slate-900/50 border border-slate-800 flex justify-between items-center"
              >
                <div>
                  <p className="text-sm font-medium text-slate-200">{language === 'vi' ? s.nameVi : s.nameEn}</p>
                  <span className="text-[10px] text-amber-400/80 font-mono uppercase">{s.type}</span>
                </div>
                <p className="text-sm font-bold text-emerald-400 font-mono">
                  +{formatCurrency(s.amountUSD, currency)}/mo
                </p>
              </div>
            ))}
          </div>

          {/* Add Stream Form */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-3">
            <p className="text-xs font-semibold text-slate-300">{language === 'vi' ? 'Thêm nguồn thu nhập mới' : 'Add New Income Stream'}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder={language === 'vi' ? 'Tên nguồn (VD: Kinh doanh Online)' : 'Stream name (e.g. Side Business)'}
                value={newSourceName}
                onChange={(e) => setNewSourceName(e.target.value)}
                className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-amber-400"
              />
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  placeholder="Amount"
                  value={newSourceAmount}
                  onChange={(e) => setNewSourceAmount(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-amber-400 font-mono"
                />
                <span className="text-xs text-amber-400 font-semibold">{currency}</span>
              </div>
            </div>
            <button
              onClick={handleAddSource}
              className="w-full py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-400 text-xs font-semibold rounded-lg flex items-center justify-center space-x-1.5 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{language === 'vi' ? 'Thêm vào danh sách' : 'Add to List'}</span>
            </button>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end space-x-3 px-6 py-4 border-t border-slate-800 bg-[#0b1422]">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          >
            {t.close}
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2 rounded-lg text-sm font-semibold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-md transition-all"
          >
            {t.save}
          </button>
        </div>
      </div>
    </div>
  );
};
