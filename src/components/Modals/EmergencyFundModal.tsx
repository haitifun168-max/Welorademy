import React, { useState } from 'react';
import { X, Shield, Plus, CheckCircle2, TrendingUp, AlertTriangle } from 'lucide-react';
import { EmergencyFundData, Currency, Language } from '../../types';
import { translations } from '../../translations';
import { formatCurrency, USD_TO_VND_RATE } from '../../data/initialData';

interface EmergencyFundModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: EmergencyFundData;
  onUpdate: (updated: EmergencyFundData) => void;
  currency: Currency;
  language: Language;
}

export const EmergencyFundModal: React.FC<EmergencyFundModalProps> = ({
  isOpen,
  onClose,
  data,
  onUpdate,
  currency,
  language,
}) => {
  if (!isOpen) return null;
  const t = translations[language];

  const [months, setMonths] = useState(data.monthsCovered);
  const [targetMonths, setTargetMonths] = useState(data.targetMonths);
  const [monthlyExpense, setMonthlyExpense] = useState(
    currency === 'VND' ? data.monthlyExpenseVND : data.monthlyExpenseUSD
  );

  const calculatedTargetUSD = targetMonths * (currency === 'VND' ? monthlyExpense / USD_TO_VND_RATE : monthlyExpense);
  const calculatedCurrentUSD = months * (currency === 'VND' ? monthlyExpense / USD_TO_VND_RATE : monthlyExpense);
  const percent = Math.min(100, Math.round((calculatedCurrentUSD / calculatedTargetUSD) * 100));

  const handleSave = () => {
    const expenseUSD = currency === 'VND' ? monthlyExpense / USD_TO_VND_RATE : monthlyExpense;
    onUpdate({
      ...data,
      monthsCovered: months,
      targetMonths,
      monthlyExpenseUSD: expenseUSD,
      monthlyExpenseVND: expenseUSD * USD_TO_VND_RATE,
      currentUSD: calculatedCurrentUSD,
      currentVND: calculatedCurrentUSD * USD_TO_VND_RATE,
      targetUSD: calculatedTargetUSD,
      targetVND: calculatedTargetUSD * USD_TO_VND_RATE,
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
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-100 font-display">
                {language === 'vi' ? 'Chi tiết Quỹ Dự Phòng Khẩn Cấp' : 'Emergency Fund Details'}
              </h3>
              <p className="text-xs text-slate-400">
                {language === 'vi'
                  ? 'Nền móng vững chắc bảo vệ gia đình trước các rủi ro bất ngờ'
                  : 'The solid foundation protecting your household against unexpected life events'}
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
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Progress Overview Card */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-300 font-medium">
                {language === 'vi' ? 'Tiến độ hoàn thành quỹ' : 'Fund Completion Progress'}
              </span>
              <span className="text-amber-400 font-bold text-base">{percent}%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden p-0.5 border border-slate-700">
              <div
                className="bg-gradient-to-r from-amber-600 via-amber-400 to-yellow-300 h-full rounded-full transition-all duration-500 shadow-sm"
                style={{ width: `${percent}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-slate-400">
              <span>{language === 'vi' ? 'Hiện có' : 'Current'}: {formatCurrency(calculatedCurrentUSD, currency)} ({months} {language === 'vi' ? 'tháng' : 'months'})</span>
              <span>{language === 'vi' ? 'Mục tiêu' : 'Target'}: {formatCurrency(calculatedTargetUSD, currency)} ({targetMonths} {language === 'vi' ? 'tháng' : 'months'})</span>
            </div>
          </div>

          {/* Interactive Parameters */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/80 space-y-2">
              <label className="block text-xs font-semibold text-slate-300">
                {language === 'vi' ? 'Chi phí sinh hoạt tối thiểu / tháng' : 'Essential Monthly Expenses'}
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  value={monthlyExpense}
                  onChange={(e) => setMonthlyExpense(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-amber-400 font-mono text-sm"
                />
                <span className="text-xs text-amber-400 font-semibold">{currency}</span>
              </div>
              <p className="text-[11px] text-slate-400">
                {language === 'vi' ? 'Bao gồm tiền nhà, ăn uống, điện nước, y tế cơ bản' : 'Rent, groceries, utilities, basic healthcare'}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/80 space-y-2">
              <label className="block text-xs font-semibold text-slate-300">
                {language === 'vi' ? 'Số tháng dự phòng hiện có' : 'Current Months Covered'}
              </label>
              <div className="flex items-center space-x-3">
                <input
                  type="range"
                  min="0"
                  max="12"
                  step="0.5"
                  value={months}
                  onChange={(e) => setMonths(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
                <span className="text-base font-bold text-amber-400 font-mono w-12 text-right">{months} m</span>
              </div>
              <p className="text-[11px] text-slate-400">
                {language === 'vi' ? 'Khuyến nghị chuẩn: 3 - 6 tháng' : 'Standard recommendation: 3 - 6 months'}
              </p>
            </div>
          </div>

          {/* Allocation Tiers */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              {language === 'vi' ? 'Nơi lưu trữ an toàn & Thanh khoản cao' : 'Safe Storage & Liquid Allocation'}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 text-center">
                <p className="text-xs text-slate-400">{language === 'vi' ? 'Tài khoản thanh toán' : 'Checking Account'}</p>
                <p className="text-sm font-bold text-slate-200 mt-1">1 {language === 'vi' ? 'Tháng' : 'Month'}</p>
                <p className="text-[10px] text-amber-400/80 mt-0.5">{language === 'vi' ? 'Rút tức thì' : 'Instant access'}</p>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 text-center">
                <p className="text-xs text-slate-400">{language === 'vi' ? 'Tiết kiệm kỳ hạn 1M' : 'High Yield 1M CD'}</p>
                <p className="text-sm font-bold text-slate-200 mt-1">2 {language === 'vi' ? 'Tháng' : 'Months'}</p>
                <p className="text-[10px] text-emerald-400/80 mt-0.5">{language === 'vi' ? 'Lãi suất 4.5%' : '4.5% APY'}</p>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 text-center">
                <p className="text-xs text-slate-400">{language === 'vi' ? 'Chứng chỉ quỹ ngắn hạn' : 'Money Market Fund'}</p>
                <p className="text-sm font-bold text-slate-200 mt-1">3 {language === 'vi' ? 'Tháng' : 'Months'}</p>
                <p className="text-[10px] text-emerald-400/80 mt-0.5">{language === 'vi' ? 'Lãi suất 5.2%' : '5.2% APY'}</p>
              </div>
            </div>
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
