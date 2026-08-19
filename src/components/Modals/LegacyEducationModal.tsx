import React, { useState } from 'react';
import { X, GraduationCap, FileText, CheckSquare, Save, CheckCircle2, Award, Heart } from 'lucide-react';
import { EducationLegacyData, Currency, Language } from '../../types';
import { translations } from '../../translations';
import { formatCurrency } from '../../data/initialData';

interface LegacyEducationModalProps {
  isOpen: boolean;
  onClose: () => void;
  educationLegacy: EducationLegacyData;
  onSave: (updatedData: EducationLegacyData) => void;
  currency: Currency;
  language: Language;
}

export const LegacyEducationModal: React.FC<LegacyEducationModalProps> = ({
  isOpen,
  onClose,
  educationLegacy,
  onSave,
  currency,
  language,
}) => {
  if (!isOpen) return null;
  const t = translations[language];

  const [educationTargetUSD, setEducationTargetUSD] = useState(educationLegacy.educationTargetUSD);
  const [educationFundedUSD, setEducationFundedUSD] = useState(educationLegacy.educationFundedUSD);

  const [estateElements, setEstateElements] = useState(
    educationLegacy.estateElements || [
      { nameVi: 'Di chúc pháp lý hợp lệ', nameEn: 'Legally Valid Will', status: 'completed' },
      { nameVi: 'Quỹ Tín thác Gia đình', nameEn: 'Family Trust Fund', status: 'in_progress' },
      { nameVi: 'Ủy quyền tài chính & Y tế', nameEn: 'Financial & Medical POA', status: 'completed' },
      { nameVi: 'Tối ưu hóa Thuế di sản', nameEn: 'Estate Tax Optimization', status: 'in_progress' },
      { nameVi: 'Danh mục Người thụ hưởng', nameEn: 'Beneficiary Designation', status: 'completed' },
    ]
  );

  const [isSaved, setIsSaved] = useState(false);

  const educationPercent = Math.min(100, Math.round((educationFundedUSD / (educationTargetUSD || 1)) * 100));

  const completedCount = estateElements.filter((item) => item.status === 'completed').length;
  const estatePercent = Math.round((completedCount / estateElements.length) * 100);

  const toggleElementStatus = (index: number) => {
    const updated = [...estateElements];
    const current = updated[index].status;
    updated[index].status = current === 'completed' ? 'in_progress' : current === 'in_progress' ? 'pending' : 'completed';
    setEstateElements(updated);
  };

  const handleSave = () => {
    const updated: EducationLegacyData = {
      ...educationLegacy,
      educationTargetUSD,
      educationTargetVND: educationTargetUSD * 25000,
      educationFundedUSD,
      educationFundedVND: educationFundedUSD * 25000,
      educationPercentage: educationPercent,
      estatePlanCompletionPercentage: estatePercent,
      estateElements,
    };
    onSave(updated);
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0b1626] border border-amber-500/40 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl gold-glow">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#07101d]">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 font-mono">
                {language === 'vi' ? 'Quản lý Di Sản & Giáo Dục' : 'Legacy & Education Management'}
              </span>
              <h3 className="text-lg font-bold text-slate-100 font-display">
                {t.legacyEducationPlan}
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
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto custom-scrollbar">
          {/* Section 1: Education Fund */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div className="flex items-center space-x-2 text-teal-300 font-bold text-sm">
                <GraduationCap className="w-4 h-4 text-teal-400" />
                <span>{t.educationFundTarget}</span>
              </div>
              <span className="text-xs font-mono font-bold text-teal-400">
                {educationPercent}% {t.funded}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  {language === 'vi' ? 'Số tiền tích lũy hiện có (USD)' : 'Funded Amount (USD)'}
                </label>
                <input
                  type="number"
                  value={educationFundedUSD}
                  onChange={(e) => setEducationFundedUSD(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-100 text-xs font-mono focus:border-teal-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  {language === 'vi' ? 'Mục tiêu Quỹ du học / Đại học (USD)' : 'Target Fund Goal (USD)'}
                </label>
                <input
                  type="number"
                  value={educationTargetUSD}
                  onChange={(e) => setEducationTargetUSD(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-100 text-xs font-mono focus:border-teal-400 focus:outline-none"
                />
              </div>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden border border-slate-800">
              <div
                className="bg-gradient-to-r from-teal-500 to-cyan-400 h-full rounded-full transition-all duration-300"
                style={{ width: `${educationPercent}%` }}
              />
            </div>
          </div>

          {/* Section 2: Estate Planning Checklist */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div className="flex items-center space-x-2 text-amber-300 font-bold text-sm">
                <FileText className="w-4 h-4 text-amber-400" />
                <span>{t.legacyPlanCompletion}</span>
              </div>
              <span className="text-xs font-mono font-bold text-amber-400">
                {estatePercent}% {t.completed}
              </span>
            </div>

            <p className="text-xs text-slate-400">
              {language === 'vi'
                ? 'Nhấp vào mục bên dưới để thay đổi trạng thái chuẩn bị di sản:'
                : 'Click items below to toggle state:'}
            </p>

            <div className="space-y-2">
              {estateElements.map((item, index) => (
                <button
                  key={index}
                  onClick={() => toggleElementStatus(index)}
                  className="w-full flex items-center justify-between p-3 rounded-lg bg-slate-950/70 border border-slate-800 hover:border-amber-500/40 text-left transition-colors cursor-pointer"
                >
                  <div className="flex items-center space-x-3">
                    <CheckSquare
                      className={`w-4 h-4 ${
                        item.status === 'completed'
                          ? 'text-emerald-400'
                          : item.status === 'in_progress'
                          ? 'text-amber-400'
                          : 'text-slate-600'
                      }`}
                    />
                    <span className="text-xs text-slate-200 font-medium">
                      {language === 'vi' ? item.nameVi : item.nameEn}
                    </span>
                  </div>
                  <span
                    className={`px-2 py-0.5 text-[10px] font-bold rounded-full uppercase tracking-wider ${
                      item.status === 'completed'
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                        : item.status === 'in_progress'
                        ? 'bg-amber-950 text-amber-300 border border-amber-500/30'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {item.status === 'completed'
                      ? language === 'vi' ? 'Hoàn thành' : 'Completed'
                      : item.status === 'in_progress'
                      ? language === 'vi' ? 'Đang soạn' : 'In Progress'
                      : language === 'vi' ? 'Chưa làm' : 'Pending'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-800 bg-[#07101d]">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            {t.close}
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-lg flex items-center space-x-2 transition-all cursor-pointer"
          >
            {isSaved ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>{language === 'vi' ? 'Đã lưu!' : 'Saved!'}</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>{language === 'vi' ? 'Lưu thông tin' : 'Save Plan'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
