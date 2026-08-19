import React, { useState, useRef, useEffect } from 'react';
import {
  Shield,
  Umbrella,
  Briefcase,
  CreditCard,
  Scale,
  ArrowRight,
  TrendingUp,
  CheckCircle2,
} from 'lucide-react';
import {
  EmergencyFundData,
  InsurancePolicy,
  CashFlowData,
  DebtData,
  LegalStatusData,
  Currency,
  Language,
  SafetySubTab,
} from '../types';
import { translations } from '../translations';
import { formatCurrency } from '../data/initialData';

interface SafetyScreenProps {
  emergencyFund: EmergencyFundData;
  insurances: InsurancePolicy[];
  cashFlow: CashFlowData;
  debtData: DebtData;
  legalData: LegalStatusData;
  onOpenEmergencyModal: () => void;
  onOpenInsuranceModal: () => void;
  onOpenCashFlowModal: () => void;
  onOpenDebtModal: () => void;
  onOpenLegalModal: () => void;
  currency: Currency;
  language: Language;
  initialSubTab?: SafetySubTab;
  navTimestamp?: number;
}

export const SafetyScreen: React.FC<SafetyScreenProps> = ({
  emergencyFund,
  insurances,
  cashFlow,
  debtData,
  legalData,
  onOpenEmergencyModal,
  onOpenInsuranceModal,
  onOpenCashFlowModal,
  onOpenDebtModal,
  onOpenLegalModal,
  currency,
  language,
  initialSubTab = 'emergency',
  navTimestamp,
}) => {
  const t = translations[language];
  const [activeSubTab, setActiveSubTab] = useState<SafetySubTab>(initialSubTab);

  const emergencyRef = useRef<HTMLDivElement>(null);
  const insuranceRef = useRef<HTMLDivElement>(null);
  const cashflowRef = useRef<HTMLDivElement>(null);
  const debtRef = useRef<HTMLDivElement>(null);
  const legalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialSubTab) {
      setActiveSubTab(initialSubTab);
    }
  }, [initialSubTab, navTimestamp]);

  useEffect(() => {
    const refMap: Record<SafetySubTab, React.RefObject<HTMLDivElement | null>> = {
      emergency: emergencyRef,
      insurance: insuranceRef,
      cashflow: cashflowRef,
      debt: debtRef,
      legal: legalRef,
    };

    const timer = setTimeout(() => {
      const targetRef = refMap[activeSubTab];
      if (targetRef && targetRef.current) {
        targetRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 150);

    return () => clearTimeout(timer);
  }, [activeSubTab, navTimestamp]);

  // Emergency progress calculation
  const emergencyCurrent = currency === 'VND' ? emergencyFund.currentVND : emergencyFund.currentUSD;
  const emergencyTarget = currency === 'VND' ? emergencyFund.targetVND : emergencyFund.targetUSD;
  const emergencyPercent = Math.min(100, Math.round((emergencyCurrent / emergencyTarget) * 100));

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Section */}
      <div className="space-y-1.5">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-100 font-display">
          {t.screenSafety}.
        </h2>
        <p className="text-sm text-slate-400 font-medium">
          {t.safetySubtitle}
        </p>
      </div>

      {/* Sub-Navigation Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 sticky top-16 z-30 py-2 bg-[#0d1726]/80 backdrop-blur-md rounded-2xl border border-amber-500/20 px-4">
        <button
          onClick={() => setActiveSubTab('emergency')}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
            activeSubTab === 'emergency'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-400/60 shadow-lg ring-2 ring-amber-400/30 scale-105'
              : 'bg-slate-900/80 text-slate-300 hover:text-white border border-slate-800'
          }`}
        >
          <span>🛡️</span>
          <span>{language === 'vi' ? 'Quỹ khẩn cấp & Nền móng' : 'Emergency Fund & Foundation'}</span>
        </button>
        <button
          onClick={() => setActiveSubTab('insurance')}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
            activeSubTab === 'insurance'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-400/60 shadow-lg ring-2 ring-amber-400/30 scale-105'
              : 'bg-slate-900/80 text-slate-300 hover:text-white border border-slate-800'
          }`}
        >
          <span>☂️</span>
          <span>{language === 'vi' ? 'Bảo hiểm & An toàn' : 'Insurance & Protection'}</span>
        </button>
        <button
          onClick={() => setActiveSubTab('cashflow')}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
            activeSubTab === 'cashflow'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-400/60 shadow-lg ring-2 ring-amber-400/30 scale-105'
              : 'bg-slate-900/80 text-slate-300 hover:text-white border border-slate-800'
          }`}
        >
          <span>💼</span>
          <span>{language === 'vi' ? 'Dòng tiền & Thu nhập' : 'Cash Flow & Income'}</span>
        </button>
        <button
          onClick={() => setActiveSubTab('debt')}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
            activeSubTab === 'debt'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-400/60 shadow-lg ring-2 ring-amber-400/30 scale-105'
              : 'bg-slate-900/80 text-slate-300 hover:text-white border border-slate-800'
          }`}
        >
          <span>💳</span>
          <span>{language === 'vi' ? 'Dòng tiền & Quản trị nợ' : 'Cash Flow & Debt Management'}</span>
        </button>
      </div>

      {/* Main Flowchart / Connected Grid (Matching Image 2) */}
      <div className="relative">
        {/* Connecting Gold Flow Lines for Desktop */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none z-0">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            {/* Top row connectors to bottom center */}
            <path
              d="M 230 220 L 230 260 L 500 260 L 500 300"
              stroke="#e6b85c"
              strokeWidth="1.5"
              strokeOpacity="0.4"
              fill="none"
            />
            <path
              d="M 500 220 L 500 300"
              stroke="#e6b85c"
              strokeWidth="1.5"
              strokeOpacity="0.5"
              fill="none"
            />
            <path
              d="M 770 220 L 770 260 L 500 260"
              stroke="#e6b85c"
              strokeWidth="1.5"
              strokeOpacity="0.4"
              fill="none"
            />
            {/* Bottom Row connector */}
            <path
              d="M 360 420 L 490 420"
              stroke="#e6b85c"
              strokeWidth="1.5"
              strokeOpacity="0.4"
              fill="none"
            />
          </svg>
        </div>

        {/* TOP ROW: 3 Main Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          {/* 1. Quỹ dự phòng (Emergency Fund) */}
          <div
            ref={emergencyRef}
            className={`p-6 rounded-2xl bg-[#121c2b] border shadow-xl transition-all duration-300 flex flex-col justify-between space-y-5 ${
              activeSubTab === 'emergency'
                ? 'border-amber-400 ring-2 ring-amber-400/80 shadow-amber-500/20 scale-[1.02] bg-[#172436]'
                : 'border-amber-500/30 hover:border-amber-400/70'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3.5">
                  <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
                    <Shield className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-100 font-display">
                    {t.emergencyFundTitle}
                  </h3>
                </div>
                {activeSubTab === 'emergency' && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-400/30 animate-pulse">
                    🎯 {language === 'vi' ? 'Đang chọn' : 'Active Focus'}
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-300">
                    {emergencyFund.monthsCovered} {t.monthsSaved}
                  </span>
                  <span className="text-amber-400 font-bold font-mono text-sm">{emergencyPercent}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden p-0.5 border border-slate-700">
                  <div
                    className="bg-gradient-to-r from-amber-600 via-amber-400 to-yellow-300 h-full rounded-full transition-all duration-500"
                    style={{ width: `${emergencyPercent}%` }}
                  />
                </div>
                <p className="text-xs font-mono text-slate-400 pt-1">
                  {formatCurrency(emergencyFund.currentUSD, currency)} / {formatCurrency(emergencyFund.targetUSD, currency)} {language === 'vi' ? 'Mục tiêu' : 'Target'}
                </p>
              </div>
            </div>

            <button
              onClick={onOpenEmergencyModal}
              className="w-full py-2.5 px-4 rounded-xl border border-amber-500/40 hover:border-amber-400 text-amber-300 hover:text-amber-200 bg-amber-500/5 hover:bg-amber-500/15 text-xs font-semibold tracking-wide transition-all text-center"
            >
              {t.viewDetails}
            </button>
          </div>

          {/* 2. Bảo hiểm (Insurance) */}
          <div
            ref={insuranceRef}
            className={`p-6 rounded-2xl bg-[#121c2b] border shadow-xl transition-all duration-300 flex flex-col justify-between space-y-5 ${
              activeSubTab === 'insurance'
                ? 'border-amber-400 ring-2 ring-amber-400/80 shadow-amber-500/20 scale-[1.02] bg-[#172436]'
                : 'border-amber-500/30 hover:border-amber-400/70'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3.5">
                  <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
                    <Umbrella className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-100 font-display">
                    {t.insuranceTitle}
                  </h3>
                </div>
                {activeSubTab === 'insurance' && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-400/30 animate-pulse">
                    🎯 {language === 'vi' ? 'Đang chọn' : 'Active Focus'}
                  </span>
                )}
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between py-1 border-b border-slate-800/80">
                  <span className="text-slate-300">{t.healthInsurance}:</span>
                  <span className="text-emerald-400 font-medium">{t.activeStatus}</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-slate-800/80">
                  <span className="text-slate-300">{t.lifeInsurance}:</span>
                  <span className="text-emerald-400 font-medium">{t.activeStatus}</span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-slate-300">{t.propertyInsurance}:</span>
                  <span className="text-emerald-400 font-medium">{t.activeStatus}</span>
                </div>
              </div>
            </div>

            <button
              onClick={onOpenInsuranceModal}
              className="w-full py-2.5 px-4 rounded-xl border border-amber-500/40 hover:border-amber-400 text-amber-300 hover:text-amber-200 bg-amber-500/5 hover:bg-amber-500/15 text-xs font-semibold tracking-wide transition-all text-center"
            >
              {t.manageContracts}
            </button>
          </div>

          {/* 3. Dòng tiền ổn định (Stable Cash Flow) */}
          <div
            ref={cashflowRef}
            className={`p-6 rounded-2xl bg-[#121c2b] border shadow-xl transition-all duration-300 flex flex-col justify-between space-y-5 ${
              activeSubTab === 'cashflow'
                ? 'border-amber-400 ring-2 ring-amber-400/80 shadow-amber-500/20 scale-[1.02] bg-[#172436]'
                : 'border-amber-500/30 hover:border-amber-400/70'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3.5">
                  <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-100 font-display">
                    {t.stableCashflowTitle}
                  </h3>
                </div>
                {activeSubTab === 'cashflow' && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-400/30 animate-pulse">
                    🎯 {language === 'vi' ? 'Đang chọn' : 'Active Focus'}
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <p className="text-xs text-slate-300">
                  {t.stableSources}: <strong className="text-slate-100">{cashFlow.stableSourcesCount}</strong>
                </p>
                <p className="text-xs text-slate-300">
                  {t.monthlyNetIncome}:{' '}
                  <strong className="text-amber-400 font-mono">
                    {formatCurrency(cashFlow.monthlyNetIncomeUSD, currency)}
                  </strong>
                </p>

                {/* Golden Sparkline Wave Chart */}
                <div className="pt-2">
                  <svg className="w-full h-10 overflow-visible" viewBox="0 0 200 40">
                    <defs>
                      <linearGradient id="waveFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 0 30 Q 30 10 60 25 T 120 18 T 170 28 T 200 12 L 200 40 L 0 40 Z"
                      fill="url(#waveFill)"
                    />
                    <path
                      d="M 0 30 Q 30 10 60 25 T 120 18 T 170 28 T 200 12"
                      stroke="#f59e0b"
                      strokeWidth="2"
                      fill="none"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <button
              onClick={onOpenCashFlowModal}
              className="w-full py-2.5 px-4 rounded-xl border border-amber-500/40 hover:border-amber-400 text-amber-300 hover:text-amber-200 bg-amber-500/5 hover:bg-amber-500/15 text-xs font-semibold tracking-wide transition-all text-center"
            >
              {t.updateSources}
            </button>
          </div>
        </div>

        {/* BOTTOM ROW: 2 Supporting Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 relative z-10 max-w-4xl mx-auto">
          {/* 4. Quản trị nợ (Debt Management) */}
          <div
            ref={debtRef}
            className={`p-6 rounded-2xl bg-[#121c2b] border shadow-xl transition-all duration-300 flex flex-col justify-between space-y-5 ${
              activeSubTab === 'debt'
                ? 'border-amber-400 ring-2 ring-amber-400/80 shadow-amber-500/20 scale-[1.02] bg-[#172436]'
                : 'border-amber-500/30 hover:border-amber-400/70'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3.5">
                  <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
                    <CreditCard className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-100 font-display">
                    {t.debtMgmtTitle}
                  </h3>
                </div>
                {activeSubTab === 'debt' && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-400/30 animate-pulse">
                    🎯 {language === 'vi' ? 'Đang chọn' : 'Active Focus'}
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <p className="text-xs text-slate-300">
                  {t.debtToIncomeRatio}: <strong className="text-emerald-400 font-mono">{debtData.dtiRatio}%</strong>
                </p>
                <p className="text-xs text-slate-300">
                  {t.totalDebt}:{' '}
                  <strong className="text-amber-400 font-mono">
                    {formatCurrency(debtData.totalDebtUSD, currency)}
                  </strong>
                </p>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700">
                  <div
                    className="bg-gradient-to-r from-amber-600 to-yellow-400 h-full rounded-full"
                    style={{ width: `${debtData.paidPercentage}%` }}
                  />
                </div>
              </div>
            </div>

            <button
              onClick={onOpenDebtModal}
              className="w-full py-2.5 px-4 rounded-xl border border-amber-500/40 hover:border-amber-400 text-amber-300 hover:text-amber-200 bg-amber-500/5 hover:bg-amber-500/15 text-xs font-semibold tracking-wide transition-all text-center"
            >
              {t.debtPlan}
            </button>
          </div>

          {/* 5. Legal & Will Status */}
          <div ref={legalRef} className="p-6 rounded-2xl bg-[#121c2b] border border-amber-500/30 hover:border-amber-400/70 shadow-xl transition-all flex flex-col justify-between space-y-5 gold-glow-subtle">
            <div className="space-y-4">
              <div className="flex items-center space-x-3.5">
                <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
                  <Scale className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-100 font-display">
                  {t.legalStatusTitle}
                </h3>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between py-1 border-b border-slate-800/80">
                  <span className="text-slate-300">{t.willStatus}:</span>
                  <span className="text-amber-300 font-medium text-right">
                    {language === 'vi' ? legalData.willStatusVi : legalData.willStatusEn}
                  </span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-slate-800/80">
                  <span className="text-slate-300">{t.powerOfAttorney}:</span>
                  <span className="text-emerald-400 font-medium">
                    {language === 'vi' ? legalData.powerOfAttorneyVi : legalData.powerOfAttorneyEn}
                  </span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-slate-300">{t.estatePlanning}:</span>
                  <span className="text-blue-300 font-medium">
                    {language === 'vi' ? legalData.estatePlanVi : legalData.estatePlanEn}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={onOpenLegalModal}
              className="w-full py-2.5 px-4 rounded-xl border border-amber-500/40 hover:border-amber-400 text-amber-300 hover:text-amber-200 bg-amber-500/5 hover:bg-amber-500/15 text-xs font-semibold tracking-wide transition-all text-center"
            >
              {t.consultAdvisor}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
