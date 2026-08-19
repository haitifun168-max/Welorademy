import React from 'react';
import { X, ArrowRight, Shield, Flame, LineChart, CheckCircle2, TrendingUp } from 'lucide-react';
import { FinancialNode, ScreenType, SubTabType, Currency, Language } from '../../types';
import { translations } from '../../translations';
import { formatCurrency } from '../../data/initialData';

interface NodeDetailModalProps {
  node: FinancialNode | null;
  onClose: () => void;
  onNavigateScreen: (screen: ScreenType, subTab?: SubTabType | any) => void;
  currency: Currency;
  language: Language;
}

export const NodeDetailModal: React.FC<NodeDetailModalProps> = ({
  node,
  onClose,
  onNavigateScreen,
  currency,
  language,
}) => {
  if (!node) return null;
  const t = translations[language];

  const getCategoryColor = () => {
    switch (node.category) {
      case 'safety':
        return 'from-amber-600 to-amber-500 text-amber-400';
      case 'freedom':
        return 'from-yellow-500 to-amber-400 text-yellow-300';
      case 'legacy':
        return 'from-emerald-500 to-teal-400 text-emerald-300';
    }
  };

  const getCategoryTitle = () => {
    switch (node.category) {
      case 'safety':
        return t.zoneSafety;
      case 'freedom':
        return t.zoneFreedom;
      case 'legacy':
        return t.zoneLegacy;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#0f1c2e] border border-amber-500/40 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl gold-glow">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#0b1422]">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-400/90 font-mono">
                {getCategoryTitle()}
              </span>
              <h3 className="text-lg font-bold text-slate-100 font-display">
                {language === 'vi' ? node.titleVi : node.titleEn}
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
        <div className="p-6 space-y-5">
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800/80 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400">{language === 'vi' ? 'Giá trị hiện hành' : 'Current Value / Status'}</p>
              <p className="text-xl font-bold text-amber-400 font-mono mt-1">
                {language === 'vi' ? node.valueVi : node.valueEn}
              </p>
            </div>
            {node.percentage !== undefined && (
              <div className="text-right">
                <span className="text-xs text-slate-400">{t.current}</span>
                <p className="text-lg font-bold text-emerald-400 font-mono">{node.percentage}%</p>
              </div>
            )}
          </div>

          <div className="text-xs text-slate-300 leading-relaxed bg-slate-950/40 p-4 rounded-xl border border-slate-800/50">
            {language === 'vi' ? node.descriptionVi : node.descriptionEn}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-800 bg-[#0b1422]">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            {t.close}
          </button>
          <button
            onClick={() => {
              onClose();
              onNavigateScreen(node.targetScreen, node.targetSubTab);
            }}
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-md flex items-center space-x-1.5 transition-all"
          >
            <span>{language === 'vi' ? 'Xem màn hình chuyên sâu' : 'Go to Dedicated Screen'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
