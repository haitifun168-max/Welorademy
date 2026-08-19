import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Bell,
  Check,
  ChevronDown,
  Globe,
  DollarSign,
  User,
  Shield,
  Flame,
  LineChart,
  LayoutDashboard,
  HelpCircle,
  BookOpen,
} from 'lucide-react';
import { ScreenType, Language, Currency, LegacySubTab } from '../types';
import { translations } from '../translations';
import { AuthStore, UserProfile } from '../store/authStore';

interface NavbarProps {
  currentScreen: ScreenType;
  onNavigate: (screen: ScreenType, subTab?: LegacySubTab) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  currency: Currency;
  onCurrencyChange: (curr: Currency) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenUserGuide?: (tab?: 'steps' | 'qa' | 'map') => void;
  onOpenAuthModal?: () => void;
  onOpenUserProfileModal?: () => void;
  onOpenFinancialInputModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentScreen,
  onNavigate,
  language,
  onLanguageChange,
  currency,
  onCurrencyChange,
  searchQuery,
  onSearchChange,
  onOpenUserGuide,
  onOpenAuthModal,
  onOpenUserProfileModal,
  onOpenFinancialInputModal,
}) => {
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(AuthStore.getUser());
  const langDropdownRef = useRef<HTMLDivElement>(null);
  const t = translations[language];

  useEffect(() => {
    const unsubscribe = AuthStore.subscribe(() => {
      setUser(AuthStore.getUser());
    });
    return unsubscribe;
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(event.target as Node)
      ) {
        setLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getScreenTitle = () => {
    switch (currentScreen) {
      case 'overview':
        return t.screenOverview;
      case 'safety':
        return t.screenSafety;
      case 'freedom':
        return t.screenFreedom;
      case 'legacy':
        return t.screenLegacy;
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#091322]/95 backdrop-blur-md border-b border-slate-800/80 px-4 lg:px-8 py-3 transition-all">
      <div className="flex items-center justify-between gap-4">
        {/* Left: Screen Title & Quick Nav Pills */}
        <div className="flex items-center space-x-4">
          <h1 className="text-lg md:text-xl font-bold text-slate-100 font-display tracking-tight flex items-center gap-2">
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
              {getScreenTitle()}
            </span>
          </h1>

          {/* Quick Screen Nav Switcher */}
          <div className="hidden xl:flex items-center bg-slate-900/90 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => onNavigate('overview')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all flex items-center space-x-1.5 ${
                currentScreen === 'overview'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>{language === 'vi' ? '1. Cây Tổng quan' : '1. Overview Tree'}</span>
            </button>
            <button
              onClick={() => onNavigate('safety')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all flex items-center space-x-1.5 ${
                currentScreen === 'safety'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>{language === 'vi' ? '2. An Toàn Nền Móng' : '2. Safety Roots'}</span>
            </button>
            <button
              onClick={() => onNavigate('freedom')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all flex items-center space-x-1.5 ${
                currentScreen === 'freedom'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              <span>{language === 'vi' ? '3. Tự Do & FIRE' : '3. FIRE Freedom'}</span>
            </button>
            <button
              onClick={() => onNavigate('legacy')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all flex items-center space-x-1.5 ${
                currentScreen === 'legacy'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <LineChart className="w-3.5 h-3.5" />
              <span>{language === 'vi' ? '4. Di Sản Bền Vững' : '4. Legacy Canopy'}</span>
            </button>
          </div>
        </div>

        {/* Center/Right: Search, Currency, Language, Notifications & User */}
        <div className="flex items-center space-x-3">
          {/* Search Box */}
          <div className="relative hidden md:block w-44 lg:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-[#111e30] border border-slate-700/80 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-400 focus:outline-none focus:border-amber-400/80 focus:ring-1 focus:ring-amber-400/30 transition-all"
            />
          </div>

          {/* Currency Toggle (USD / VND) */}
          <div className="flex items-center bg-slate-900 border border-slate-700/80 rounded-xl p-0.5">
            <button
              onClick={() => onCurrencyChange('USD')}
              className={`px-2.5 py-1 text-xs font-mono font-bold rounded-lg transition-all ${
                currency === 'USD'
                  ? 'bg-amber-500/25 text-amber-300 border border-amber-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              USD $
            </button>
            <button
              onClick={() => onCurrencyChange('VND')}
              className={`px-2.5 py-1 text-xs font-mono font-bold rounded-lg transition-all ${
                currency === 'VND'
                  ? 'bg-amber-500/25 text-amber-300 border border-amber-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              VND ₫
            </button>
          </div>

          {/* Khai Báo Dữ Liệu Button */}
          <button
            onClick={onOpenFinancialInputModal}
            className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold shadow-md gold-glow transition-all hover:scale-105"
            title="Khai báo & Cấu hình Dữ liệu Tài chính"
          >
            <DollarSign className="w-3.5 h-3.5 text-slate-950 stroke-[3]" />
            <span>{language === 'vi' ? 'Khai báo Dữ liệu' : 'Declare Data'}</span>
          </button>

          {/* Language Selector Dropdown */}
          <div className="relative" ref={langDropdownRef}>
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-[#111e30] hover:bg-[#162740] border border-slate-700/80 text-xs font-medium text-slate-200 transition-colors"
            >
              <span>{language === 'vi' ? '🇻🇳 Tiếng Việt' : '🇬🇧 English'}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {langDropdownOpen && (
              <div className="absolute right-0 mt-2 w-36 rounded-xl bg-[#142338] border border-amber-500/30 shadow-2xl overflow-hidden py-1 z-50 animate-fade-in gold-glow-subtle">
                <button
                  onClick={() => {
                    onLanguageChange('vi');
                    setLangDropdownOpen(false);
                  }}
                  className={`w-full px-3 py-2 text-xs flex items-center justify-between text-left transition-colors ${
                    language === 'vi'
                      ? 'bg-amber-500/20 text-amber-300 font-semibold'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <span>🇻🇳</span> Tiếng Việt
                  </span>
                  {language === 'vi' && <Check className="w-3.5 h-3.5 text-amber-400" />}
                </button>
                <button
                  onClick={() => {
                    onLanguageChange('en');
                    setLangDropdownOpen(false);
                  }}
                  className={`w-full px-3 py-2 text-xs flex items-center justify-between text-left transition-colors ${
                    language === 'en'
                      ? 'bg-amber-500/20 text-amber-300 font-semibold'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <span>🇬🇧</span> English
                  </span>
                  {language === 'en' && <Check className="w-3.5 h-3.5 text-amber-400" />}
                </button>
              </div>
            )}
          </div>

          {/* User Guide & FAQ Button */}
          <button
            onClick={() => onOpenUserGuide?.('steps')}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500/20 to-yellow-500/10 hover:from-amber-500/30 hover:to-yellow-500/20 border border-amber-400/40 text-amber-300 text-xs font-semibold shadow-sm transition-all hover:scale-105"
            title="Mở Hướng dẫn sử dụng & Hỏi đáp (FAQ)"
          >
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">
              {language === 'vi' ? 'Hướng dẫn & FAQ' : 'Guide & FAQ'}
            </span>
          </button>

          {/* Notifications Bell */}
          <div className="relative">
            <button
              onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
              className="relative p-2 rounded-xl bg-[#111e30] hover:bg-[#162740] border border-slate-700/80 text-slate-300 hover:text-amber-300 transition-colors"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-amber-400 rounded-full animate-ping" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-amber-500 rounded-full" />
            </button>

            {notifDropdownOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-xl bg-[#142338] border border-amber-500/30 shadow-2xl p-3 z-50 animate-fade-in text-xs space-y-2">
                <div className="flex justify-between items-center pb-2 border-b border-slate-800 font-semibold text-slate-200">
                  <span>{t.notifications}</span>
                  <span className="text-[10px] text-amber-400">2 mới</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-800 space-y-1">
                  <p className="text-slate-200 font-medium">💰 Cổ tức Quý 2 vừa được ghi nhận</p>
                  <p className="text-[10px] text-slate-400">+1,200 USD vào danh mục đầu tư</p>
                </div>
                <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-800 space-y-1">
                  <p className="text-slate-200 font-medium">🛡️ Quỹ dự phòng đạt mốc 75%</p>
                  <p className="text-[10px] text-slate-400">3 tháng chi phí sinh hoạt an toàn</p>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Avatar / Login Button */}
          <div className="relative">
            {user ? (
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center space-x-2 p-1 rounded-full border border-amber-400/50 hover:border-amber-400 transition-all cursor-pointer"
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-300 flex items-center justify-center text-slate-950 font-bold text-xs shadow-inner">
                  {user.fullName.charAt(0).toUpperCase()}
                </div>
              </button>
            ) : (
              <button
                onClick={onOpenAuthModal}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-semibold transition-all"
              >
                <User className="w-3.5 h-3.5 text-amber-400" />
                <span>{language === 'vi' ? 'Đăng nhập' : 'Login'}</span>
              </button>
            )}

            {profileDropdownOpen && user && (
              <div className="absolute right-0 mt-2 w-56 rounded-xl bg-[#142338] border border-amber-500/30 shadow-2xl p-3 z-50 animate-fade-in text-xs space-y-2">
                <div className="flex items-center space-x-2.5 pb-2 border-b border-slate-800">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-300 flex items-center justify-center text-slate-950 font-bold text-xs">
                    {user.fullName.charAt(0).toUpperCase()}
                  </div>
                  <div className="overflow-hidden">
                    <p className="font-semibold text-slate-100 truncate">{user.fullName}</p>
                    <p className="text-[10px] text-slate-400 truncate">{user.email}</p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setProfileDropdownOpen(false);
                    onOpenUserProfileModal?.();
                  }}
                  className="w-full px-2 py-1.5 rounded-lg text-left text-amber-300 hover:bg-slate-800 flex items-center gap-2 text-xs transition-colors"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>{language === 'vi' ? 'Cấu hình Profile' : 'Profile Settings'}</span>
                </button>

                <button
                  onClick={() => {
                    setProfileDropdownOpen(false);
                    onOpenFinancialInputModal?.();
                  }}
                  className="w-full px-2 py-1.5 rounded-lg text-left text-amber-300 hover:bg-slate-800 flex items-center gap-2 text-xs transition-colors"
                >
                  <DollarSign className="w-3.5 h-3.5 text-amber-400" />
                  <span>{language === 'vi' ? 'Khai báo Tài chính' : 'Financial Inputs'}</span>
                </button>

                <div className="pt-1 border-t border-slate-800 text-[11px] text-amber-400/90 font-medium">
                  ⭐ Thành viên Cây Tài Chính Cao cấp
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
