import React, { useState } from 'react';
import { X, Umbrella, Plus, CheckCircle, ShieldCheck, FileCheck } from 'lucide-react';
import { InsurancePolicy, Currency, Language } from '../../types';
import { translations } from '../../translations';
import { formatCurrency } from '../../data/initialData';

interface InsuranceModalProps {
  isOpen: boolean;
  onClose: () => void;
  policies: InsurancePolicy[];
  onAddPolicy?: (policy: InsurancePolicy) => void;
  currency: Currency;
  language: Language;
}

export const InsuranceModal: React.FC<InsuranceModalProps> = ({
  isOpen,
  onClose,
  policies,
  currency,
  language,
}) => {
  if (!isOpen) return null;
  const t = translations[language];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#0f1c2e] border border-amber-500/30 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl gold-glow">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#0b1422]">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
              <Umbrella className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-100 font-display">
                {language === 'vi' ? 'Quản lý Hợp đồng Bảo hiểm' : 'Insurance Policies & Coverage'}
              </h3>
              <p className="text-xs text-slate-400">
                {language === 'vi'
                  ? 'Bảo vệ tài chính và sức khỏe toàn diện trước mọi rủi ro biến cố'
                  : 'Comprehensive risk management shielding personal & family assets'}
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
          {/* Active Policies List */}
          <div className="space-y-3">
            {policies.map((p) => (
              <div
                key={p.id}
                className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-amber-500/30 transition-all flex flex-col md:flex-row md:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-semibold text-slate-100">
                      {language === 'vi' ? p.nameVi : p.nameEn}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> {t.activeStatus}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    {language === 'vi' ? 'Nhà cung cấp' : 'Provider'}: <span className="text-slate-300 font-medium">{p.provider}</span> • {language === 'vi' ? 'Danh mục' : 'Category'}: {language === 'vi' ? p.categoryVi : p.categoryEn}
                  </p>
                </div>

                <div className="flex items-center space-x-6 text-right">
                  <div>
                    <p className="text-[11px] text-slate-400 uppercase tracking-wider">{language === 'vi' ? 'Hạn mức bảo vệ' : 'Coverage'}</p>
                    <p className="text-sm font-bold text-amber-400 font-mono">
                      {formatCurrency(p.coverageUSD, currency)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400 uppercase tracking-wider">{language === 'vi' ? 'Phí thường niên' : 'Annual Premium'}</p>
                    <p className="text-xs font-semibold text-slate-300 font-mono">
                      {formatCurrency(p.annualPremiumUSD, currency)}/yr
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Policy Checklist Advice */}
          <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 text-xs text-slate-300 space-y-2">
            <div className="flex items-center space-x-2 text-amber-400 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>{language === 'vi' ? 'Tiêu chuẩn bảo hiểm đạt chuẩn Cây Tài Chính' : 'Financial Tree Insurance Benchmark'}</span>
            </div>
            <ul className="list-disc list-inside space-y-1 text-slate-400 pl-1 text-[11px]">
              <li>{language === 'vi' ? 'Bảo hiểm nhân thọ = 5 - 10 lần thu nhập hàng năm của trụ cột gia đình.' : 'Life Insurance = 5 - 10x annual income of the primary breadwinner.'}</li>
              <li>{language === 'vi' ? 'Bảo hiểm sức khỏe có quyền lợi điều trị nội trú, ngoại trú và bệnh hiểm nghèo.' : 'Health insurance includes inpatient, outpatient and critical illness coverage.'}</li>
              <li>{language === 'vi' ? 'Bảo hiểm tài sản nhà và xe đầy đủ để tránh rủi ro phá hủy tài sản lớn.' : 'Home & auto policies up to date to prevent catastrophic asset loss.'}</li>
            </ul>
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
