import React, { useState } from 'react';
import { X, CreditCard, CheckCircle2, TrendingDown, Percent } from 'lucide-react';
import { DebtData, Currency, Language } from '../../types';
import { translations } from '../../translations';
import { formatCurrency } from '../../data/initialData';

interface DebtModalProps {
  isOpen: boolean;
  onClose: () => void;
  debtData: DebtData;
  currency: Currency;
  language: Language;
}

export const DebtModal: React.FC<DebtModalProps> = ({
  isOpen,
  onClose,
  debtData,
  currency,
  language,
}) => {
  if (!isOpen) return null;
  const t = translations[language];

  const [strategy, setStrategy] = useState<'avalanche' | 'snowball'>('avalanche');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#0f1c2e] border border-amber-500/30 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl gold-glow">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#0b1422]">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
              <CreditCard className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-100 font-display">
                {language === 'vi' ? 'Kế hoạch Quản trị & Trả Nợ' : 'Debt Management & Payoff Strategy'}
              </h3>
              <p className="text-xs text-slate-400">
                {language === 'vi'
                  ? 'Kiểm soát nợ hiệu quả và giải phóng dòng tiền cho rễ Cây Tài Chính'
                  : 'Optimize debt payoff to strengthen your financial foundation'}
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
          {/* DTI & Total Debt */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
              <p className="text-xs text-slate-400">{t.debtToIncomeRatio}</p>
              <div className="flex items-baseline space-x-2 mt-1">
                <span className="text-2xl font-bold text-emerald-400 font-mono">{debtData.dtiRatio}%</span>
                <span className="text-xs text-emerald-400/80">({language === 'vi' ? 'Lành mạnh < 30%' : 'Healthy < 30%'})</span>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
              <p className="text-xs text-slate-400">{t.totalDebt}</p>
              <p className="text-xl font-bold text-amber-400 font-mono mt-1">
                {formatCurrency(debtData.totalDebtUSD, currency)}
              </p>
            </div>
          </div>

          {/* Strategy Selector */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <label className="text-xs font-semibold text-slate-300">
              {language === 'vi' ? 'Chiến lược tối ưu hóa trả nợ' : 'Optimal Payoff Strategy'}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setStrategy('avalanche')}
                className={`p-3 rounded-lg text-left border transition-all ${
                  strategy === 'avalanche'
                    ? 'bg-amber-500/15 border-amber-500/50 text-amber-300'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="font-semibold text-xs">{language === 'vi' ? 'Núi tuyết lở (Avalanche)' : 'Debt Avalanche'}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">{language === 'vi' ? 'Ưu tiên lãi suất cao nhất trước -> Tiết kiệm tối đa lãi' : 'Highest interest rate first (saves most money)'}</div>
              </button>
              <button
                onClick={() => setStrategy('snowball')}
                className={`p-3 rounded-lg text-left border transition-all ${
                  strategy === 'snowball'
                    ? 'bg-amber-500/15 border-amber-500/50 text-amber-300'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="font-semibold text-xs">{language === 'vi' ? 'Hòn tuyết lăn (Snowball)' : 'Debt Snowball'}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">{language === 'vi' ? 'Ưu tiên dư nợ nhỏ nhất trước -> Động lực tâm lý' : 'Smallest balance first (quick psychological wins)'}</div>
              </button>
            </div>
          </div>

          {/* Debts List */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              {language === 'vi' ? 'Chi tiết các khoản vay' : 'Active Obligations'}
            </p>
            {debtData.items.map((item) => (
              <div key={item.id} className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-slate-200">{language === 'vi' ? item.nameVi : item.nameEn}</span>
                  <span className="text-sm font-bold text-amber-400 font-mono">{formatCurrency(item.balanceUSD, currency)}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-400">
                  <span>{language === 'vi' ? 'Lãi suất' : 'Interest Rate'}: <strong className="text-slate-300">{item.interestRate}%/yr</strong></span>
                  <span>{language === 'vi' ? 'Trả góp / tháng' : 'Monthly Payment'}: <strong className="text-slate-300">{formatCurrency(item.monthlyPaymentUSD, currency)}</strong></span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end space-x-3 px-6 py-4 border-t border-slate-800 bg-[#0b1422]">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg text-sm font-semibold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-md transition-all"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
};
