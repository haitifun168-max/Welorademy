import React, { useState } from 'react';
import {
  Shield,
  Umbrella,
  CreditCard,
  Scale,
  Flame,
  DollarSign,
  TrendingUp,
  Gauge,
  LineChart,
  PieChart,
  FileText,
  GraduationCap,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  Lock,
  Zap,
} from 'lucide-react';
import { FinancialNode, ScreenType, Currency, Language, LegacySubTab } from '../types';
import { translations } from '../translations';
import { formatCurrency } from '../data/initialData';
import { UserNodeStore } from '../store/userNodeStore';

interface FinancialTreeSVGProps {
  nodes: FinancialNode[];
  onSelectNode: (node: FinancialNode) => void;
  onNavigateScreen: (screen: ScreenType, subTab?: LegacySubTab) => void;
  currency: Currency;
  language: Language;
}

export const FinancialTreeSVG: React.FC<FinancialTreeSVGProps> = ({
  nodes,
  onSelectNode,
  onNavigateScreen,
  currency,
  language,
}) => {
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const t = translations[language];

  // Helper: node badge component for consistency
  const NodeBadge = ({
    nodeId,
    fallbackIdx,
    icon,
    label,
    value,
    zone,
  }: {
    nodeId: string;
    fallbackIdx: number;
    icon: React.ReactNode;
    label: string;
    value?: string;
    zone: 'roots' | 'trunk' | 'canopy';
  }) => {
    const isHovered = hoveredNodeId === nodeId;
    const zoneColors = {
      roots: {
        border: isHovered ? 'border-amber-400' : 'border-amber-500/40',
        shadow: isHovered
          ? 'shadow-[0_8px_28px_rgba(245,158,11,0.4)]'
          : 'shadow-[0_4px_16px_rgba(245,158,11,0.15)]',
        bg: isHovered ? 'bg-amber-950/85' : 'bg-[#0c192c]/92',
        dot: 'bg-amber-400',
      },
      trunk: {
        border: isHovered ? 'border-amber-300' : 'border-amber-500/50',
        shadow: isHovered
          ? 'shadow-[0_8px_28px_rgba(251,191,36,0.45)]'
          : 'shadow-[0_4px_16px_rgba(251,191,36,0.2)]',
        bg: isHovered ? 'bg-amber-950/85' : 'bg-[#0c192c]/92',
        dot: 'bg-amber-300',
      },
      canopy: {
        border: isHovered ? 'border-amber-300' : 'border-amber-400/50',
        shadow: isHovered
          ? 'shadow-[0_8px_28px_rgba(251,191,36,0.5)]'
          : 'shadow-[0_4px_16px_rgba(251,191,36,0.25)]',
        bg: isHovered ? 'bg-amber-950/85' : 'bg-[#0c192c]/92',
        dot: 'bg-amber-200',
      },
    };
    const c = zoneColors[zone];

    return (
      <div
        className={`pointer-events-auto cursor-pointer group transition-all duration-300 hover:scale-[1.06] hover:z-30`}
        onClick={() =>
          onSelectNode(nodes.find((n) => n.id === nodeId) || nodes[fallbackIdx])
        }
        onMouseEnter={() => setHoveredNodeId(nodeId)}
        onMouseLeave={() => setHoveredNodeId(null)}
      >
        <div
          className={`flex items-center space-x-2.5 px-4 py-2.5 rounded-2xl border backdrop-blur-xl transition-all ${c.border} ${c.shadow} ${c.bg}`}
        >
          <div className="p-2 rounded-xl bg-gradient-to-br from-amber-500/30 to-amber-900/50 border border-amber-500/40">
            {icon}
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="text-sm font-bold text-slate-50 group-hover:text-amber-200">
                {label}
              </span>
              {nodeId === 'emergency-fund' && (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              )}
            </div>
            {value && (
              <div className="text-xs font-mono text-amber-300/90 font-semibold mt-0.5">
                {value}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="relative w-full h-[600px] md:h-[700px] lg:h-[780px] bg-gradient-to-b from-[#0a1628] via-[#0d1f3c] to-[#091424] rounded-3xl border border-amber-500/20 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.8)] select-none">
      {/* ===== SACRED TREE OF LIFE IMAGE — Central Artwork ===== */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <img
          src="/sacred_tree.jpg"
          alt="Sacred Tree of Life — Cây Tri Thức Tài Chính Welora"
          className="w-auto h-[88%] max-w-[70%] object-contain opacity-90 drop-shadow-[0_0_60px_rgba(251,191,36,0.25)]"
          draggable={false}
        />
      </div>

      {/* Subtle ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(251,191,36,0.06),transparent_55%)] pointer-events-none" />

      {/* ===== SVG CONNECTOR LINES — links nodes to tree zones ===== */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="connRoots" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="connRootsR" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="connTrunk" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="connTrunkR" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="connCanopy" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="connCanopyR" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        {/* ── ROOT ZONE connectors (nodes → root area of tree) ── */}
        {/* Node 1 (Quỹ khẩn cấp) left → tree root-left */}
        <line x1="200" y1="710" x2="420" y2="760" stroke="url(#connRoots)" strokeWidth="1.5" strokeDasharray="6 4" />
        <circle cx="420" cy="760" r="4" fill="#f59e0b" opacity="0.6" />

        {/* Node 2 (Bảo hiểm) left-lower → tree root-left */}
        <line x1="200" y1="810" x2="400" y2="800" stroke="url(#connRoots)" strokeWidth="1.5" strokeDasharray="6 4" />
        <circle cx="400" cy="800" r="4" fill="#f59e0b" opacity="0.6" />

        {/* Node 3 (Quản lý nợ) bottom-center-left → tree root-center */}
        <line x1="350" y1="900" x2="470" y2="810" stroke="url(#connRoots)" strokeWidth="1.5" strokeDasharray="6 4" />
        <circle cx="470" cy="810" r="4" fill="#f59e0b" opacity="0.6" />

        {/* Node 4 (Pháp lý) bottom-center-right → tree root-center-right */}
        <line x1="650" y1="900" x2="530" y2="810" stroke="url(#connRootsR)" strokeWidth="1.5" strokeDasharray="6 4" />
        <circle cx="530" cy="810" r="4" fill="#f59e0b" opacity="0.6" />

        {/* ── TRUNK ZONE connectors (nodes → trunk area) ── */}
        {/* Node 5 (FIRE) left → tree trunk-left */}
        <line x1="210" y1="480" x2="440" y2="530" stroke="url(#connTrunk)" strokeWidth="1.5" strokeDasharray="6 4" />
        <circle cx="440" cy="530" r="4" fill="#fbbf24" opacity="0.7" />

        {/* Node 6 (Passive Income) right → tree trunk-right */}
        <line x1="790" y1="480" x2="560" y2="530" stroke="url(#connTrunkR)" strokeWidth="1.5" strokeDasharray="6 4" />
        <circle cx="560" cy="530" r="4" fill="#fbbf24" opacity="0.7" />

        {/* Node 7 (Portfolio) left-lower → tree trunk-lower */}
        <line x1="210" y1="580" x2="450" y2="610" stroke="url(#connTrunk)" strokeWidth="1.5" strokeDasharray="6 4" />
        <circle cx="450" cy="610" r="4" fill="#fbbf24" opacity="0.7" />

        {/* Node 8 (SWR) right-lower → tree trunk-lower-right */}
        <line x1="790" y1="580" x2="550" y2="610" stroke="url(#connTrunkR)" strokeWidth="1.5" strokeDasharray="6 4" />
        <circle cx="550" cy="610" r="4" fill="#fbbf24" opacity="0.7" />

        {/* ── CANOPY ZONE connectors (nodes → canopy area) ── */}
        {/* Node 9 (Net Worth) top-center → tree crown */}
        <line x1="500" y1="130" x2="500" y2="220" stroke="#fef08a" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.5" />
        <circle cx="500" cy="220" r="4" fill="#fef08a" opacity="0.7" />

        {/* Node 10 (Asset Allocation) top-left → tree canopy-left */}
        <line x1="210" y1="260" x2="380" y2="300" stroke="url(#connCanopy)" strokeWidth="1.5" strokeDasharray="6 4" />
        <circle cx="380" cy="300" r="4" fill="#fef08a" opacity="0.7" />

        {/* Node 11 (Legacy) top-right → tree canopy-right */}
        <line x1="790" y1="260" x2="620" y2="300" stroke="url(#connCanopyR)" strokeWidth="1.5" strokeDasharray="6 4" />
        <circle cx="620" cy="300" r="4" fill="#fef08a" opacity="0.7" />

        {/* Node 12 (Education) bottom-right → tree lower canopy */}
        <line x1="790" y1="710" x2="560" y2="700" stroke="url(#connRootsR)" strokeWidth="1.5" strokeDasharray="6 4" />
        <circle cx="560" cy="700" r="4" fill="#f59e0b" opacity="0.6" />
      </svg>

      {/* ===== 3 ZONE NAVIGATION BADGES — Large & Prominent ===== */}
      <div className="absolute top-0 left-0 right-0 z-20 flex items-start justify-between px-3 pt-3 md:px-5 md:pt-4">
        {/* Zone 1: An Toàn Tài Chính (Roots) */}
        <button
          onClick={() => onNavigateScreen('safety')}
          className="group flex items-center space-x-2.5 px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-950/90 to-[#0c192c]/90 border-2 border-amber-500/50 hover:border-amber-400 shadow-[0_6px_24px_rgba(245,158,11,0.25)] hover:shadow-[0_8px_32px_rgba(245,158,11,0.4)] backdrop-blur-xl transition-all hover:scale-105"
        >
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
          <span className="text-base md:text-lg font-extrabold text-amber-200 tracking-wide group-hover:text-amber-100">
            🌱 {language === 'vi' ? 'An Toàn Tài Chính' : 'Financial Safety'}
          </span>
          <ArrowUpRight className="w-5 h-5 text-amber-400 opacity-70 group-hover:opacity-100 transition-opacity" />
        </button>

        {/* Zone 2: Tự Do Tài Chính (Trunk / FIRE) */}
        <button
          onClick={() => onNavigateScreen('freedom')}
          className="group flex items-center space-x-2.5 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#0c192c]/90 via-amber-950/70 to-[#0c192c]/90 border-2 border-amber-400/60 hover:border-amber-300 shadow-[0_6px_24px_rgba(251,191,36,0.3)] hover:shadow-[0_8px_32px_rgba(251,191,36,0.5)] backdrop-blur-xl transition-all hover:scale-105"
        >
          <Sparkles className="w-5 h-5 text-amber-400 animate-spin" style={{ animationDuration: '8s' }} />
          <span className="text-base md:text-lg font-extrabold text-amber-100 tracking-wide group-hover:text-white">
            🪵 {language === 'vi' ? 'Tự Do Tài Chính' : 'Financial Freedom'}
          </span>
          <ArrowUpRight className="w-5 h-5 text-amber-400 opacity-70 group-hover:opacity-100 transition-opacity" />
        </button>

        {/* Zone 3: Bền Vững & Di Sản (Canopy) */}
        <button
          onClick={() => onNavigateScreen('legacy')}
          className="group flex items-center space-x-2.5 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#0c192c]/90 to-amber-950/90 border-2 border-amber-400/50 hover:border-amber-300 shadow-[0_6px_24px_rgba(251,191,36,0.25)] hover:shadow-[0_8px_32px_rgba(251,191,36,0.4)] backdrop-blur-xl transition-all hover:scale-105"
        >
          <span className="text-base md:text-lg font-extrabold text-amber-200 tracking-wide group-hover:text-amber-100">
            🍃 {language === 'vi' ? 'Bền Vững & Di Sản' : 'Legacy & Growth'}
          </span>
          <ArrowUpRight className="w-5 h-5 text-amber-400 opacity-70 group-hover:opacity-100 transition-opacity" />
        </button>
      </div>

      {/* ===== 12 INTERACTIVE NODE BADGES ===== */}
      {/* Positioned to overlap with the actual tree artwork areas */}
      <div className="absolute inset-0 pointer-events-none">

        {/* ════════════ RỄ CỘI — An Toàn Tài Chính (overlay on tree roots) ════════════ */}

        {/* Node 1: Quỹ Khẩn Cấp — on left root area */}
        <div className="absolute left-[2%] md:left-[4%] bottom-[24%] md:bottom-[26%]">
          <NodeBadge
            nodeId="emergency-fund"
            fallbackIdx={0}
            icon={<Shield className="w-5 h-5 text-amber-300" />}
            label={language === 'vi' ? 'Quỹ Khẩn Cấp' : 'Emergency Fund'}
            value={currency === 'VND' ? '350 tr ₫ (3 tháng)' : '$15,000 (3 mo)'}
            zone="roots"
          />
        </div>

        {/* Node 2: Bảo Hiểm — on left root lower */}
        <div className="absolute left-[2%] md:left-[4%] bottom-[13%] md:bottom-[14%]">
          <NodeBadge
            nodeId="insurance"
            fallbackIdx={1}
            icon={<Umbrella className="w-5 h-5 text-amber-300" />}
            label={language === 'vi' ? 'Bảo Hiểm' : 'Insurance'}
            value={language === 'vi' ? '3 Hợp đồng · Hoạt động' : '3 Policies · Active'}
            zone="roots"
          />
        </div>

        {/* Node 3: Quản Lý Nợ — on center root-left */}
        <div className="absolute left-[22%] md:left-[25%] bottom-[2%] md:bottom-[3%]">
          <NodeBadge
            nodeId="debt-management"
            fallbackIdx={2}
            icon={<CreditCard className="w-5 h-5 text-amber-300" />}
            label={language === 'vi' ? 'Quản Lý Nợ' : 'Debt Management'}
            value={currency === 'VND' ? '1.035 tỷ ₫ còn lại' : '$5,000 remaining'}
            zone="roots"
          />
        </div>

        {/* Node 4: Bảo Vệ Pháp Lý — on center root-right */}
        <div className="absolute right-[22%] md:right-[25%] bottom-[2%] md:bottom-[3%]">
          <NodeBadge
            nodeId="legal-protection"
            fallbackIdx={3}
            icon={<Scale className="w-5 h-5 text-amber-300" />}
            label={language === 'vi' ? 'Bảo Vệ Pháp Lý' : 'Legal Protection'}
            value={language === 'vi' ? 'Di chúc & Ủy quyền' : 'Will & POA Active'}
            zone="roots"
          />
        </div>

        {/* ════════════ THÂN CÂY — Tự Do Tài Chính / FIRE (overlay on trunk) ════════════ */}

        {/* Node 5: Chỉ Số FIRE — left of trunk */}
        <div className="absolute left-[1%] md:left-[3%] top-[42%] md:top-[44%]">
          <NodeBadge
            nodeId="fire-number"
            fallbackIdx={4}
            icon={<Flame className="w-5 h-5 text-amber-400 animate-bounce" style={{ animationDuration: '3s' } as React.CSSProperties} />}
            label={language === 'vi' ? 'Chỉ Số FIRE' : 'FIRE Number'}
            value={`65% ${language === 'vi' ? 'đạt được' : 'achieved'}`}
            zone="trunk"
          />
        </div>

        {/* Node 6: Thu Nhập Thụ Động — right of trunk */}
        <div className="absolute right-[1%] md:right-[3%] top-[42%] md:top-[44%]">
          <NodeBadge
            nodeId="passive-income"
            fallbackIdx={5}
            icon={<DollarSign className="w-5 h-5 text-amber-300" />}
            label={language === 'vi' ? 'Thu Nhập Thụ Động' : 'Passive Income'}
            value={currency === 'VND' ? '60 tr ₫/tháng' : '$2,500/mo'}
            zone="trunk"
          />
        </div>

        {/* Node 7: Danh Mục Đầu Tư — left-lower of trunk */}
        <div className="absolute left-[1%] md:left-[3%] top-[54%] md:top-[56%]">
          <NodeBadge
            nodeId="investment-portfolio"
            fallbackIdx={6}
            icon={<TrendingUp className="w-5 h-5 text-amber-300" />}
            label={language === 'vi' ? 'Danh Mục Đầu Tư' : 'Investment Portfolio'}
            value={currency === 'VND' ? '8.75 tỷ ₫' : '$350,000'}
            zone="trunk"
          />
        </div>

        {/* Node 8: Tỷ Lệ Rút An Toàn — right-lower of trunk */}
        <div className="absolute right-[1%] md:right-[3%] top-[54%] md:top-[56%]">
          <NodeBadge
            nodeId="swr-rate"
            fallbackIdx={7}
            icon={<Gauge className="w-5 h-5 text-amber-300" />}
            label={language === 'vi' ? 'Tỷ Lệ Rút An Toàn' : 'Safe Withdrawal Rate'}
            value="3.5% — 3.8%"
            zone="trunk"
          />
        </div>

        {/* ════════════ TÁN CÀNH — Bền Vững & Di Sản (overlay on canopy) ════════════ */}

        {/* Node 9: Giá Trị Ròng — crown of tree */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[9%] md:top-[10%]">
          <NodeBadge
            nodeId="net-worth"
            fallbackIdx={8}
            icon={<LineChart className="w-5 h-5 text-amber-300" />}
            label={language === 'vi' ? 'Giá Trị Ròng' : 'Net Worth'}
            value={currency === 'VND' ? '18.75 tỷ ₫ ↑' : '$750,000 ↑'}
            zone="canopy"
          />
        </div>

        {/* Node 10: Phân Bổ Tài Sản — canopy left */}
        <div className="absolute left-[1%] md:left-[3%] top-[22%] md:top-[24%]">
          <NodeBadge
            nodeId="asset-allocation"
            fallbackIdx={9}
            icon={<PieChart className="w-5 h-5 text-amber-300" />}
            label={language === 'vi' ? 'Phân Bổ Tài Sản' : 'Asset Allocation'}
            value={language === 'vi' ? 'Đa dạng hóa tối ưu' : 'Optimally diversified'}
            zone="canopy"
          />
        </div>

        {/* Node 11: Kế Hoạch Di Sản — canopy right */}
        <div className="absolute right-[1%] md:right-[3%] top-[22%] md:top-[24%]">
          <NodeBadge
            nodeId="legacy-plan"
            fallbackIdx={10}
            icon={<FileText className="w-5 h-5 text-amber-300" />}
            label={language === 'vi' ? 'Kế Hoạch Di Sản' : 'Legacy Plan'}
            value={language === 'vi' ? 'Di chúc đã lập' : 'Will & Estate Drafted'}
            zone="canopy"
          />
        </div>

        {/* Node 12: Quỹ Giáo Dục — right of tree lower area */}
        <div className="absolute right-[2%] md:right-[4%] bottom-[24%] md:bottom-[26%]">
          <NodeBadge
            nodeId="education-fund"
            fallbackIdx={11}
            icon={<GraduationCap className="w-5 h-5 text-amber-300" />}
            label={language === 'vi' ? 'Quỹ Giáo Dục' : 'Education Fund'}
            value={currency === 'VND' ? '1.25 tỷ ₫' : '$50,000'}
            zone="roots"
          />
        </div>

      </div>
    </div>
  );
};
