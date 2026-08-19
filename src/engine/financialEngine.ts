export interface FinancialInputs {
  monthlyIncome: number;      // Thu nhập hàng tháng (VNĐ)
  monthlyExpenses: number;    // Chi phí thiết yếu (VNĐ)
  emergencyFund: number;      // Quỹ dự phòng khẩn cấp (VNĐ)
  totalDebt: number;          // Tổng các khoản nợ (VNĐ)
  totalAssets: number;        // Tổng tài sản tích lũy (VNĐ)
  monthlyInvestment: number;  // Đầu tư hàng tháng (VNĐ)
}

export interface FinancialHealthMetrics {
  savingsRatePercent: number;      // Tỷ lệ tiết kiệm (%)
  emergencyBufferMonths: number;   // Số tháng dự phòng khẩn cấp
  debtToIncomeRatio: number;       // Tỷ lệ Nợ / Thu nhập (%)
  netWorth: number;                // Giá trị tài sản ròng (VNĐ)
  healthScore: number;             // Điểm sức khỏe tài chính (0 - 100)
  healthStatus: 'safe' | 'warning' | 'critical';
}

export const PRESET_DEMO_DATA: Record<'safe' | 'growth' | 'struggling', FinancialInputs> = {
  safe: {
    monthlyIncome: 35000000,
    monthlyExpenses: 15000000,
    emergencyFund: 90000000,
    totalDebt: 0,
    totalAssets: 450000000,
    monthlyInvestment: 12000000,
  },
  growth: {
    monthlyIncome: 65000000,
    monthlyExpenses: 25000000,
    emergencyFund: 180000000,
    totalDebt: 100000000,
    totalAssets: 1200000000,
    monthlyInvestment: 25000000,
  },
  struggling: {
    monthlyIncome: 18000000,
    monthlyExpenses: 16500000,
    emergencyFund: 10000000,
    totalDebt: 85000000,
    totalAssets: 25000000,
    monthlyInvestment: 1000000,
  },
};

export function calculateFinancialMetrics(inputs: FinancialInputs): FinancialHealthMetrics {
  const { monthlyIncome, monthlyExpenses, emergencyFund, totalDebt, totalAssets, monthlyInvestment } = inputs;

  const validIncome = Math.max(1, monthlyIncome);
  const validExpenses = Math.max(1, monthlyExpenses);

  const monthlySavings = validIncome - validExpenses;
  const savingsRatePercent = Math.max(0, Math.round((monthlySavings / validIncome) * 100));
  const emergencyBufferMonths = Number((emergencyFund / validExpenses).toFixed(1));
  const debtToIncomeRatio = Math.round((totalDebt / (validIncome * 12)) * 100);
  const netWorth = totalAssets - totalDebt;

  // Health Score (0 - 100)
  let score = 50;

  // Buffer months score (+/- 25 pts)
  if (emergencyBufferMonths >= 6) score += 25;
  else if (emergencyBufferMonths >= 3) score += 15;
  else score -= 15;

  // Savings rate score (+/- 20 pts)
  if (savingsRatePercent >= 30) score += 20;
  else if (savingsRatePercent >= 15) score += 10;
  else score -= 10;

  // Debt ratio score (+/- 20 pts)
  if (debtToIncomeRatio === 0) score += 20;
  else if (debtToIncomeRatio <= 30) score += 10;
  else score -= 20;

  // Investment habit (+15 pts)
  if (monthlyInvestment > 0) score += 15;

  const healthScore = Math.max(0, Math.min(100, score));

  let healthStatus: 'safe' | 'warning' | 'critical' = 'safe';
  if (healthScore < 45) healthStatus = 'critical';
  else if (healthScore < 70) healthStatus = 'warning';

  return {
    savingsRatePercent,
    emergencyBufferMonths,
    debtToIncomeRatio,
    netWorth,
    healthScore,
    healthStatus,
  };
}

export function getNodeHealthBadge(nodeId: string, metrics: FinancialHealthMetrics): { label: string; color: 'emerald' | 'amber' | 'rose' } {
  switch (nodeId) {
    case 'N1': // Tư duy tài chính
      return { label: 'Đã hoàn thành', color: 'emerald' };
    case 'N2': // Thu nhập chủ động
      return { label: `${metrics.savingsRatePercent}% Thặng dư`, color: metrics.savingsRatePercent >= 20 ? 'emerald' : 'amber' };
    case 'N3': // Chi tiêu hợp lý
      return { label: metrics.savingsRatePercent >= 15 ? 'Đạt chuẩn' : 'Cần tối ưu', color: metrics.savingsRatePercent >= 15 ? 'emerald' : 'rose' };
    case 'N4': // Quỹ dự phòng
      return { label: `${metrics.emergencyBufferMonths} tháng`, color: metrics.emergencyBufferMonths >= 6 ? 'emerald' : (metrics.emergencyBufferMonths >= 3 ? 'amber' : 'rose') };
    case 'N5': // Quản lý nợ
      return { label: metrics.debtToIncomeRatio === 0 ? 'Không nợ' : `${metrics.debtToIncomeRatio}% Nợ/TN`, color: metrics.debtToIncomeRatio <= 30 ? 'emerald' : 'rose' };
    case 'N6': // Bảo hiểm
      return { label: metrics.emergencyBufferMonths >= 3 ? 'Khuyến nghị đủ' : 'Cần bổ sung', color: metrics.emergencyBufferMonths >= 3 ? 'emerald' : 'amber' };
    case 'N7': // Đầu tư tích sản
      return { label: metrics.savingsRatePercent >= 25 ? 'Đạt mục tiêu' : 'Đang tăng trưởng', color: metrics.savingsRatePercent >= 25 ? 'emerald' : 'amber' };
    default:
      return { label: 'Đang theo dõi', color: 'emerald' };
  }
}
