import React, { useState } from 'react';
import {
  TrendingUp,
  Building2,
  Sparkles,
  Shield,
  GraduationCap,
  FileText,
  Compass,
  ArrowUpRight,
  ChevronDown,
  UserCheck,
} from 'lucide-react';
import {
  NetWorthMilestone,
  InflationHedgeItem,
  AnnuityPlanData,
  EducationLegacyData,
  Currency,
  Language,
  LegacySubTab,
} from '../types';
import { translations } from '../translations';
import { formatCurrency } from '../data/initialData';

interface LegacyScreenProps {
  milestones: NetWorthMilestone[];
  inflationHedges: InflationHedgeItem[];
  annuityPlan: AnnuityPlanData;
  educationLegacy: EducationLegacyData;
  onOpenPrinciplesModal: (principleId?: string) => void;
  currency: Currency;
  language: Language;
  initialSubTab?: LegacySubTab;
}

export const LegacyScreen: React.FC<LegacyScreenProps> = ({
  milestones,
  inflationHedges,
  annuityPlan,
  educationLegacy,
  onOpenPrinciplesModal,
  currency,
  language,
  initialSubTab = 'growth',
}) => {
  const t = translations[language];
  const [activeSubTab, setActiveSubTab] = useState<LegacySubTab>(initialSubTab);

  React.useEffect(() => {
    if (initialSubTab) {
      setActiveSubTab(initialSubTab);
    }
  }, [initialSubTab]);

  const realEstate = inflationHedges.find((h) => h.id === 'real-estate') || inflationHedges[0];
  const gold = inflationHedges.find((h) => h.id === 'gold') || inflationHedges[1];

  return (
    <div className="relative space-y-8 animate-fade-in text-slate-100 pb-12">
      {/* Deep Teal / Emerald Atmospheric Background Pattern */}
      <div className="absolute inset-0 -z-10 opacity-35 bg-[radial-gradient(ellipse_at_top,rgba(18,60,74,0.6),transparent_70%)] pointer-events-none" />

      {/* Top Header & Subtitle Matching Image 4 */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl md:text-4xl font-bold font-display tracking-tight bg-gradient-to-r from-amber-200 via-amber-300 to-yellow-400 bg-clip-text text-transparent">
          {t.screenLegacy}
        </h2>
        <p className="text-xs md:text-sm text-slate-300 font-medium max-w-2xl mx-auto">
          {t.legacySubtitle}
        </p>
      </div>

      {/* Sub-Navigation Pills (Matching Image 4) */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          onClick={() => setActiveSubTab('growth')}
          className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
            activeSubTab === 'growth'
              ? 'bg-[#184e5e] text-amber-300 border border-teal-400/40 shadow-md'
              : 'bg-slate-900/80 text-slate-300 hover:text-white border border-slate-800'
          }`}
        >
          {t.subnavNetWorthGrowth}
        </button>
        <button
          onClick={() => setActiveSubTab('inflation')}
          className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
            activeSubTab === 'inflation'
              ? 'bg-[#184e5e] text-amber-300 border border-teal-400/40 shadow-md'
              : 'bg-slate-900/80 text-slate-300 hover:text-white border border-slate-800'
          }`}
        >
          {t.subnavInflationShield}
        </button>
        <button
          onClick={() => setActiveSubTab('annuity')}
          className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
            activeSubTab === 'annuity'
              ? 'bg-[#184e5e] text-amber-300 border border-teal-400/40 shadow-md'
              : 'bg-slate-900/80 text-slate-300 hover:text-white border border-slate-800'
          }`}
        >
          {t.subnavRetirement}
        </button>
        <button
          onClick={() => setActiveSubTab('education')}
          className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
            activeSubTab === 'education'
              ? 'bg-[#184e5e] text-amber-300 border border-teal-400/40 shadow-md'
              : 'bg-slate-900/80 text-slate-300 hover:text-white border border-slate-800'
          }`}
        >
          {t.subnavLegacyEdu}
        </button>
      </div>

      {/* Main 2x2 Bento Grid Matching Image 4 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* CARD 1 (Top-Left, 7 cols): Tăng trưởng tài sản ròng lịch sử (2000 - 2050) */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-[#091b26]/90 border border-teal-500/30 shadow-2xl flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <h3 className="text-base font-bold text-slate-100 font-display">
              {t.historicalNetWorth}
            </h3>
            <span className="text-xs text-teal-300 font-mono">2050: $10M+</span>
          </div>

          {/* Interactive Historical SVG Chart */}
          <div className="h-60 w-full relative pt-2">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 500 200">
              <defs>
                <linearGradient id="cyanAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#0f766e" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="40" y1="20" x2="480" y2="20" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="40" y1="60" x2="480" y2="60" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="40" y1="100" x2="480" y2="100" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="40" y1="140" x2="480" y2="140" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="40" y1="175" x2="480" y2="175" stroke="#334155" strokeWidth="1" />

              {/* Y Axis Labels */}
              <text x="5" y="25" fill="#64748b" fontSize="9">$10M+</text>
              <text x="5" y="65" fill="#64748b" fontSize="9">$7M</text>
              <text x="5" y="105" fill="#64748b" fontSize="9">$3.5M</text>
              <text x="5" y="145" fill="#64748b" fontSize="9">$500k</text>

              {/* Area Gradient Fill under line */}
              <path
                d="M 50 145 C 110 140 160 130 210 105 C 270 85 340 60 400 50 C 440 38 460 25 475 20 L 475 175 L 50 175 Z"
                fill="url(#cyanAreaGrad)"
              />

              {/* Cyan Glowing Main Line */}
              <path
                d="M 50 145 C 110 140 160 130 210 105 C 270 85 340 60 400 50 C 440 38 460 25 475 20"
                stroke="#5eead4"
                strokeWidth="3.5"
                fill="none"
              />

              {/* Milestone Dots & Callouts matching Image 4 */}
              {/* 2023: $3.5M Milestone */}
              <circle cx="210" cy="105" r="5" fill="#5eead4" stroke="#091b26" strokeWidth="2" />
              <text x="185" y="95" fill="#e2e8f0" fontSize="10" fontWeight="bold">2023: $3.5M</text>

              {/* 2035: $7M Milestone */}
              <circle cx="340" cy="65" r="5" fill="#5eead4" stroke="#091b26" strokeWidth="2" />
              <text x="315" y="55" fill="#e2e8f0" fontSize="10" fontWeight="bold">2035: $7M</text>

              {/* 2050: $10M+ Milestone */}
              <circle cx="475" cy="20" r="6" fill="#fde047" stroke="#091b26" strokeWidth="2" />
              <text x="415" y="15" fill="#fde047" fontSize="10" fontWeight="bold">2050: $10M+</text>

              {/* X Axis Labels */}
              <text x="45" y="192" fill="#94a3b8" fontSize="9">2000</text>
              <text x="105" y="192" fill="#94a3b8" fontSize="9">2018</text>
              <text x="155" y="192" fill="#94a3b8" fontSize="9">2021</text>
              <text x="200" y="192" fill="#5eead4" fontSize="9" fontWeight="bold">2023</text>
              <text x="260" y="192" fill="#94a3b8" fontSize="9">2030</text>
              <text x="325" y="192" fill="#94a3b8" fontSize="9">2035</text>
              <text x="390" y="192" fill="#94a3b8" fontSize="9">2040</text>
              <text x="455" y="192" fill="#fde047" fontSize="9" fontWeight="bold">2050</text>
            </svg>
          </div>

          {/* Current Total Net Worth Callout */}
          <div className="pt-2 text-center">
            <span className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-teal-500/10 border border-teal-400/30 text-teal-300 font-mono text-sm font-bold shadow-inner">
              <span>{t.currentTotalNetWorth}:</span>
              <span className="text-amber-300">
                {currency === 'VND' ? '88.5 tỷ VND' : '$3,540,000'}
              </span>
              <span className="text-emerald-400">↗</span>
            </span>
          </div>
        </div>

        {/* CARD 2 (Top-Right, 5 cols): Phân tích Chống lạm phát (Inflation Hedge) */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-[#091b26]/90 border border-teal-500/30 shadow-2xl space-y-4">
          <h3 className="text-base font-bold text-slate-100 font-display border-b border-slate-800/80 pb-3">
            {t.inflationAnalysis}
          </h3>

          {/* Subcard A: Real Estate */}
          <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-200">{t.realEstate}</h4>
                  <p className="text-[10px] text-teal-300 font-mono font-medium">
                    {t.currentAllocation}: {realEstate.allocationPercent}% ({formatCurrency(realEstate.amountUSD, currency, true)})
                  </p>
                </div>
              </div>

              {/* Mini Real Estate Growth vs Inflation Bars */}
              <div className="flex items-end space-x-1.5 h-8">
                <div className="w-2.5 h-6 bg-amber-400 rounded-xs" title="Real Estate Growth" />
                <div className="w-2.5 h-3 bg-teal-400 rounded-xs" title="Inflation Rate" />
                <div className="w-2.5 h-8 bg-amber-400 rounded-xs" />
                <div className="w-2.5 h-4 bg-teal-400 rounded-xs" />
              </div>
            </div>
            <p className="text-[11px] text-slate-400 italic">
              {language === 'vi' ? realEstate.descriptionVi : realEstate.descriptionEn}
            </p>
          </div>

          {/* Subcard B: Gold & Precious Metals */}
          <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-200">{t.goldPreciousMetals}</h4>
                  <p className="text-[10px] text-amber-300 font-mono font-medium">
                    {t.currentAllocation}: {gold.allocationPercent}% ({formatCurrency(gold.amountUSD, currency, true)})
                  </p>
                </div>
              </div>

              {/* Gold Sparkline */}
              <div className="w-24 h-7">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 100 30">
                  <path
                    d="M 0 25 L 30 18 L 60 14 L 100 5"
                    stroke="#fbbf24"
                    strokeWidth="2.5"
                    fill="none"
                  />
                </svg>
              </div>
            </div>
            <p className="text-[11px] text-slate-400 italic">
              {language === 'vi' ? gold.descriptionVi : gold.descriptionEn}
            </p>
          </div>
        </div>

        {/* CARD 3 (Bottom-Left, 6 cols): Kế hoạch hưu trí (Niên kim) */}
        <div className="lg:col-span-6 p-6 rounded-2xl bg-[#091b26]/90 border border-teal-500/30 shadow-2xl space-y-4">
          <h3 className="text-base font-bold text-slate-100 font-display border-b border-slate-800/80 pb-3">
            {t.annuityPlan}
          </h3>

          <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between gap-4">
            <div className="flex items-center space-x-3.5">
              <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
                <Shield className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <p className="text-xs text-slate-400 uppercase tracking-wider">{t.projectedMonthlyIncome}:</p>
                <div className="flex items-baseline space-x-2">
                  <span className="text-2xl font-bold text-amber-400 font-mono">
                    {formatCurrency(annuityPlan.guaranteedMonthlyUSD, currency)}
                  </span>
                  <span className="text-xs text-emerald-400 font-semibold">({t.guaranteedForLife})</span>
                </div>
                <p className="text-xs text-slate-300">
                  {t.annuityInvestment}: <strong className="text-slate-100 font-mono">{formatCurrency(annuityPlan.principalUSD, currency)}</strong>
                </p>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            {t.annuityDesc}
          </p>
        </div>

        {/* CARD 4 (Bottom-Right, 6 cols): Kế hoạch Di sản & Giáo dục */}
        <div className="lg:col-span-6 p-6 rounded-2xl bg-[#091b26]/90 border border-teal-500/30 shadow-2xl flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-100 font-display border-b border-slate-800/80 pb-3">
              {t.legacyEducationPlan}
            </h3>

            {/* Education Progress */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-teal-400" />
                  <span>{t.educationFundTarget} ({formatCurrency(educationLegacy.educationTargetUSD, currency, true)}):</span>
                </span>
                <span className="text-teal-300 font-bold font-mono">
                  {educationLegacy.educationPercentage}% {t.funded} ({formatCurrency(educationLegacy.educationFundedUSD, currency, true)})
                </span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700">
                <div
                  className="bg-gradient-to-r from-teal-500 to-cyan-400 h-full rounded-full"
                  style={{ width: `${educationLegacy.educationPercentage}%` }}
                />
              </div>
            </div>

            {/* Legacy Plan Completion */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-amber-400" />
                  <span>{t.legacyPlanCompletion}:</span>
                </span>
                <span className="text-amber-300 font-bold font-mono">
                  {educationLegacy.estatePlanCompletionPercentage}% {t.completed} ({t.willsTrustsBeneficiaries})
                </span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700">
                <div
                  className="bg-gradient-to-r from-amber-500 to-yellow-400 h-full rounded-full"
                  style={{ width: `${educationLegacy.estatePlanCompletionPercentage}%` }}
                />
              </div>
            </div>
          </div>

          <button
            onClick={() => onOpenPrinciplesModal()}
            className="w-full py-2.5 px-4 rounded-xl bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/30 hover:border-teal-400 text-teal-200 text-xs font-semibold tracking-wide transition-all text-center"
          >
            {t.viewPlanDetails}
          </button>
        </div>
      </div>

      {/* BOTTOM FIRST PRINCIPLES BAR (Matching Image 4) */}
      <div className="p-4 rounded-2xl bg-[#07131b]/95 border border-teal-500/40 shadow-2xl flex flex-wrap items-center justify-between gap-4">
        <div
          onClick={() => onOpenPrinciplesModal()}
          className="flex items-center space-x-2 text-amber-300 hover:text-amber-200 cursor-pointer font-bold text-xs font-display transition-colors"
        >
          <Compass className="w-4 h-4 text-amber-400" />
          <span>{t.firstPrinciplesTitle}</span>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
          <button
            onClick={() => onOpenPrinciplesModal('cashflow')}
            className="hover:text-amber-300 transition-colors cursor-pointer"
          >
            {t.principleCashflow}
          </button>
          <span>•</span>
          <button
            onClick={() => onOpenPrinciplesModal('compound')}
            className="hover:text-amber-300 transition-colors cursor-pointer"
          >
            {t.principleCompound}
          </button>
          <span>•</span>
          <button
            onClick={() => onOpenPrinciplesModal('risk')}
            className="hover:text-amber-300 transition-colors cursor-pointer"
          >
            {t.principleRisk}
          </button>
          <span>•</span>
          <button
            onClick={() => onOpenPrinciplesModal('behavior')}
            className="hover:text-amber-300 transition-colors cursor-pointer"
          >
            {t.principleBehavior}
          </button>
          <span>•</span>
          <button
            onClick={() => onOpenPrinciplesModal('tax-inflation')}
            className="hover:text-amber-300 transition-colors cursor-pointer"
          >
            {t.principleTaxInflation}
          </button>
        </div>
      </div>
    </div>
  );
};
