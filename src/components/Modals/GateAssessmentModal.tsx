import React, { useState } from 'react';
import { X, CheckCircle, HelpCircle, ShieldAlert, Sparkles, ArrowRight } from 'lucide-react';
import { Language } from '../../types';
import { TreeEventBus } from '../../engine/TreeEventBus';
import { UserNodeStore } from '../../store/userNodeStore';

interface GateAssessmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  nodeId: string;
  nodeTitle: string;
  gateType: 'gate1' | 'gate2';
  language: Language;
  onSuccess?: () => void;
}

export const GateAssessmentModal: React.FC<GateAssessmentModalProps> = ({
  isOpen,
  onClose,
  nodeId,
  nodeTitle,
  gateType,
  language,
  onSuccess,
}) => {
  const isVi = language === 'vi';
  const [caseStudyRead, setCaseStudyRead] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSkipGate1 = () => {
    TreeEventBus.emit('gate1_skipped', { gate_id: `gate1_${nodeId}`, action: 'skip' });
    UserNodeStore.completeGate1(nodeId, 'skip');
    if (onSuccess) onSuccess();
    onClose();
  };

  const handleAcceptGate1 = () => {
    TreeEventBus.emit('gate1_accepted', { gate_id: `gate1_${nodeId}`, action: 'accept' });
    UserNodeStore.completeGate1(nodeId, 'accept');
    if (onSuccess) onSuccess();
    onClose();
  };

  const handlePassGate2 = () => {
    if (selectedOption === 1) { // Option 1 is correct
      TreeEventBus.emit('gate2_passed', { gate_id: `gate2_${nodeId}`, status: 'passed' });
      UserNodeStore.completeGate2(nodeId);
      setSubmitted(true);
      setTimeout(() => {
        if (onSuccess) onSuccess();
        onClose();
      }, 1200);
    } else {
      alert(isVi ? 'Câu trả lời chưa đúng, vui lòng đọc kỹ lại bài học!' : 'Incorrect answer, please re-read the case study!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-2xl bg-[#0f172a] border border-cyan-500/30 rounded-2xl shadow-2xl p-6 text-slate-100 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-cyan-400 font-semibold">
                {gateType === 'gate1' ? (isVi ? 'Soft Gate 1 - Đánh Giá Nhanh' : 'Soft Gate 1 - Quick Assessment') : (isVi ? 'Hard Gate 2 - Kiểm Tra Chuyên Sâu' : 'Hard Gate 2 - Deep Case Study')}
              </span>
              <h2 className="text-xl font-bold text-slate-100">{nodeTitle}</h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {gateType === 'gate1' ? (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-cyan-950/30 border border-cyan-800/40 text-slate-300 text-sm leading-relaxed">
              <p className="font-medium text-cyan-300 mb-2">
                {isVi ? '📌 Quy định Soft Gate:' : '📌 Soft Gate Rule:'}
              </p>
              {isVi
                ? 'Bạn có thể chọn Bỏ Qua (Skip) để học phần tiếp theo, hoặc chọn Thực Hiện Đánh Giá để nhận thêm +100 XP tích lũy.'
                : 'You may Skip to proceed to the next module, or Complete Assessment to earn +100 bonus XP.'}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <button
                onClick={handleSkipGate1}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium transition"
              >
                {isVi ? 'Bỏ qua Gate 1 (Skip)' : 'Skip Gate 1'}
              </button>
              <button
                onClick={handleAcceptGate1}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-sm font-semibold shadow-lg shadow-cyan-500/25 transition flex items-center gap-2"
              >
                {isVi ? 'Hoàn thành nhận +100 XP' : 'Complete (+100 XP)'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Case Study Section */}
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
              <h3 className="text-sm font-semibold text-amber-400 flex items-center gap-2">
                <HelpCircle className="w-4 h-4" />
                {isVi ? 'Tình Huống Thực Tế (Case Study):' : 'Case Study Context:'}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {isVi
                  ? 'Khi xây dựng móng An Toàn Tài Chính, việc ưu tiên duy trì Quỹ Khẩn Cấp 3-6 tháng chi tiêu là bước phòng thủ đầu tiên trước khi tham gia các kênh đầu tư rủi ro.'
                  : 'When building Financial Safety, maintaining an Emergency Fund of 3-6 months is the first line of defense before entering risky investment channels.'}
              </p>
            </div>

            {/* Questions */}
            <div className="space-y-2">
              <label className="text-xs text-slate-400 font-medium">
                {isVi ? 'Hành động đúng nhất theo nguyên lý là gì?' : 'What is the correct action according to first principles?'}
              </label>

              <div
                onClick={() => setSelectedOption(1)}
                className={`p-3 rounded-xl border cursor-pointer transition flex items-center gap-3 text-xs ${
                  selectedOption === 1
                    ? 'border-cyan-500 bg-cyan-950/40 text-cyan-200'
                    : 'border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${selectedOption === 1 ? 'border-cyan-400 bg-cyan-400' : 'border-slate-600'}`}>
                  {selectedOption === 1 && <CheckCircle className="w-3 h-3 text-slate-950" />}
                </div>
                <span>{isVi ? 'Trích lập đủ Quỹ khẩn cấp vào tài khoản thanh khoản cao trước khi giao dịch chứng khoán' : 'Build full Emergency Fund in liquid accounts before stock trading'}</span>
              </div>

              <div
                onClick={() => setSelectedOption(2)}
                className={`p-3 rounded-xl border cursor-pointer transition flex items-center gap-3 text-xs ${
                  selectedOption === 2
                    ? 'border-cyan-500 bg-cyan-950/40 text-cyan-200'
                    : 'border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${selectedOption === 2 ? 'border-cyan-400 bg-cyan-400' : 'border-slate-600'}`}>
                  {selectedOption === 2 && <CheckCircle className="w-3 h-3 text-slate-950" />}
                </div>
                <span>{isVi ? 'Dùng toàn bộ tiền tiết kiệm khẩn cấp để mua bất động sản đón sóng' : 'Use all emergency savings for high-leverage real estate speculation'}</span>
              </div>
            </div>

            {submitted && (
              <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>{isVi ? 'Chúc mừng! Bạn đã vượt qua Hard Gate 2 (+250 XP & Nâng Level)' : 'Congratulations! You passed Hard Gate 2 (+250 XP & Level Up)'}</span>
              </div>
            )}

            <div className="flex justify-end pt-4 border-t border-slate-800">
              <button
                onClick={handlePassGate2}
                disabled={selectedOption === null}
                className={`px-6 py-2.5 rounded-xl text-xs font-semibold shadow-lg transition flex items-center gap-2 ${
                  selectedOption !== null
                    ? 'bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white shadow-emerald-500/20'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }`}
              >
                {isVi ? 'Nộp bài & Vượt Gate 2' : 'Submit & Pass Gate 2'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
