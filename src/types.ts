export type ScreenType = 'overview' | 'safety' | 'freedom' | 'legacy';
export type SafetySubTab = 'emergency' | 'insurance' | 'cashflow' | 'debt' | 'legal';
export type FreedomSubTab = 'fire' | 'passive';
export type LegacySubTab = 'growth' | 'inflation' | 'annuity' | 'education';
export type SubTabType = SafetySubTab | FreedomSubTab | LegacySubTab;

export type Language = 'vi' | 'en';

export type Currency = 'USD' | 'VND';

export interface FinancialNode {
  id: string;
  category: 'safety' | 'freedom' | 'legacy';
  titleVi: string;
  titleEn: string;
  valueVi: string;
  valueEn: string;
  numericValueUSD: number;
  statusVi?: string;
  statusEn?: string;
  percentage?: number;
  icon: string;
  targetScreen: ScreenType;
  targetSubTab?: SubTabType;
  x: number; // SVG coordinate percent
  y: number; // SVG coordinate percent
  descriptionVi: string;
  descriptionEn: string;
}

export interface EmergencyFundData {
  currentVND: number;
  targetVND: number;
  currentUSD: number;
  targetUSD: number;
  monthsCovered: number;
  targetMonths: number;
  monthlyExpenseVND: number;
  monthlyExpenseUSD: number;
}

export interface InsurancePolicy {
  id: string;
  nameVi: string;
  nameEn: string;
  categoryVi: string;
  categoryEn: string;
  provider: string;
  coverageVND: number;
  coverageUSD: number;
  annualPremiumVND: number;
  annualPremiumUSD: number;
  status: 'active' | 'pending' | 'review';
}

export interface CashFlowData {
  stableSourcesCount: number;
  monthlyNetIncomeVND: number;
  monthlyNetIncomeUSD: number;
  sources: {
    nameVi: string;
    nameEn: string;
    amountVND: number;
    amountUSD: number;
    type: 'primary' | 'secondary' | 'passive';
  }[];
  monthlyTrend: number[];
}

export interface DebtData {
  dtiRatio: number;
  totalDebtVND: number;
  totalDebtUSD: number;
  paidPercentage: number;
  items: {
    id: string;
    nameVi: string;
    nameEn: string;
    balanceVND: number;
    balanceUSD: number;
    interestRate: number;
    monthlyPaymentVND: number;
    monthlyPaymentUSD: number;
  }[];
}

export interface LegalStatusData {
  willStatusVi: string;
  willStatusEn: string;
  willStatusState: 'drafted_review' | 'active' | 'in_progress';
  powerOfAttorneyVi: string;
  powerOfAttorneyEn: string;
  powerOfAttorneyState: 'active' | 'in_progress';
  estatePlanVi: string;
  estatePlanEn: string;
  estatePlanState: 'in_progress' | 'completed';
}

export interface FIRECalculatorState {
  currentAge: number;
  targetRetirementAge: number;
  annualExpenseUSD: number;
  annualExpenseVND: number;
  currentSavingsUSD: number;
  currentSavingsVND: number;
  expectedAnnualReturnPercent: number;
  inflationPercent: number;
}

export interface PassiveIncomeStream {
  id: string;
  nameVi: string;
  nameEn: string;
  amountUSD: number;
  amountVND: number;
  percentage: number;
  color: string;
  trend: number[];
}

export interface AssetAllocationItem {
  id: string;
  nameVi: string;
  nameEn: string;
  percentage: number;
  amountUSD: number;
  amountVND: number;
  color: string;
}

export interface NetWorthMilestone {
  year: number;
  amountUSD: number;
  amountVND: number;
  label: string;
  isHighlight?: boolean;
  isProjected?: boolean;
}

export interface InflationHedgeItem {
  id: string;
  nameVi: string;
  nameEn: string;
  allocationPercent: number;
  amountUSD: number;
  amountVND: number;
  descriptionVi: string;
  descriptionEn: string;
  icon: string;
  chartData: { label: string; growth: number; inflation: number }[];
}

export interface AnnuityPlanData {
  principalUSD: number;
  principalVND: number;
  guaranteedMonthlyUSD: number;
  guaranteedMonthlyVND: number;
  guaranteePeriodVi: string;
  guaranteePeriodEn: string;
}

export interface EducationLegacyData {
  educationTargetUSD: number;
  educationTargetVND: number;
  educationFundedUSD: number;
  educationFundedVND: number;
  educationPercentage: number;
  estatePlanCompletionPercentage: number;
  estateElements: { nameVi: string; nameEn: string; status: 'completed' | 'in_progress' | 'pending' }[];
}

export interface TransactionItem {
  id: string;
  titleVi: string;
  titleEn: string;
  categoryVi: string;
  categoryEn: string;
  amountUSD: number;
  amountVND: number;
  type: 'income' | 'expense' | 'investment';
  date: string;
}
