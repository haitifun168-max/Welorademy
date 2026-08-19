import React from 'react';
import {
  TrendingUp,
  ArrowRight,
  Shield,
  Flame,
  GraduationCap,
  Sparkles,
  DollarSign,
  LineChart as LineChartIcon,
  ChevronRight,
} from 'lucide-react';
import { FinancialTreeSVG } from './FinancialTreeSVG';
import {
  FinancialNode,
  TransactionItem,
  ScreenType,
  Currency,
  Language,
  SubTabType,
} from '../types';
import { translations } from '../translations';
import { formatCurrency } from '../data/initialData';

interface OverviewScreenProps {
  nodes: FinancialNode[];
  transactions: TransactionItem[];
  onSelectNode: (node: FinancialNode) => void;
  onNavigateScreen: (screen: ScreenType, subTab?: SubTabType | any) => void;
  currency: Currency;
  language: Language;
}

export const OverviewScreen: React.FC<OverviewScreenProps> = ({
  nodes,
  transactions,
  onSelectNode,
  onNavigateScreen,
  currency,
  language,
}) => {
  const t = translations[language];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Interactive Masterpiece Cây Tài Chính (Financial Tree) */}
      <div className="relative">
        <FinancialTreeSVG
          nodes={nodes}
          onSelectNode={onSelectNode}
          onNavigateScreen={onNavigateScreen}
          currency={currency}
          language={language}
        />
      </div>

      {/* 3 Bottom Summary Cards (Matching Image 1) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Card 1: Giao dịch gần đây (Recent Transactions) */}
        <div className="p-4 rounded-2xl bg-[#0f1c2e] border border-slate-800/90 hover:border-amber-500/30 transition-all flex flex-col justify-between shadow-lg">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
              <span className="text-sm font-bold text-slate-100 font-display flex items-center gap-1.5">
                <span>{t.recentTransactions}</span>
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </div>

            <div className="mt-3 space-y-2.5">
              {transactions.slice(0, 3).map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between text-xs p-2 rounded-lg bg-slate-900/60 border border-slate-800/60"
                >
                  <div className="space-y-0.5 truncate pr-2">
                    <p className="text-slate-200 font-medium truncate">
                      {language === 'vi' ? tx.titleVi : tx.titleEn}
                    </p>
                    <p className="text-[10px] text-slate-400">{tx.date}</p>
                  </div>
                  <span
                    className={`font-mono font-bold shrink-0 ${
                      tx.amountUSD > 0 ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {tx.amountUSD > 0 ? '+' : ''}
                    {formatCurrency(tx.amountUSD, currency, true)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => onNavigateScreen('safety')}
            className="mt-3 text-xs text-amber-400 hover:text-amber-300 font-medium flex items-center justify-center gap-1 pt-2 border-t border-slate-800/60 transition-colors"
          >
            <span>{t.allTransactions}</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Card 2: Xu hướng thị trường (Market Trends) */}
        <div className="p-4 rounded-2xl bg-[#0f1c2e] border border-slate-800/90 hover:border-amber-500/30 transition-all flex flex-col justify-between shadow-lg">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
              <span className="text-sm font-bold text-slate-100 font-display">
                {t.marketTrends}
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </div>

            <div className="mt-3 space-y-2">
              <div className="flex justify-between items-center text-xs p-2 rounded-lg bg-slate-900/60 border border-slate-800/60">
                <span className="text-slate-300">VN-Index</span>
                <span className="text-emerald-400 font-mono font-bold">1,288.4 (+1.2%)</span>
              </div>
              <div className="flex justify-between items-center text-xs p-2 rounded-lg bg-slate-900/60 border border-slate-800/60">
                <span className="text-slate-300">S&P 500</span>
                <span className="text-emerald-400 font-mono font-bold">5,648.2 (+0.8%)</span>
              </div>
              <div className="flex justify-between items-center text-xs p-2 rounded-lg bg-slate-900/60 border border-slate-800/60">
                <span className="text-slate-300">{language === 'vi' ? 'Vàng Thế Giới' : 'Gold (Spot)'}</span>
                <span className="text-amber-400 font-mono font-bold">$2,490/oz (+1.5%)</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigateScreen('freedom')}
            className="mt-3 text-xs text-amber-400 hover:text-amber-300 font-medium flex items-center justify-center gap-1 pt-2 border-t border-slate-800/60 transition-colors"
          >
            <span>{t.viewMarkets}</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Card 3: Tiến độ mục tiêu tài chính (Financial Goal Progress) */}
        <div className="p-4 rounded-2xl bg-[#0f1c2e] border border-slate-800/90 hover:border-amber-500/30 transition-all flex flex-col justify-between shadow-lg">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
              <span className="text-sm font-bold text-slate-100 font-display">
                {t.financialGoalsProgress}
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </div>

            <div className="mt-3 space-y-3">
              {/* Emergency Goal */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">{t.nodeEmergencyFund}</span>
                  <span className="text-amber-400 font-mono font-bold">75%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-amber-400 h-full rounded-full" style={{ width: '75%' }} />
                </div>
              </div>

              {/* FIRE Goal */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">{t.nodeFireNumber}</span>
                  <span className="text-amber-300 font-mono font-bold">65%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-amber-500 h-full rounded-full" style={{ width: '65%' }} />
                </div>
              </div>

              {/* Edu Fund Goal */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">{t.nodeEduFund}</span>
                  <span className="text-emerald-400 font-mono font-bold">60%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-emerald-400 h-full rounded-full" style={{ width: '60%' }} />
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigateScreen('legacy')}
            className="mt-3 text-xs text-amber-400 hover:text-amber-300 font-medium flex items-center justify-center gap-1 pt-2 border-t border-slate-800/60 transition-colors"
          >
            <span>{t.viewAllGoals}</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
