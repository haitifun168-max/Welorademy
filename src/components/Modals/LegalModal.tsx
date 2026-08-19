import React from 'react';
import { X, Scale, FileText, CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import { LegalStatusData, Currency, Language } from '../../types';
import { translations } from '../../translations';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  legalData: LegalStatusData;
  language: Language;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  isOpen,
  onClose,
  legalData,
  language,
}) => {
  if (!isOpen) return null;
  const t = translations[language];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#0f1c2e] border border-amber-500/30 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl gold-glow">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#0b1422]">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-100 font-display">
                {language === 'vi' ? 'Hồ sơ Pháp Lý & Thừa Kế' : 'Legal & Estate Planning Status'}
              </h3>
              <p className="text-xs text-slate-400">
                {language === 'vi'
                  ? 'Bảo vệ quyền lợi hợp pháp và chuyển giao tài sản suôn sẻ'
                  : 'Protecting legal rights and ensuring smooth wealth inheritance'}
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
          {/* Will */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <FileText className="w-4 h-4 text-amber-400" />
                <span className="text-sm font-semibold text-slate-200">{t.willStatus}</span>
              </div>
              <p className="text-xs text-slate-400">
                {language === 'vi'
                  ? 'Bản di chúc chỉ định phân chia tài sản và người giám hộ cho con trẻ.'
                  : 'Legal document distributing assets and appointing child guardians.'}
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30 whitespace-nowrap">
              {language === 'vi' ? legalData.willStatusVi : legalData.willStatusEn}
            </span>
          </div>

          {/* Power of Attorney */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span className="text-sm font-semibold text-slate-200">{t.powerOfAttorney}</span>
              </div>
              <p className="text-xs text-slate-400">
                {language === 'vi'
                  ? 'Ủy quyền y tế & tài chính có hiệu lực khi bạn tạm thời mất khả năng hành vi.'
                  : 'Durable financial and medical power of attorney active.'}
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 whitespace-nowrap">
              {language === 'vi' ? legalData.powerOfAttorneyVi : legalData.powerOfAttorneyEn}
            </span>
          </div>

          {/* Estate Planning */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-semibold text-slate-200">{t.estatePlanning}</span>
              </div>
              <p className="text-xs text-slate-400">
                {language === 'vi'
                  ? 'Cấu trúc quỹ ủy thác gia đình nhằm tối ưu thuế và bảo tồn tài sản đời sau.'
                  : 'Family trust architecture and generational tax optimization.'}
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-500/15 text-blue-300 border border-blue-500/30 whitespace-nowrap">
              {language === 'vi' ? legalData.estatePlanVi : legalData.estatePlanEn}
            </span>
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
