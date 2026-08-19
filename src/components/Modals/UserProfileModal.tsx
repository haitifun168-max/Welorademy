import React, { useState, useEffect } from 'react';
import { X, User, Mail, Award, Target, LogOut, Check, Shield } from 'lucide-react';
import { AuthStore, UserProfile } from '../../store/authStore';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user?: UserProfile;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({ isOpen, onClose, user: propUser }) => {
  const currentUser = propUser || AuthStore.getUser() || {
    id: 'demo-user-1',
    fullName: 'Đỗ Hoàng Anh',
    email: 'hoanganh@welora.app',
    joinedDate: '2025-01-15',
    financialGoal: 'Đạt An Toàn Tài Chính & Tự Do Tài Chính trước tuổi 40',
    riskTolerance: 'Medium' as const,
  };

  const [fullName, setFullName] = useState(currentUser.fullName);
  const [financialGoal, setFinancialGoal] = useState(currentUser.financialGoal);
  const [riskTolerance, setRiskTolerance] = useState<UserProfile['riskTolerance']>(currentUser.riskTolerance);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const active = propUser || AuthStore.getUser() || currentUser;
      setFullName(active.fullName);
      setFinancialGoal(active.financialGoal);
      setRiskTolerance(active.riskTolerance);
    }
  }, [isOpen, propUser]);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    AuthStore.updateProfile({
      fullName,
      financialGoal,
      riskTolerance,
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleLogout = () => {
    AuthStore.logout();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg bg-slate-900/95 rounded-2xl border border-amber-500/30 shadow-2xl text-slate-100 overflow-hidden">
        
        {/* Header decoration */}
        <div className="h-2 bg-gradient-to-r from-amber-500 via-amber-300 to-amber-600" />

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg transition-colors hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6">
          {/* User Header */}
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-800">
            <div className="relative">
              {currentUser.avatarUrl ? (
                <img
                  src={currentUser.avatarUrl}
                  alt={currentUser.fullName}
                  className="w-16 h-16 rounded-2xl object-cover ring-2 ring-amber-500/50"
                />
              ) : (
                <div className="w-16 h-16 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex items-center justify-center text-amber-400 text-xl font-bold">
                  {currentUser.fullName ? currentUser.fullName.charAt(0).toUpperCase() : 'U'}
                </div>
              )}
              <div className="absolute -bottom-1 -right-1 bg-amber-500 text-slate-950 p-1 rounded-md text-[10px] font-bold">
                PRO
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                {currentUser.fullName}
                <Shield className="w-4 h-4 text-amber-400 fill-amber-400/20" />
              </h2>
              <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
                <Mail className="w-3.5 h-3.5" /> {currentUser.email}
              </p>
              <p className="text-[11px] text-amber-400/80 mt-1">Thành viên từ: {currentUser.joinedDate}</p>
            </div>
          </div>

          {/* Form Edit */}
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-amber-400" /> Họ và tên hiển thị
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500/80 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-amber-400" /> Mục tiêu tài chính lớn nhất
              </label>
              <input
                type="text"
                value={financialGoal}
                onChange={(e) => setFinancialGoal(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500/80 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-amber-400" /> Mức độ chấp nhận rủi ro
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['Low', 'Medium', 'High'] as const).map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setRiskTolerance(level)}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all ${
                      riskTolerance === level
                        ? 'bg-amber-500/20 border-amber-500 text-amber-300 shadow-md shadow-amber-500/10'
                        : 'bg-slate-950/50 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {level === 'Low' ? 'An toàn' : level === 'Medium' ? 'Cân bằng' : 'Tăng trưởng'}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleLogout}
                className="py-2.5 px-4 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 rounded-xl text-xs font-semibold transition-all flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" /> Đăng xuất
              </button>

              <button
                type="submit"
                className="py-2.5 px-6 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-sm shadow-lg shadow-amber-500/20 transition-all flex items-center gap-2"
              >
                {isSaved ? (
                  <>
                    <Check className="w-4 h-4" /> Đã lưu
                  </>
                ) : (
                  'Lưu Thay Đổi'
                )}
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
};
