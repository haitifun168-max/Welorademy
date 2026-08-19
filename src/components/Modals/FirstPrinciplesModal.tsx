import React from 'react';
import { X, BookOpen, Compass, Lightbulb, Shield, Layers, Zap } from 'lucide-react';
import { firstPrinciplesList } from '../../data/initialData';
import { Language } from '../../types';
import { translations } from '../../translations';

interface FirstPrinciplesModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  selectedPrincipleId?: string;
}

export const FirstPrinciplesModal: React.FC<FirstPrinciplesModalProps> = ({
  isOpen,
  onClose,
  language,
  selectedPrincipleId,
}) => {
  if (!isOpen) return null;
  const t = translations[language];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0c1824] border border-amber-500/40 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl gold-glow">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#08121c]">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-amber-300 font-display">
                {t.firstPrinciplesTitle}
              </h3>
              <p className="text-xs text-slate-400">
                {language === 'vi'
                  ? '5 Định luật Bất biến giúp Cây Tài Chính sinh trưởng trường tồn'
                  : '5 Immutable Laws empowering generational wealth resilience'}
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
        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {firstPrinciplesList.map((p) => {
            const isSelected = selectedPrincipleId === p.id;
            return (
              <div
                key={p.id}
                className={`p-4 rounded-xl border transition-all ${
                  isSelected
                    ? 'bg-amber-500/10 border-amber-400/60 shadow-lg'
                    : 'bg-slate-900/60 border-slate-800 hover:border-amber-500/30'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-amber-400 font-display">
                    {language === 'vi' ? p.titleVi : p.titleEn}
                  </h4>
                  <span className="text-xs font-medium text-slate-400 italic">
                    "{language === 'vi' ? p.shortVi : p.shortEn}"
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  {language === 'vi' ? p.descVi : p.descEn}
                </p>
              </div>
            );
          })}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end space-x-3 px-6 py-4 border-t border-slate-800 bg-[#08121c]">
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
