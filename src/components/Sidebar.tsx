import React, { useState } from 'react';
import {
  LayoutDashboard,
  DollarSign,
  TrendingUp,
  FolderLock,
  BarChart3,
  Settings,
  ChevronDown,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  TreeDeciduous,
  Shield,
  Flame,
  LineChart,
  BookOpen,
  HelpCircle,
} from 'lucide-react';
import { ScreenType, Language, LegacySubTab } from '../types';
import { translations } from '../translations';

interface SidebarProps {
  currentScreen: ScreenType;
  onNavigate: (screen: ScreenType, subTab?: any) => void;
  language: Language;
  collapsed: boolean;
  onToggleCollapse: () => void;
  onOpenUserGuide?: (tab?: 'steps' | 'qa' | 'map') => void;
  onOpenFinancialInputModal?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentScreen,
  onNavigate,
  language,
  collapsed,
  onToggleCollapse,
  onOpenUserGuide,
  onOpenFinancialInputModal,
}) => {
  const t = translations[language];

  const [expandedMenus, setExpandedMenus] = useState<{ [key: string]: boolean }>({
    cashFlow: false,
    investments: false,
    legacy: false,
  });

  const toggleSubmenu = (menuKey: string) => {
    setExpandedMenus((prev) => ({ ...prev, [menuKey]: !prev[menuKey] }));
  };

  return (
    <aside
      className={`relative h-screen bg-[#070e1a] border-r border-slate-800/80 flex flex-col justify-between transition-all duration-300 z-30 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Top Brand Logo & Collapse Toggle */}
      <div>
        <div className="flex items-center justify-between px-4 py-4 border-b border-slate-800/60">
          <div className="flex items-center space-x-3 overflow-hidden cursor-pointer" onClick={() => onNavigate('overview')}>
            <div className="p-2 rounded-xl bg-gradient-to-tr from-amber-500/20 to-yellow-500/10 border border-amber-400/30 text-amber-400 shrink-0 shadow-sm">
              <TreeDeciduous className="w-6 h-6" />
            </div>
            {!collapsed && (
              <div className="overflow-hidden">
                <h2 className="text-sm font-bold tracking-wider text-slate-100 font-brand truncate">
                  CÂY TÀI CHÍNH
                </h2>
                <p className="text-[10px] text-amber-400/80 uppercase font-mono tracking-widest">
                  Financial Tree
                </p>
              </div>
            )}
          </div>

          <button
            onClick={onToggleCollapse}
            className="p-1.5 rounded-lg text-slate-400 hover:text-amber-300 hover:bg-slate-800/60 transition-colors"
            title={collapsed ? 'Mở rộng' : 'Thu gọn'}
          >
            {collapsed ? <ChevronsRight className="w-4 h-4" /> : <ChevronsLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Items (Matching Image 1) */}
        <nav className="p-3 space-y-1.5">
          {/* 1. Tổng quan (Overview) */}
          <button
            onClick={() => onNavigate('overview')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              currentScreen === 'overview'
                ? 'bg-amber-500/15 border border-amber-500/50 text-amber-300 shadow-md gold-glow-subtle'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/50 border border-transparent'
            }`}
          >
            <div className="flex items-center space-x-3">
              <LayoutDashboard className={`w-4 h-4 ${currentScreen === 'overview' ? 'text-amber-400' : 'text-slate-400'}`} />
              {!collapsed && <span>{t.overviewTab}</span>}
            </div>
          </button>

          {/* 2. Dòng tiền (Cash Flow -> jumps to Safety) */}
          <div className="space-y-1">
            <button
              onClick={() => {
                onNavigate('safety');
                if (!collapsed) toggleSubmenu('cashFlow');
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                currentScreen === 'safety'
                  ? 'bg-amber-500/15 border border-amber-500/50 text-amber-300 shadow-md'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/50 border border-transparent'
              }`}
            >
              <div className="flex items-center space-x-3">
                <DollarSign className={`w-4 h-4 ${currentScreen === 'safety' ? 'text-amber-400' : 'text-slate-400'}`} />
                {!collapsed && <span>{t.cashFlowTab}</span>}
              </div>
              {!collapsed && (
                <ChevronDown
                  className={`w-3.5 h-3.5 text-slate-400 transition-transform ${
                    expandedMenus.cashFlow ? 'rotate-180' : ''
                  }`}
                />
              )}
            </button>
            {!collapsed && expandedMenus.cashFlow && (
              <div className="pl-9 pr-2 py-1 space-y-1 text-[11px] text-slate-400">
                <button onClick={() => onNavigate('safety', 'emergency')} className="block w-full text-left py-1 hover:text-amber-300">
                  • {language === 'vi' ? 'Quỹ khẩn cấp & Nền móng' : 'Emergency Fund & Foundation'}
                </button>
                <button onClick={() => onNavigate('safety', 'insurance')} className="block w-full text-left py-1 hover:text-amber-300">
                  • {language === 'vi' ? 'Bảo hiểm & An toàn' : 'Insurance & Safety'}
                </button>
                <button onClick={() => onNavigate('safety', 'debt')} className="block w-full text-left py-1 hover:text-amber-300">
                  • {language === 'vi' ? 'Dòng tiền & Quản trị nợ' : 'Cash Flow & Debt'}
                </button>
              </div>
            )}
          </div>

          {/* Khai Báo & Cấu Hình Dữ Liệu */}
          <button
            onClick={onOpenFinancialInputModal}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 transition-all gold-glow-subtle"
            title="Khai báo & Cấu hình Dữ liệu Tài chính"
          >
            <div className="flex items-center space-x-3">
              <DollarSign className="w-4 h-4 text-amber-400" />
              {!collapsed && <span>{language === 'vi' ? 'Khai báo Tài chính' : 'Financial Declaration'}</span>}
            </div>
          </button>

          {/* 3. Đầu tư (Investments -> jumps to Freedom) */}
          <div className="space-y-1">
            <button
              onClick={() => {
                onNavigate('freedom');
                if (!collapsed) toggleSubmenu('investments');
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                currentScreen === 'freedom'
                  ? 'bg-amber-500/15 border border-amber-500/50 text-amber-300 shadow-md'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/50 border border-transparent'
              }`}
            >
              <div className="flex items-center space-x-3">
                <TrendingUp className={`w-4 h-4 ${currentScreen === 'freedom' ? 'text-amber-400' : 'text-slate-400'}`} />
                {!collapsed && <span>{t.investmentsTab}</span>}
              </div>
              {!collapsed && (
                <ChevronDown
                  className={`w-3.5 h-3.5 text-slate-400 transition-transform ${
                    expandedMenus.investments ? 'rotate-180' : ''
                  }`}
                />
              )}
            </button>
            {!collapsed && expandedMenus.investments && (
              <div className="pl-9 pr-2 py-1 space-y-1 text-[11px] text-slate-400">
                <button onClick={() => onNavigate('freedom', 'fire')} className="block w-full text-left py-1 hover:text-amber-300">
                  • {language === 'vi' ? 'Máy tính FIRE & Tăng trưởng' : 'FIRE Calculator & Growth'}
                </button>
                <button onClick={() => onNavigate('freedom', 'passive')} className="block w-full text-left py-1 hover:text-amber-300">
                  • {language === 'vi' ? 'Thu nhập thụ động & Tỷ lệ SWR' : 'Passive Income & SWR'}
                </button>
              </div>
            )}
          </div>

          {/* 4. Lập kế hoạch Di sản (Legacy Planning -> jumps to Legacy) */}
          <div className="space-y-1">
            <button
              onClick={() => {
                onNavigate('legacy');
                if (!collapsed) toggleSubmenu('legacy');
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                currentScreen === 'legacy'
                  ? 'bg-amber-500/15 border border-amber-500/50 text-amber-300 shadow-md'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/50 border border-transparent'
              }`}
            >
              <div className="flex items-center space-x-3">
                <FolderLock className={`w-4 h-4 ${currentScreen === 'legacy' ? 'text-amber-400' : 'text-slate-400'}`} />
                {!collapsed && <span>{t.legacyPlanningTab}</span>}
              </div>
              {!collapsed && (
                <ChevronDown
                  className={`w-3.5 h-3.5 text-slate-400 transition-transform ${
                    expandedMenus.legacy ? 'rotate-180' : ''
                  }`}
                />
              )}
            </button>
            {!collapsed && expandedMenus.legacy && (
              <div className="pl-9 pr-2 py-1 space-y-1 text-[11px] text-slate-400">
                <button onClick={() => onNavigate('legacy', 'growth')} className="block w-full text-left py-1 hover:text-amber-300">
                  • {language === 'vi' ? 'Lịch sử tài sản 2000-2050' : 'Net Worth 2000-2050'}
                </button>
                <button onClick={() => onNavigate('legacy', 'inflation')} className="block w-full text-left py-1 hover:text-amber-300">
                  • {language === 'vi' ? 'Lá chắn lạm phát' : 'Inflation Shield'}
                </button>
                <button onClick={() => onNavigate('legacy', 'annuity')} className="block w-full text-left py-1 hover:text-amber-300">
                  • {language === 'vi' ? 'Kế hoạch hưu trí (Niên kim)' : 'Annuity & Retirement'}
                </button>
                <button onClick={() => onNavigate('legacy', 'education')} className="block w-full text-left py-1 hover:text-amber-300">
                  • {language === 'vi' ? 'Di sản & Giáo dục' : 'Legacy & Education'}
                </button>
              </div>
            )}
          </div>

          {/* 5. Hướng dẫn sử dụng (User Guide) */}
          <button
            onClick={() => onOpenUserGuide?.('steps')}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-amber-300/90 hover:text-amber-200 hover:bg-amber-500/10 border border-amber-500/20 transition-all"
            title="Hướng dẫn sử dụng từng bước"
          >
            <div className="flex items-center space-x-3">
              <BookOpen className="w-4 h-4 text-amber-400" />
              {!collapsed && <span>{language === 'vi' ? 'Hướng dẫn sử dụng' : 'User Guide'}</span>}
            </div>
          </button>

          {/* 6. Hỏi & Đáp (FAQ) */}
          <button
            onClick={() => onOpenUserGuide?.('qa')}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-amber-300/90 hover:text-amber-200 hover:bg-amber-500/10 border border-amber-500/20 transition-all"
            title="Giải đáp thắc mắc thường gặp (FAQ)"
          >
            <div className="flex items-center space-x-3">
              <HelpCircle className="w-4 h-4 text-amber-400" />
              {!collapsed && <span>{language === 'vi' ? 'Hỏi & Đáp (FAQ)' : 'FAQ & Help'}</span>}
            </div>
          </button>

          {/* 7. Báo cáo (Reports) */}
          <button
            onClick={() => onNavigate('overview')}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/50 border border-transparent transition-all"
          >
            <div className="flex items-center space-x-3">
              <BarChart3 className="w-4 h-4 text-slate-400" />
              {!collapsed && <span>{t.reportsTab}</span>}
            </div>
          </button>

          {/* 8. Cài đặt (Settings) */}
          <button
            onClick={() => onNavigate('overview')}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/50 border border-transparent transition-all"
          >
            <div className="flex items-center space-x-3">
              <Settings className="w-4 h-4 text-slate-400" />
              {!collapsed && <span>{t.settingsTab}</span>}
            </div>
          </button>
        </nav>
      </div>

      {/* Bottom Summary Pill */}
      {!collapsed && (
        <div className="p-3 m-3 rounded-xl bg-slate-900/80 border border-amber-500/20 text-center space-y-1">
          <p className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">
            {language === 'vi' ? 'Trạng thái Cây' : 'Tree Health'}
          </p>
          <p className="text-xs font-bold text-emerald-400 flex items-center justify-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            {language === 'vi' ? 'Sinh Trưởng Mạnh Mẽ' : 'Flourishing Growth'}
          </p>
        </div>
      )}
    </aside>
  );
};
