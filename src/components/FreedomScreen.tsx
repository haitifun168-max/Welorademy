import React, { useState, useRef, useEffect } from 'react';
import {
  Flame,
  TrendingUp,
  DollarSign,
  PieChart as PieIcon,
  Gauge,
  Info,
  Sparkles,
  TreeDeciduous,
} from 'lucide-react';
import {
  FIRECalculatorState,
  PassiveIncomeStream,
  AssetAllocationItem,
  Currency,
  Language,
  FreedomSubTab,
} from '../types';
import { translations } from '../translations';
import { formatCurrency, USD_TO_VND_RATE } from '../data/initialData';

interface FreedomScreenProps {
  fireState: FIRECalculatorState;
  onUpdateFireState: (updated: FIRECalculatorState) => void;
  passiveStreams: PassiveIncomeStream[];
  assetAllocation: AssetAllocationItem[];
  currency: Currency;
  language: Language;
  isGate1Locked?: boolean;
  onOpenGate1?: () => void;
  initialSubTab?: FreedomSubTab;
  navTimestamp?: number;
}

export const FreedomScreen: React.FC<FreedomScreenProps> = ({
  fireState,
  onUpdateFireState,
  passiveStreams,
  assetAllocation,
  currency,
  language,
  isGate1Locked,
  onOpenGate1,
  initialSubTab = 'fire',
  navTimestamp,
}) => {
  const t = translations[language];

  const fireRef = useRef<HTMLDivElement>(null);
  const passiveRef = useRef<HTMLDivElement>(null);

  const [activeSubTab, setActiveSubTab] = useState<FreedomSubTab>(initialSubTab);

  useEffect(() => {
    if (initialSubTab) {
      setActiveSubTab(initialSubTab);
    }
  }, [initialSubTab, navTimestamp]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (activeSubTab === 'fire' && fireRef.current) {
        fireRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if (activeSubTab === 'passive' && passiveRef.current) {
        passiveRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 150);
    return () => clearTimeout(timer);
  }, [activeSubTab, navTimestamp]);

  // Local state for interactive sliders
  const [currentAge, setCurrentAge] = useState(fireState.currentAge);
  const [retirementAge, setRetirementAge] = useState(fireState.targetRetirementAge);
  const [annualExpenseUSD, setAnnualExpenseUSD] = useState(fireState.annualExpenseUSD);
  const [currentSavingsUSD, setCurrentSavingsUSD] = useState(fireState.currentSavingsUSD);
  const [swrPercent, setSwrPercent] = useState(3.8);

  // Dynamic FIRE Target Calculation (25x annual expenses for 4% rule, or 100/swr)
  const fireTargetUSD = Math.round(annualExpenseUSD * (100 / swrPercent));
  const firePercent = Math.min(100, Math.round((currentSavingsUSD / fireTargetUSD) * 100));
  const annualSafeWithdrawalUSD = Math.round(currentSavingsUSD * (swrPercent / 100));

  const totalPassiveMonthlyUSD = passiveStreams.reduce((acc, curr) => acc + curr.amountUSD, 0);
  const totalInvestmentAssetsUSD = assetAllocation.reduce((acc, curr) => acc + curr.amountUSD, 0);

  // Speedometer angle calculation for 0% to 6% (gauge range: 3% to 5%)
  // 3.5% -> 135 deg, 3.8% -> 175 deg, 4.0% -> 200 deg
  const gaugeRotationDeg = -90 + ((swrPercent - 2.5) / 3.0) * 180;

  return (
    <div className="space-y-8 animate-fade-in text-slate-100">
      {/* Title & Subtitle Matching Image 3 */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl md:text-4xl font-bold font-display tracking-tight text-[#e6b85c] drop-shadow-sm">
          {t.screenFreedom}
        </h2>
        <p className="text-xs md:text-sm text-slate-300 font-medium max-w-3xl mx-auto">
          {t.freedomSubtitle}
        </p>
      </div>

      {/* Sub-Navigation Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 sticky top-16 z-30 py-2 bg-[#0d1726]/80 backdrop-blur-md rounded-2xl border border-amber-500/20 px-4">
        <button
          onClick={() => setActiveSubTab('fire')}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
            activeSubTab === 'fire'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-400/60 shadow-lg ring-2 ring-amber-400/30 scale-105'
              : 'bg-slate-900/80 text-slate-300 hover:text-white border border-slate-800'
          }`}
        >
          <span>🔥</span>
          <span>{language === 'vi' ? 'Máy tính FIRE & Tăng trưởng' : 'FIRE Calculator & Growth'}</span>
        </button>
        <button
          onClick={() => setActiveSubTab('passive')}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
            activeSubTab === 'passive'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-400/60 shadow-lg ring-2 ring-amber-400/30 scale-105'
              : 'bg-slate-900/80 text-slate-300 hover:text-white border border-slate-800'
          }`}
        >
          <span>💵</span>
          <span>{language === 'vi' ? 'Thu nhập thụ động & Tỷ lệ SWR' : 'Passive Income & SWR'}</span>
        </button>
      </div>

      {/* Defense-First Warning Banner if Gate 1 is locked */}
      {isGate1Locked && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-950/80 via-red-950/70 to-slate-900 border border-amber-500/40 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 font-bold border border-amber-500/30">
              🛡️
            </div>
            <div>
              <h4 className="text-sm font-bold text-amber-300">Nguyên Lý Phòng Thủ Trước (Defense-First)</h4>
              <p className="text-xs text-slate-300">
                Lộ trình Tự Do Tài Chính đang ở chế độ khuyến nghị. Hãy hoàn thành **Gate 1 (Khảo sát Rễ Cội)** để đảm bảo nền tảng an toàn trước khi tăng tốc tích lũy!
              </p>
            </div>
          </div>
          {onOpenGate1 && (
            <button
              onClick={onOpenGate1}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs font-bold shadow-lg transition-all whitespace-nowrap cursor-pointer"
            >
              Thực Hiện Gate 1
            </button>
          )}
        </div>
      )}

      {/* Main 3-Column Bento Grid matching Image 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Máy tính FIRE (FIRE Calculator) - 5 cols */}
        <div
          ref={fireRef}
          className={`lg:col-span-5 p-5 md:p-6 rounded-2xl bg-[#111e30] border transition-all duration-300 space-y-6 ${
            activeSubTab === 'fire'
              ? 'border-amber-400/90 shadow-2xl ring-2 ring-amber-400/50 bg-[#162740]'
              : 'border-amber-500/30 opacity-90'
          }`}
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-base font-bold text-amber-300 font-display flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-400" />
              <span>{t.fireCalculator}</span>
              {activeSubTab === 'fire' && (
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-400/30 animate-pulse">
                  🎯 {language === 'vi' ? 'Đang chọn' : 'Active Focus'}
                </span>
              )}
            </h3>
            <span className="text-xs font-mono text-slate-400">Quy tắc 25x / 4% SWR</span>
          </div>

          {/* Top of Card: Sliders + Radial Gauge */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            {/* Sliders */}
            <div className="space-y-4 text-xs">
              {/* Current Age */}
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-300">{t.currentAge}</span>
                  <span className="font-bold text-amber-400 font-mono">{currentAge}</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="65"
                  value={currentAge}
                  onChange={(e) => setCurrentAge(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                />
              </div>

              {/* Target Retirement Age */}
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-300">{t.targetRetirementAge}</span>
                  <span className="font-bold text-amber-400 font-mono">{retirementAge}</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="75"
                  value={retirementAge}
                  onChange={(e) => setRetirementAge(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                />
              </div>

              {/* Annual Expenses */}
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-300">{t.annualExpenses}</span>
                  <span className="font-bold text-amber-400 font-mono">
                    {formatCurrency(annualExpenseUSD, currency, true)}
                  </span>
                </div>
                <input
                  type="range"
                  min="20000"
                  max="150000"
                  step="5000"
                  value={annualExpenseUSD}
                  onChange={(e) => setAnnualExpenseUSD(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                />
              </div>

              {/* Current Savings */}
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-300">{t.currentSavings}</span>
                  <span className="font-bold text-amber-400 font-mono">
                    {formatCurrency(currentSavingsUSD, currency, true)}
                  </span>
                </div>
                <input
                  type="range"
                  min="50000"
                  max="1000000"
                  step="25000"
                  value={currentSavingsUSD}
                  onChange={(e) => setCurrentSavingsUSD(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                />
              </div>
            </div>

            {/* Radial Progress Circle (Matching Image 3) */}
            <div className="flex flex-col items-center justify-center p-3">
              <div className="relative w-36 h-36 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="#1e293b"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="#e6b85c"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 40}
                    strokeDashoffset={2 * Math.PI * 40 * (1 - firePercent / 100)}
                    strokeLinecap="round"
                    className="transition-all duration-500"
                  />
                </svg>
                <div className="absolute text-center px-2">
                  <p className="text-[10px] text-slate-400 font-medium uppercase">{t.fireTarget}:</p>
                  <p className="text-xs md:text-sm font-bold text-amber-300 font-mono">
                    {formatCurrency(fireTargetUSD, currency, true)}
                  </p>
                </div>
              </div>
              <p className="text-xs font-bold text-amber-400 mt-2 font-mono">
                {firePercent}% {t.fireAchieved}
              </p>
            </div>
          </div>

          {/* Subchart: Projected Net Worth Growth Curve (Matching Image 3) */}
          <div className="pt-2 border-t border-slate-800/80 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-200">{t.projectedNetWorth}</span>
              <div className="flex items-center space-x-3 text-[10px]">
                <span className="flex items-center gap-1 text-amber-400">
                  <span className="w-2 h-2 rounded-full bg-amber-400" /> {t.savingsAndInvestments}
                </span>
                <span className="flex items-center gap-1 text-blue-400">
                  <span className="w-2 h-2 rounded-full bg-blue-400" /> {t.targetMilestone}
                </span>
              </div>
            </div>

            {/* Projection Curve SVG */}
            <div className="h-32 w-full pt-2">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 300 100">
                {/* Axis lines */}
                <line x1="20" y1="90" x2="290" y2="90" stroke="#334155" strokeWidth="1" />
                <line x1="20" y1="10" x2="20" y2="90" stroke="#334155" strokeWidth="1" />

                {/* Y labels */}
                <text x="5" y="15" fill="#64748b" fontSize="7">$250k</text>
                <text x="5" y="45" fill="#64748b" fontSize="7">$150k</text>
                <text x="5" y="75" fill="#64748b" fontSize="7">$50k</text>
                <text x="12" y="92" fill="#64748b" fontSize="7">$0</text>

                {/* X labels */}
                <text x="20" y="98" fill="#64748b" fontSize="7">0</text>
                <text x="80" y="98" fill="#64748b" fontSize="7">20</text>
                <text x="140" y="98" fill="#64748b" fontSize="7">40</text>
                <text x="200" y="98" fill="#64748b" fontSize="7">60</text>
                <text x="260" y="98" fill="#64748b" fontSize="7">80</text>

                {/* Target Milestones Line (Blue) */}
                <path
                  d="M 20 85 Q 150 70 290 40"
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                  fill="none"
                />

                {/* Actual Exponential Compounding Curve (Gold) */}
                <path
                  d="M 20 88 Q 180 82 290 15"
                  stroke="#e6b85c"
                  strokeWidth="3"
                  fill="none"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* MIDDLE COLUMN: Thu nhập thụ động & Kế hoạch nghỉ hưu - 4 cols */}
        <div
          ref={passiveRef}
          className={`lg:col-span-4 space-y-6 transition-all duration-300 ${
            activeSubTab === 'passive'
              ? 'ring-2 ring-amber-400/80 rounded-2xl p-1 bg-amber-500/10 shadow-2xl scale-[1.01]'
              : ''
          }`}
        >
          {/* Top Middle Card: Thu nhập thụ động (Passive Income) */}
          <div className={`p-5 md:p-6 rounded-2xl bg-[#111e30] border shadow-xl space-y-4 ${
            activeSubTab === 'passive' ? 'border-amber-400/90 shadow-amber-500/20' : 'border-amber-500/30'
          }`}>
            <h3 className="text-base font-bold text-amber-300 font-display flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-amber-400" />
                <span>{t.passiveIncomeTitle}</span>
              </div>
              {activeSubTab === 'passive' && (
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-400/30 animate-pulse">
                  🎯 {language === 'vi' ? 'Đang chọn' : 'Active Focus'}
                </span>
              )}
            </h3>

            <div className="grid grid-cols-2 gap-3 items-center">
              {/* List with mini bars */}
              <div className="space-y-3">
                {/* Dividends */}
                <div className="space-y-1">
                  <div className="flex items-center space-x-2 text-xs">
                    <div className="p-1 rounded bg-amber-500/10 text-amber-400">
                      <Sparkles className="w-3 h-3" />
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-300 font-semibold">{t.dividends}</p>
                      <p className="text-xs font-bold text-amber-400 font-mono">$1,200/mo</p>
                    </div>
                  </div>
                  <div className="flex space-x-0.5 items-end h-4 pl-6">
                    <span className="w-1.5 h-2 bg-amber-400 rounded-xs" />
                    <span className="w-1.5 h-3 bg-amber-400 rounded-xs" />
                    <span className="w-1.5 h-2.5 bg-amber-400 rounded-xs" />
                    <span className="w-1.5 h-3.5 bg-amber-400 rounded-xs" />
                    <span className="w-1.5 h-4 bg-amber-400 rounded-xs" />
                  </div>
                </div>

                {/* Rentals */}
                <div className="space-y-1">
                  <div className="flex items-center space-x-2 text-xs">
                    <div className="p-1 rounded bg-amber-500/10 text-amber-400">
                      <TrendingUp className="w-3 h-3" />
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-300 font-semibold">{t.rentals}</p>
                      <p className="text-xs font-bold text-amber-400 font-mono">$2,500/mo</p>
                    </div>
                  </div>
                  <div className="flex space-x-0.5 items-end h-4 pl-6">
                    <span className="w-1.5 h-3 bg-amber-400 rounded-xs" />
                    <span className="w-1.5 h-3.5 bg-amber-400 rounded-xs" />
                    <span className="w-1.5 h-4 bg-amber-400 rounded-xs" />
                    <span className="w-1.5 h-4 bg-amber-400 rounded-xs" />
                    <span className="w-1.5 h-4 bg-amber-400 rounded-xs" />
                  </div>
                </div>

                {/* Royalties */}
                <div className="space-y-1">
                  <div className="flex items-center space-x-2 text-xs">
                    <div className="p-1 rounded bg-amber-500/10 text-amber-400">
                      <Info className="w-3 h-3" />
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-300 font-semibold">{t.royalties}</p>
                      <p className="text-xs font-bold text-amber-400 font-mono">$500/mo</p>
                    </div>
                  </div>
                  <div className="flex space-x-0.5 items-end h-4 pl-6">
                    <span className="w-1.5 h-1.5 bg-amber-400 rounded-xs" />
                    <span className="w-1.5 h-2 bg-amber-400 rounded-xs" />
                    <span className="w-1.5 h-2.5 bg-amber-400 rounded-xs" />
                    <span className="w-1.5 h-3 bg-amber-400 rounded-xs" />
                    <span className="w-1.5 h-3 bg-amber-400 rounded-xs" />
                  </div>
                </div>
              </div>

              {/* Passive Sources Donut Chart */}
              <div className="flex flex-col items-center justify-center text-center">
                <p className="text-[10px] font-semibold text-slate-300 mb-1">{t.totalPassiveSources}</p>
                <div className="relative w-28 h-28">
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="35" fill="none" stroke="#e6b85c" strokeWidth="20" strokeDasharray="132 220" />
                    <circle cx="50" cy="50" r="35" fill="none" stroke="#cca043" strokeWidth="20" strokeDasharray="61.6 220" strokeDashoffset="-132" />
                    <circle cx="50" cy="50" r="35" fill="none" stroke="#f5d061" strokeWidth="20" strokeDasharray="26.4 220" strokeDashoffset="-193.6" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[10px] font-bold text-slate-100 font-mono">$4.2k</span>
                  </div>
                </div>
                <div className="text-[9px] text-slate-400 mt-1 space-y-0.5">
                  <p>Cho thuê: 60% • Cổ tức: 28% • Bản quyền: 12%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Middle Card: Kế hoạch nghỉ hưu & SWR Speedometer (Matching Image 3) */}
          <div className="p-5 md:p-6 rounded-2xl bg-[#111e30] border border-amber-500/30 shadow-xl space-y-4 gold-glow-subtle">
            <h3 className="text-base font-bold text-amber-300 font-display flex items-center gap-2 border-b border-slate-800 pb-3">
              <TreeDeciduous className="w-5 h-5 text-amber-400" />
              <span>{t.retirementPlan}</span>
            </h3>

            {/* Financial Freedom Golden Badge */}
            <div className="text-center">
              <span className="inline-block px-6 py-1.5 rounded-lg bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-500 text-slate-950 font-extrabold text-xs tracking-wider shadow-md">
                {t.financialFreedomBadge}
              </span>
            </div>

            {/* SWR Gauge & Metrics */}
            <div className="grid grid-cols-2 gap-2 items-center pt-2">
              <div className="space-y-1">
                <p className="text-xs text-slate-300">{t.safeWithdrawalRate}:</p>
                <p className="text-3xl font-extrabold text-amber-400 font-mono tracking-tight">
                  {swrPercent}%
                </p>
              </div>

              {/* Speedometer Gauge Arc (Matching Image 3) */}
              <div className="relative w-32 h-20 mx-auto">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 120 70">
                  {/* Gauge Background Arcs */}
                  <path
                    d="M 15 65 A 45 45 0 0 1 105 65"
                    stroke="#334155"
                    strokeWidth="12"
                    fill="none"
                    strokeLinecap="round"
                  />
                  {/* Safe Zone (Green/Gold) */}
                  <path
                    d="M 35 30 A 45 45 0 0 1 85 30"
                    stroke="#10b981"
                    strokeWidth="12"
                    fill="none"
                  />
                  <path
                    d="M 60 20 A 45 45 0 0 1 95 40"
                    stroke="#f59e0b"
                    strokeWidth="12"
                    fill="none"
                  />

                  {/* Needle */}
                  <line
                    x1="60"
                    y1="65"
                    x2="88"
                    y2="28"
                    stroke="#0f172a"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <circle cx="60" cy="65" r="5" fill="#0f172a" />
                </svg>
                <div className="flex justify-between text-[8px] text-slate-400 font-mono mt-1">
                  <span>Quy tắc 4%</span>
                  <span className="text-emerald-400 font-bold">Vùng an toàn</span>
                  <span>Thận trọng 3.5%</span>
                </div>
              </div>
            </div>

            {/* Descriptive Safe Withdrawal Text */}
            <p className="text-[11px] text-slate-300 leading-relaxed bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
              {t.swrExplanation.replace(
                '{amount}',
                formatCurrency(annualSafeWithdrawalUSD > 0 ? annualSafeWithdrawalUSD : 32300, currency)
              )}
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: Tăng trưởng tài sản / Tài sản đầu tư - 3 cols */}
        <div className="lg:col-span-3 p-5 md:p-6 rounded-2xl bg-[#111e30] border border-amber-500/30 shadow-xl space-y-5 gold-glow-subtle">
          <h3 className="text-base font-bold text-amber-300 font-display flex items-center gap-2 border-b border-slate-800 pb-3">
            <PieIcon className="w-5 h-5 text-amber-400" />
            <span>{t.assetGrowth}</span>
          </h3>

          {/* Donut Chart (Matching Image 3: Stocks 55%, ETFs 30%, P2P 10%, Bonds 5%) */}
          <div className="flex flex-col items-center justify-center pt-2">
            <div className="relative w-40 h-40">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                {/* Stocks 55% -> gold */}
                <circle cx="50" cy="50" r="35" fill="none" stroke="#cca043" strokeWidth="22" strokeDasharray="120.9 220" />
                {/* ETFs 30% -> blue */}
                <circle cx="50" cy="50" r="35" fill="none" stroke="#3b82f6" strokeWidth="22" strokeDasharray="66 220" strokeDashoffset="-120.9" />
                {/* P2P 10% -> cyan */}
                <circle cx="50" cy="50" r="35" fill="none" stroke="#06b6d4" strokeWidth="22" strokeDasharray="22 220" strokeDashoffset="-186.9" />
                {/* Bonds 5% -> emerald */}
                <circle cx="50" cy="50" r="35" fill="none" stroke="#10b981" strokeWidth="22" strokeDasharray="11 220" strokeDashoffset="-208.9" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[10px] text-slate-400 font-mono">{t.investmentAssets}</span>
                <span className="text-sm font-bold text-slate-100 font-mono">100%</span>
              </div>
            </div>
          </div>

          {/* Allocation Legend */}
          <div className="space-y-2.5 pt-2 text-xs">
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-2 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-[#cca043]" /> {t.stocks}
              </span>
              <span className="font-mono font-bold text-slate-100">55%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-2 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-[#3b82f6]" /> {t.etfs}
              </span>
              <span className="font-mono font-bold text-slate-100">30%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-2 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-[#06b6d4]" /> {t.p2pLending}
              </span>
              <span className="font-mono font-bold text-slate-100">10%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-2 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]" /> {t.bonds}
              </span>
              <span className="font-mono font-bold text-slate-100">5%</span>
            </div>
          </div>

          {/* Total Investment Assets */}
          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
            <p className="text-[10px] text-slate-400 uppercase tracking-wider">{t.totalInvestmentAssets}:</p>
            <p className="text-lg font-bold text-amber-400 font-mono mt-0.5">
              {formatCurrency(totalInvestmentAssetsUSD, currency)}
            </p>
          </div>
        </div>
      </div>

      {/* Footer Links Matching Image 3 */}
      <footer className="flex flex-wrap items-center justify-center gap-6 pt-6 border-t border-slate-800/80 text-xs text-slate-400">
        <a href="#privacy" className="hover:text-amber-300 transition-colors">
          {t.privacyPolicy}
        </a>
        <span>•</span>
        <a href="#terms" className="hover:text-amber-300 transition-colors">
          {t.termsOfService}
        </a>
        <span>•</span>
        <a href="#contact" className="hover:text-amber-300 transition-colors">
          {t.contactUs}
        </a>
      </footer>
    </div>
  );
};
