export type TreeStage = 'seedling' | 'sprout' | 'mature' | 'canopy' | 'ancient';

export interface TreeAxisLevels {
  roots: number; // Rễ Cội (1-10)
  safety: number; // An Toàn Tài Chính (1-10)
  freedom: number; // Tự Do Tài Chính (1-10)
  protection: number; // Vỏ Bảo Vệ / Bền Vững (1-10)
  legacy: number; // Hạt Di Sản (1-10)
}

export interface TreeStageResult {
  stage: TreeStage;
  stageNameVi: string;
  stageNameEn: string;
  icon: string;
  thanVung: boolean; // Thân Vững status
  totalLevel: number;
  proficientAxesCount: number;
  isMentorElite: boolean;
  canAccessGrowth: boolean; // Defense-First rule enforcement
  canopyLevel: number; // Computed visual canopy level (%)
}

/**
 * Rule Engine calculate_tree_shape()
 * Logic lõi tính toán giai đoạn phát triển của Cây Tri Thức dựa trên 5 trục ngữ nghĩa.
 */
export function calculateTreeShape(
  levels: TreeAxisLevels,
  emergencyFundMonths: number = 6,
  isMentorElite: boolean = false
): TreeStageResult {
  const { roots, safety, freedom, protection, legacy } = levels;

  // Thân Vững condition: Rễ Cội >= 5 và An Toàn Tài Chính >= 5
  const thanVung = roots >= 5 && safety >= 5;

  // Tổng level cả 5 trục
  const totalLevel = roots + safety + freedom + protection + legacy;

  // Số trục đạt mức thành thạo (level >= 5)
  const axesList = [roots, safety, freedom, protection, legacy];
  const proficientAxesCount = axesList.filter((lvl) => lvl >= 5).length;

  // Tất cả 5 trục đều >= 6
  const allAxesSixOrAbove = axesList.every((lvl) => lvl >= 6);

  let stage: TreeStage = 'seedling';
  let stageNameVi = 'Hạt Mầm';
  let stageNameEn = 'Seedling';
  let icon = '🌱';

  if (!thanVung && totalLevel < 15) {
    stage = 'seedling';
    stageNameVi = 'Hạt Mầm';
    stageNameEn = 'Seedling';
    icon = '🌱';
  } else if (!thanVung && totalLevel >= 15 && totalLevel <= 19) {
    stage = 'sprout';
    stageNameVi = 'Cây Non';
    stageNameEn = 'Sprout';
    icon = '🌿';
  } else if (thanVung && proficientAxesCount <= 2) {
    stage = 'mature';
    stageNameVi = 'Cây Trưởng Thành';
    stageNameEn = 'Mature Tree';
    icon = '🌳';
  } else if (thanVung && proficientAxesCount >= 3 && proficientAxesCount <= 4) {
    stage = 'canopy';
    stageNameVi = 'Cây Nhiều Tán';
    stageNameEn = 'Multi-Canopy Tree';
    icon = '🍃';
  } else if (thanVung && allAxesSixOrAbove && isMentorElite) {
    stage = 'ancient';
    stageNameVi = 'Cổ Thụ Nhiều Tầng';
    stageNameEn = 'Ancient Rainforest';
    icon = '🌳🍃';
  } else if (thanVung) {
    stage = 'canopy';
    stageNameVi = 'Cây Nhiều Tán';
    stageNameEn = 'Multi-Canopy Tree';
    icon = '🍃';
  }

  // Calculate calculated visual canopy level
  let rawCanopy = (freedom + legacy + protection) * 10;
  // Defense-First rule: If emergency fund < 3 months or roots < 5, cap canopy at 50%
  if (emergencyFundMonths < 3 || roots < 5) {
    rawCanopy = Math.min(50, rawCanopy);
  }

  return {
    stage,
    stageNameVi,
    stageNameEn,
    icon,
    thanVung,
    totalLevel,
    proficientAxesCount,
    isMentorElite,
    canAccessGrowth: thanVung && emergencyFundMonths >= 3,
    canopyLevel: rawCanopy,
  };
}

export function calculateTreeStage(xp: number): { stage: TreeStage; nameVi: string } {
  if (xp < 100) return { stage: 'seedling', nameVi: 'Hạt Mầm' };
  if (xp < 500) return { stage: 'sprout', nameVi: 'Cây Non' };
  if (xp < 1500) return { stage: 'mature', nameVi: 'Cây Trưởng Thành' };
  if (xp < 2000) return { stage: 'canopy', nameVi: 'Cây Nhiều Tán' };
  return { stage: 'ancient', nameVi: 'Cổ Thụ Nhiều Tầng' };
}

export function isDefenseLockRequired(levels: TreeAxisLevels): boolean {
  return levels.roots < 5 || levels.safety < 5;
}

export function calculateSkillDecay(level: number, currentXp: number, daysInactive: number) {
  if (daysInactive <= 30) {
    return { decayAmount: 0, newXp: currentXp, isDecayed: false };
  }
  const extraDays = daysInactive - 30;
  const decayRate = 0.01 * extraDays; // 1% per day inactive after 30 days
  const decayAmount = Math.floor(currentXp * Math.min(0.5, decayRate));
  return {
    decayAmount,
    newXp: Math.max(0, currentXp - decayAmount),
    isDecayed: decayAmount > 0,
  };
}

export const TreeRuleEngine = {
  calculateTreeShape,
  calculateTreeStage,
  isDefenseLockRequired,
  calculateSkillDecay,
};
