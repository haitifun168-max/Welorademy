import React, { useState, useEffect } from 'react';
import {
  X,
  Calculator,
  Save,
  RotateCcw,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  DollarSign,
  PieChart,
  AlertTriangle,
} from 'lucide-react';
import { FinancialStore } from '../../store/financialStore';
import { FinancialInputs, FinancialHealthMetrics } from '../../engine/financialEngine';
import { Language, Currency } from '../../types';

interface FinancialDataInputModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  currency: Currency;
}

export const FinancialDataInputModal: React.FC<FinancialDataInputModalProps> = ({
  isOpen,
  onClose,
  language,
  currency,
}) => {
  const [inputs, setInputs] = useState<FinancialInputs>(FinancialStore.getInputs());
  const [metrics, setMetrics] = useState<FinancialHealthMetrics>(FinancialStore.getMetrics());

  useEffect(() => {
    if (isOpen) {
      setInputs(FinancialStore.getInputs());
      setMetrics(FinancialStore.getMetrics());
    }
  }, [isOpen]);

  // Subscribe to store updates
  useEffect(() => {
    const unsubscribe = FinancialStore.subscribe(() => {
      setInputs(FinancialStore.getInputs());
      setMetrics(FinancialStore.getMetrics());
    });
    return unsubscribe;
  }, []);

  if (!isOpen) return null;

  const handleInputChange = (field: keyof FinancialInputs, value: number) => {
    const updated = { ...inputs, [field]: Math.max(0, value) };
    setInputs(updated);
  };

  const handleSave = () => {
    FinancialStore.updateInputs(inputs);
    onClose();
  };

  const handleLoadPreset = (presetKey: 'safe' | 'growth' | 'struggling') => {
    FinancialStore.loadPreset(presetKey);
    setInputs(FinancialStore.getInputs());
    setMetrics(FinancialStore.getMetrics());
  };

  const formatCurrency = (val: number) => {
    if (currency === 'USD') {
      return `$${Math.round(val / 25000).toLocaleString()}`;
    }
    return `${val.toLocaleString()} ₫`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-3xl rounded-2xl bg-[#0d1829] border border-amber-500/30 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#091322]">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-amber-500/20 border border-amber-400/30 text-amber-400">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-100 font-display">
                {language === 'vi' ? 'Khai Báo & Cấu Hình Dữ Liệu Tài Chính' : 'Financial Data Declaration'}
              </h3>
              <p className="text-xs text-slate-400">
                {language === 'vi'
                  ? 'Nhập các chỉ số thực tế để máy tính cập nhật trạng thái Cây Tài Chính'
                  : 'Enter real parameters to update your Financial Tree health status'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Quick Presets Selector */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-amber-300/90 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                {language === 'vi' ? 'Mẫu Dữ Liệu Thử Nghiệm Nhanh' : 'Quick Demo Presets'}
              </span>
              <span className="text-[10px] text-slate-400">
                {language === 'vi' ? 'Chọn kịch bản có sẵn để xem Cây Tài Chính thay đổi' : 'Select a scenario to test'}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleLoadPreset('safe')}
                className="px-3 py-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold transition-all text-center"
              >
                {language === 'vi' ? '🟢 Kịch bản An Toàn' : '🟢 Safe Scenario'}
              </button>
              <button
                type="button"
                onClick={() => handleLoadPreset('growth')}
                className="px-3 py-2 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-semibold transition-all text-center"
              >
                {language === 'vi' ? '🟡 Kịch bản Tăng Trưởng' : '🟡 Growth Scenario'}
              </button>
              <button
                type="button"
                onClick={() => handleLoadPreset('struggling')}
                className="px-3 py-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-semibold transition-all text-center"
              >
                {language === 'vi' ? '🔴 Kịch bản Căng Thẳng' : '🔴 Struggling Scenario'}
              </button>
            </div>
          </div>

          {/* Input Form Fields Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Thu nhập hàng tháng */}
            <div className="p-3.5 rounded-xl bg-[#111e30] border border-slate-800 space-y-1.5">
              <label className="block text-xs font-medium text-slate-300">
                {language === 'vi' ? '💵 Thu nhập hàng tháng' : '💵 Monthly Income'}
              </label>
              <input
                type="number"
                value={inputs.monthlyIncome}
                onChange={(e) => handleInputChange('monthlyIncome', Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-2 text-sm text-slate-100 font-mono focus:outline-none focus:border-amber-400"
                step={1000000}
              />
              <span className="text-[10px] text-amber-400 font-mono">
                = {formatCurrency(inputs.monthlyIncome)}
              </span>
            </div>

            {/* Chi phí hàng tháng */}
            <div className="p-3.5 rounded-xl bg-[#111e30] border border-slate-800 space-y-1.5">
              <label className="block text-xs font-medium text-slate-300">
                {language === 'vi' ? '🛒 Chi phí thiết yếu hàng tháng' : '🛒 Monthly Expenses'}
              </label>
              <input
                type="number"
                value={inputs.monthlyExpenses}
                onChange={(e) => handleInputChange('monthlyExpenses', Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-2 text-sm text-slate-100 font-mono focus:outline-none focus:border-amber-400"
                step={1000000}
              />
              <span className="text-[10px] text-amber-400 font-mono">
                = {formatCurrency(inputs.monthlyExpenses)}
              </span>
            </div>

            {/* Quỹ dự phòng */}
            <div className="p-3.5 rounded-xl bg-[#111e30] border border-slate-800 space-y-1.5">
              <label className="block text-xs font-medium text-slate-300">
                {language === 'vi' ? '🛡️ Quỹ dự phòng khẩn cấp' : '🛡️ Emergency Fund'}
              </label>
              <input
                type="number"
                value={inputs.emergencyFund}
                onChange={(e) => handleInputChange('emergencyFund', Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-2 text-sm text-slate-100 font-mono focus:outline-none focus:border-amber-400"
                step={1000000}
              />
              <span className="text-[10px] text-amber-400 font-mono">
                = {formatCurrency(inputs.emergencyFund)}
              </span>
            </div>

            {/* Tổng nợ */}
            <div className="p-3.5 rounded-xl bg-[#111e30] border border-slate-800 space-y-1.5">
              <label className="block text-xs font-medium text-slate-300">
                {language === 'vi' ? '💳 Tổng các khoản nợ' : '💳 Total Debt'}
              </label>
              <input
                type="number"
                value={inputs.totalDebt}
                onChange={(e) => handleInputChange('totalDebt', Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-2 text-sm text-slate-100 font-mono focus:outline-none focus:border-amber-400"
                step={1000000}
              />
              <span className="text-[10px] text-amber-400 font-mono">
                = {formatCurrency(inputs.totalDebt)}
              </span>
            </div>

            {/* Tổng tài sản */}
            <div className="p-3.5 rounded-xl bg-[#111e30] border border-slate-800 space-y-1.5">
              <label className="block text-xs font-medium text-slate-300">
                {language === 'vi' ? '🏛️ Tổng tài sản tích lũy' : '🏛️ Total Assets'}
              </label>
              <input
                type="number"
                value={inputs.totalAssets}
                onChange={(e) => handleInputChange('totalAssets', Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-2 text-sm text-slate-100 font-mono focus:outline-none focus:border-amber-400"
                step={5000000}
              />
              <span className="text-[10px] text-amber-400 font-mono">
                = {formatCurrency(inputs.totalAssets)}
              </span>
            </div>

            {/* Đầu tư hàng tháng */}
            <div className="p-3.5 rounded-xl bg-[#111e30] border border-slate-800 space-y-1.5">
              <label className="block text-xs font-medium text-slate-300">
                {language === 'vi' ? '📈 Đầu tư tích sản hàng tháng' : '📈 Monthly Investment'}
              </label>
              <input
                type="number"
                value={inputs.monthlyInvestment}
                onChange={(e) => handleInputChange('monthlyInvestment', Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-2 text-sm text-slate-100 font-mono focus:outline-none focus:border-amber-400"
                step={1000000}
              />
              <span className="text-[10px] text-amber-400 font-mono">
                = {formatCurrency(inputs.monthlyInvestment)}
              </span>
            </div>
          </div>

          {/* Live Analysis Summary Banner */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-slate-900 border border-amber-400/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-300 font-display">
                {language === 'vi' ? '📊 Đánh Giá Sức Khỏe Tài Chính Tính Toán' : '📊 Computed Health Metrics'}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                  metrics.healthStatus === 'safe'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : metrics.healthStatus === 'warning'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                }`}
              >
                {metrics.healthScore}/100 - {metrics.healthStatus.toUpperCase()}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[10px]">Tỷ lệ thặng dư</span>
                <p className="text-amber-300 font-bold font-mono">{metrics.savingsRatePercent}%</p>
              </div>

              <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[10px]">Dự phòng khẩn cấp</span>
                <p className="text-amber-300 font-bold font-mono">{metrics.emergencyBufferMonths} tháng</p>
              </div>

              <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[10px]">Tỷ lệ Nợ / Thu nhập</span>
                <p className="text-amber-300 font-bold font-mono">{metrics.debtToIncomeRatio}%</p>
              </div>

              <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[10px]">Tài sản ròng (Net Worth)</span>
                <p className="text-amber-300 font-bold font-mono">{formatCurrency(metrics.netWorth)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-800 bg-[#091322]">
          <button
            type="button"
            onClick={() => handleLoadPreset('safe')}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-slate-400 hover:text-slate-200 text-xs font-semibold transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{language === 'vi' ? 'Đặt lại mặc định' : 'Reset Defaults'}</span>
          </button>

          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 text-xs font-semibold transition-colors"
            >
              {language === 'vi' ? 'Hủy' : 'Cancel'}
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs font-bold shadow-lg gold-glow transition-all"
            >
              <Save className="w-4 h-4" />
              <span>{language === 'vi' ? 'Cập Nhật Cây Tài Chính' : 'Update Financial Tree'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
