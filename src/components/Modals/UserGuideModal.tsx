import React, { useState } from 'react';
import {
  X,
  HelpCircle,
  BookOpen,
  Shield,
  Flame,
  LineChart,
  CheckCircle2,
  Zap,
  Globe,
  DollarSign,
  ChevronDown,
  ChevronUp,
  Search,
} from 'lucide-react';
import { Language } from '../../types';

interface UserGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  initialTab?: 'steps' | 'qa' | 'map';
}

export const UserGuideModal: React.FC<UserGuideModalProps> = ({
  isOpen,
  onClose,
  language,
  initialTab = 'steps',
}) => {
  const [activeTab, setActiveTab] = useState<'steps' | 'qa' | 'map'>(initialTab);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [searchFaq, setSearchFaq] = useState('');

  // Sync activeTab when initialTab changes or modal opens
  React.useEffect(() => {
    if (isOpen && initialTab) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const faqsVi = [
    {
      q: '1. Tôi nên bắt đầu quản lý tài chính từ tầng nào?',
      a: 'Bạn NÊN bắt đầu từ Tầng Rễ (An Toàn Tài Chính). Hãy hoàn thành Quỹ khẩn cấp (3-6 tháng chi phí), trang bị Bảo hiểm rủi ro và kiểm soát Nợ trước khi đầu tư tăng trưởng.',
    },
    {
      q: '2. Tại sao tầng Thân (FIRE & Freedom) bị khóa hoặc hiển thị cảnh báo Gate 1?',
      a: 'Hệ thống áp dụng triết lý "Phòng thủ trước, Tăng trưởng sau". Bạn cần vượt qua Gate 1 Assessment (Đánh giá An toàn nền móng) hoặc dùng chức năng Vượt Vũ Môn (Test-Out) để mở khóa trọn vẹn.',
    },
    {
      q: '3. Dữ liệu tài chính cá nhân trên ứng dụng có an toàn không?',
      a: 'Dữ liệu của bạn được cách ly và lưu trữ cục bộ (Local Storage/State). Welorademy tuân thủ nghiêm ngặt nguyên tắc Data Isolation — không tự động gửi hoặc chia sẻ thông tin cá nhân ra ngoài.',
    },
    {
      q: '4. Số FIRE (Mục tiêu Nghỉ hưu sớm) được tính toán như thế nào?',
      a: 'Số FIRE = Chi phí sinh hoạt hàng năm × (100 / Tỷ lệ rút an toàn SWR). Ví dụ: Chi phí 240 tr/năm với SWR 4% → Số FIRE = 6 tỷ VNĐ.',
    },
    {
      q: '5. Làm sao để đổi đơn vị tiền tệ từ USD sang VND hoặc ngược lại?',
      a: 'Bạn bấm nút toggle "USD $" hoặc "VND ₫" ngay trên thanh Navbar phía trên. Toàn bộ con số tài chính sẽ lập tức tự động quy đổi theo tỷ giá thực tế.',
    },
    {
      q: '6. Làm thế nào để cập nhật số dư Quỹ Khẩn Cấp hay các hợp đồng Bảo Hiểm?',
      a: 'Tại tầng Rễ (An Toàn Nền Móng), bấm nút "Xem chi tiết" hoặc "Quản lý hợp đồng" tại các thẻ tương ứng để mở cửa sổ cập nhật thông số thực tế của bạn.',
    },
    {
      q: '7. Tính năng Vượt Vũ Môn (Test Out) là gì và khi nào nên dùng?',
      a: 'Đây là cơ chế dành cho người dùng đã có kinh nghiệm hoặc nền tảng tài chính sẵn có. Bạn làm bài trắc nghiệm nhanh 5 câu để kiểm tra kiến thức và mở khóa ngay lập tức toàn bộ các tầng cao mà không cần chờ tích lũy từng mốc.',
    },
    {
      q: '8. Các đường kẻ nét đứt màu vàng trên Cây Tri Thức có ý nghĩa gì?',
      a: 'Các đường kẻ kết nối (connector lines) giúp bạn định vị chính xác mỗi node sản phẩm thuộc về tầng nào của Cây Sự Sống (Rễ = An toàn, Thân = FIRE & Tự do, Tán = Di sản & Bền vững).',
    },
    {
      q: '9. Chức năng "Nguyên lý Đệ nhất" (First Principles) nằm ở đâu?',
      a: 'Khi bấm vào từng Node trên Cây hoặc trong màn hình chi tiết, bạn sẽ thấy nút "Nguyên lý Đệ nhất". Nút này sẽ mở bài phân tích bản chất gốc rễ của từng khái niệm tài chính.',
    },
    {
      q: '10. Làm sao để theo dõi Lộ trình Tự do Tài chính từ 2000 - 2050?',
      a: 'Truy cập màn hình 🍃 Bền Vững & Di Sản. Tại đây có biểu đồ cột mốc tài sản ròng dự kiến từ mốc 2025 đến 2050 cùng chiến lược phòng hộ lạm phát và di sản thế hệ.',
    },
  ];

  const faqsEn = [
    {
      q: 'Which level should I start with?',
      q_title: 'Starting Level',
      a: 'You SHOULD start with the Root Level (Financial Safety). Build your Emergency Fund (3-6 months of expenses), secure Insurance, and manage Debt before moving to growth investments.',
    },
    {
      q: 'Why is the Trunk (FIRE & Freedom) locked by Gate 1?',
      a: 'The app follows the "Defense Before Growth" philosophy. You need to pass Gate 1 Assessment or use the Test-Out feature to unlock full access to the Trunk.',
    },
    {
      q: 'Is my financial data safe?',
      a: 'Your data is strictly isolated locally (Local State). Welorademy strictly follows the Data Isolation Principle.',
    },
    {
      q: 'How is the FIRE Number calculated?',
      a: 'FIRE Number = Annual Living Expenses × (100 / Safe Withdrawal Rate %). E.g., $24,000/yr with 4% SWR → FIRE target = $600,000.',
    },
    {
      q: 'Can I switch currency between USD and VND?',
      a: 'Yes! Simply click the "USD $" or "VND ₫" toggle on the top Navbar. All financial figures will instantly re-calculate.',
    },
  ];

  const faqs = language === 'vi' ? faqsVi : faqsEn;

  const filteredFaqs = faqs.filter(
    (f) =>
      f.q.toLowerCase().includes(searchFaq.toLowerCase()) ||
      f.a.toLowerCase().includes(searchFaq.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#0c182b] border border-amber-500/40 rounded-3xl shadow-[0_0_50px_rgba(245,158,11,0.2)] flex flex-col overflow-hidden text-slate-100">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#0e1d35]">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-2xl bg-amber-500/20 border border-amber-400/40 text-amber-300">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                <span>
                  {language === 'vi'
                    ? '📖 Hướng Dẫn Sử Dụng & Hỏi Đáp Welorademy'
                    : '📖 Welorademy User Guide & FAQ'}
                </span>
              </h2>
              <p className="text-xs text-amber-400/80">
                {language === 'vi'
                  ? 'Cẩm nang quản lý Cây Tri Thức Tài Chính từng bước'
                  : 'Step-by-step Financial Knowledge Tree Manual'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center border-b border-slate-800 bg-[#0a1424] px-6">
          <button
            onClick={() => setActiveTab('steps')}
            className={`px-5 py-3 text-xs md:text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'steps'
                ? 'border-amber-400 text-amber-300 bg-amber-500/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>{language === 'vi' ? '7 Bước Chi Tiết' : '7 Detailed Steps'}</span>
          </button>

          <button
            onClick={() => setActiveTab('qa')}
            className={`px-5 py-3 text-xs md:text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'qa'
                ? 'border-amber-400 text-amber-300 bg-amber-500/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>{language === 'vi' ? 'Hỏi & Đáp (FAQ)' : 'FAQ & Q&A'}</span>
            <span className="px-1.5 py-0.5 text-[10px] bg-amber-500/30 text-amber-300 rounded-full">
              {faqs.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('map')}
            className={`px-5 py-3 text-xs md:text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'map'
                ? 'border-amber-400 text-amber-300 bg-amber-500/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>{language === 'vi' ? 'Bản Đồ Hành Trình' : 'User Journey Map'}</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {/* TAB 1: 7 STEPS */}
          {activeTab === 'steps' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/30 text-amber-200 text-xs">
                💡 <strong>Triết lý cốt lõi:</strong> <em>Phòng thủ trước, tăng trưởng sau</em>. Bạn cần hoàn thiện nền tảng An toàn tài chính (Tầng Rễ) trước khi mở rộng Tự do tài chính & Di sản.
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
                    <span className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-xs">1</span>
                    <span>Mở App & Quan sát Cây Tri Thức</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Truy cập trang Tổng quan. Bạn sẽ thấy 12 node tài chính được nối bằng các đường kẻ nét đứt vàng tới đúng vị trí Rễ - Thân - Tán của cây.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
                    <span className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-xs">2</span>
                    <span>Tương tác với các Node trên Cây</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Bấm vào bất kỳ node nào (Quỹ khẩn cấp, Số FIRE, Bảo hiểm...) để mở popup xem định nghĩa, công thức và bài học First Principles liên quan.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
                    <span className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-xs">3</span>
                    <span>Xây dựng Tầng Rễ (An Toàn Tài Chính)</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Vào màn hình <strong>🌱 An Toàn Nền Móng</strong>. Cập nhật Quỹ khẩn cấp (3-6 tháng), nhập các hợp đồng bảo hiểm và lập kế hoạch quản lý nợ.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
                    <span className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-xs">4</span>
                    <span>Thực hiện Gate 1 Assessment</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Bấm nút 🛡️ <strong>Gate 1 Assessment</strong> ở góc dưới bên phải để làm bài đánh giá an toàn tài chính và mở khóa trọn vẹn tầng Thân.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
                    <span className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-xs">5</span>
                    <span>Tầng Thân (FIRE & Tự Do Tài Chính)</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Tính toán Số FIRE, lập kế hoạch thu nhập thụ động, phân bổ danh mục đầu tư và kiểm soát Tỷ lệ rút an toàn (SWR).
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
                    <span className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-xs">6</span>
                    <span>Tầng Tán (Bền Vững & Di Sản)</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Theo dõi mốc Giá trị ròng, bảo vệ tài sản trước lạm phát, lập kế hoạch di sản thừa kế và Quỹ giáo dục thế hệ tương lai.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: FAQ & Q&A */}
          {activeTab === 'qa' && (
            <div className="space-y-4">
              {/* Search box for FAQ */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder={
                    language === 'vi'
                      ? 'Tìm kiếm câu hỏi (FIRE, Gate, Bảo hiểm, An toàn...)'
                      : 'Search questions...'
                  }
                  value={searchFaq}
                  onChange={(e) => setSearchFaq(e.target.value)}
                  className="w-full bg-[#111e30] border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="space-y-2">
                {filteredFaqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl border border-slate-800 bg-[#0e1b30] overflow-hidden transition-all"
                    >
                      <button
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full px-5 py-3.5 flex items-center justify-between text-left hover:bg-slate-800/50 transition-colors"
                      >
                        <span className="text-xs md:text-sm font-semibold text-amber-200 flex items-center gap-2">
                          <HelpCircle className="w-4 h-4 text-amber-400 shrink-0" />
                          <span>{faq.q}</span>
                        </span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-4 pt-1 text-xs text-slate-300 border-t border-slate-800/60 bg-[#0a1526] leading-relaxed">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: USER JOURNEY MAP */}
          {activeTab === 'map' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-amber-500/30 text-xs space-y-3 font-mono">
                <div className="text-amber-300 font-bold font-sans text-sm border-b border-slate-800 pb-2">
                  🗺️ Sơ đồ hành trình tự quản lý Cây Tài Chính
                </div>
                <pre className="text-[11px] text-amber-200/90 overflow-x-auto leading-relaxed">
{`Bắt đầu mở App
   │
   ▼
┌─────────────────────────┐
│ 1. MÀN HÌNH TỔNG QUAN   │ ← Quan sát 12 node kết nối Cây Sự Sống
└─────────┬───────────────┘
          │
   ┌──────┼──────┐
   ▼      ▼      ▼
┌──────┐┌──────┐┌──────┐
│ 🌱   ││ 🪵   ││ 🍃   │
│ RỄ   ││ THÂN ││ TÁN  │
└──────┘└──────┘└──────┘
   │       │       │
 Quỹ KK  FIRE   Net Worth
 Bảo hiểm Income Assets
 Nợ      Portfolio Legacy
 法 lý   SWR     Education
          │
          ▼
   ┌─────────────┐
   │ GATE 1      │ ← Hoàn thành Đánh giá An toàn Rễ cội
   │ Assessment  │
   └──────┬──────┘
          │
          ▼
   ┌─────────────┐
   │ VƯỢT VŨ MÔN │ ← Mở khóa toàn bộ tính năng cao cấp
   └─────────────┘`}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-[#0e1d35] flex items-center justify-between text-xs text-slate-400">
          <span>💡 <strong>Welora Knowledge Engine</strong> · OKF Format</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition-all"
          >
            Đóng Hướng Dẫn
          </button>
        </div>
      </div>
    </div>
  );
};
