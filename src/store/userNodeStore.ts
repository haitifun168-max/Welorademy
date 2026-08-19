import { TreeAxisLevels } from '../engine/TreeRuleEngine';

export interface UserNodeProgress {
  nodeId: string;
  level: number;
  xp: number;
  gate1Status: 'locked' | 'unlocked' | 'completed' | 'skipped';
  gate2Status: 'locked' | 'unlocked' | 'completed';
  testOutStatus: 'none' | 'passed' | 'failed';
  lastReviewedDate?: string;
}

const STORAGE_KEY = 'welorademy_user_node_progress_v1';

export const initialAxisLevels: TreeAxisLevels = {
  roots: 5,
  safety: 6,
  freedom: 4,
  protection: 3,
  legacy: 2,
};

class UserNodeStoreImpl {
  private progressMap: Map<string, UserNodeProgress> = new Map();
  private currentAxisLevels: TreeAxisLevels = { ...initialAxisLevels };

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      if (typeof window === 'undefined' || typeof localStorage === 'undefined') return;
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.levels) {
          this.currentAxisLevels = parsed.levels;
        }
        if (parsed.progress) {
          Object.entries(parsed.progress).forEach(([nodeId, val]) => {
            this.progressMap.set(nodeId, val as UserNodeProgress);
          });
        }
      }
    } catch (e) {
      console.warn('Failed to load user node progress from storage', e);
    }
  }

  public saveToStorage() {
    try {
      if (typeof window === 'undefined' || typeof localStorage === 'undefined') return;
      const data = {
        levels: this.currentAxisLevels,
        progress: Object.fromEntries(this.progressMap.entries()),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.warn('Failed to save user node progress', e);
    }
  }

  public getAxisLevels(): TreeAxisLevels {
    return { ...this.currentAxisLevels };
  }

  public updateAxisLevel(axis: keyof TreeAxisLevels, delta: number) {
    this.currentAxisLevels[axis] = Math.max(1, Math.min(10, this.currentAxisLevels[axis] + delta));
    this.saveToStorage();
  }

  public getNodeProgress(nodeId: string): UserNodeProgress {
    if (!this.progressMap.has(nodeId)) {
      this.progressMap.set(nodeId, {
        nodeId,
        level: 1,
        xp: 0,
        gate1Status: 'unlocked',
        gate2Status: 'locked',
        testOutStatus: 'none',
      });
    }
    return this.progressMap.get(nodeId)!;
  }

  public getProgress(nodeId: string): UserNodeProgress {
    return this.getNodeProgress(nodeId);
  }

  public completeGate1(nodeId: string, action: 'accept' | 'skip') {
    const p = this.getNodeProgress(nodeId);
    p.gate1Status = action === 'accept' ? 'completed' : 'skipped';
    p.gate2Status = 'unlocked';
    p.xp += action === 'accept' ? 100 : 50;
    this.saveToStorage();
  }

  public completeGate2(nodeId: string) {
    const p = this.getNodeProgress(nodeId);
    p.gate2Status = 'completed';
    p.level = Math.min(10, p.level + 1);
    p.xp += 250;
    this.saveToStorage();
  }

  public completeTestOut(nodeId: string, passed: boolean) {
    const p = this.getNodeProgress(nodeId);
    if (passed) {
      p.testOutStatus = 'passed';
      p.gate1Status = 'completed';
      p.gate2Status = 'completed';
      p.level = Math.min(10, p.level + 2);
      p.xp += 500;
    } else {
      p.testOutStatus = 'failed';
    }
    this.saveToStorage();
  }
}

export const UserNodeStore = new UserNodeStoreImpl();
