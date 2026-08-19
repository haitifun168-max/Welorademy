import React, { useState } from 'react';
import { X, Award, CheckCircle, Zap, ShieldCheck } from 'lucide-react';
import { Language } from '../../types';
import { TreeEventBus } from '../../engine/TreeEventBus';
import { UserNodeStore } from '../../store/userNodeStore';

interface TestOutModalProps {
  isOpen: boolean;
  onClose: () => void;
  axisName: string;
  language: Language;
  onSuccess?: () => void;
}

export const TestOutModal: React.FC<TestOutModalProps> = ({
  isOpen,
  onClose,
  axisName,
  language,
  onSuccess,
}) => {
  const isVi = language === 'vi';
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [passed, setPassed] = useState<boolean | null>(null);

  if (!isOpen) return null;

  const questions = [
    {
      id: 1,
      qVi: 'Mục tiêu chính của Nguyên Lý Cách Ly Dữ Liệu (Data Isolation) là gì?',
      qEn: 'What is the primary purpose of the Data Isolation Principle?',
      optionsVi: [
        'Bảo mật tuyệt đối, không đọc trực tiếp thông tin tài chính thực từ Ledger',
        'Tăng tốc độ kết nối database thực',
        'Cho phép người dùng tự điều chỉnh số dư tài khoản',
      ],
      optionsEn: [
        'Absolute security, no direct real financial ledger reads',
        'Increase real database sync speed',
        'Allow users to edit bank balances directly',
      ],
      correct: 0,
    },
    {
      id: 2,
      qVi: 'Theo quy tắc Phòng Thủ Trước Tăng Trưởng, điều kiện cần là gì?',
      qEn: 'According to Defense-First, what is the prerequisite?',
      optionsVi: [
        'Hoàn thành móng An Toàn (Safety & Roots Level >= 5) trước khi mở rộng Tăng Trưởng',
        'Đầu tư vào sản phẩm mạo hiểm trước',
        'Bỏ qua bài học An Toàn',
      ],
      optionsEn: [
        'Complete Safety & Roots móng (Level >= 5) before Growth expansion',
        'Invest in high-risk assets first',
        'Skip Safety modules',
      ],
      correct: 0,
    },
  ];

  const handleAnswerSelect = (questionId: number, optionIndex: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmit = () => {
    let score = 0;
    questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correct) {
        score += 50;
      }
    });

    const isPass = score >= 100;
    setPassed(isPass);
    setSubmitted(true);

    if (isPass) {
      TreeEventBus.emit('testout_passed', { axis: axisName, score, duration: '45s' });
      UserNodeStore.completeTestOut(axisName, true);
      setTimeout(() => {
        if (onSuccess) onSuccess();
        onClose();
      }, 1500);
    } else {
      TreeEventBus.emit('testout_failed', { axis: axisName, score });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-2xl bg-[#0b1329] border border-amber-500/30 rounded-2xl shadow-2xl p-6 text-slate-100 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-amber-400 font-semibold">
                {isVi ? 'Thử Thách Vượt Vũ Môn (Test-Out)' : 'Fast-Track Challenge (Test-Out)'}
              </span>
              <h2 className="text-xl font-bold text-slate-100">{axisName}</h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="space-y-4">
          <p className="text-xs text-amber-300/90 bg-amber-950/40 p-3 rounded-xl border border-amber-800/40">
            ⚡ {isVi ? 'Đạt 100% điểm để mở khóa vượt cấp ngay lập tức (+500 XP & +2 Level)!' : 'Achieve 100% score to instantly fast-track levels (+500 XP & +2 Level)!'}
          </p>

          {questions.map((q) => (
            <div key={q.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <p className="text-xs font-semibold text-slate-200">
                {q.id}. {isVi ? q.qVi : q.qEn}
              </p>
              <div className="space-y-2">
                {(isVi ? q.optionsVi : q.optionsEn).map((opt, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleAnswerSelect(q.id, idx)}
                    className={`p-2.5 rounded-lg border text-xs cursor-pointer transition flex items-center gap-2 ${
                      selectedAnswers[q.id] === idx
                        ? 'border-amber-500 bg-amber-950/30 text-amber-200'
                        : 'border-slate-800 bg-slate-950/50 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <div
                      className={`w-3.5 h-3.5 rounded-full border ${
                        selectedAnswers[q.id] === idx ? 'border-amber-400 bg-amber-400' : 'border-slate-600'
                      }`}
                    />
                    <span>{opt}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {submitted && (
            <div
              className={`p-3 rounded-xl text-xs flex items-center gap-2 border ${
                passed
                  ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                  : 'bg-rose-950/60 border-rose-500/40 text-rose-300'
              }`}
            >
              {passed ? (
                <>
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>{isVi ? 'Xuất sắc! Bạn đã Vượt Vũ Môn thành công!' : 'Excellent! You passed the test-out challenge!'}</span>
                </>
              ) : (
                <>
                  <X className="w-4 h-4 text-rose-400" />
                  <span>{isVi ? 'Chưa đạt yêu cầu. Hãy ôn lại kiến thức và thử lại sau.' : 'Did not pass. Please review and try again later.'}</span>
                </>
              )}
            </div>
          )}

          <div className="flex justify-end pt-4 border-t border-slate-800">
            <button
              onClick={handleSubmit}
              disabled={Object.keys(selectedAnswers).length < questions.length}
              className={`px-6 py-2.5 rounded-xl text-xs font-semibold shadow-lg transition flex items-center gap-2 ${
                Object.keys(selectedAnswers).length >= questions.length
                  ? 'bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white shadow-amber-500/20'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              {isVi ? 'Nộp bài Vượt Vũ Môn' : 'Submit Test-Out'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
