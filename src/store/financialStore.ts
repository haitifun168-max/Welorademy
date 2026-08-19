import {
  FinancialInputs,
  FinancialHealthMetrics,
  calculateFinancialMetrics,
  PRESET_DEMO_DATA,
} from '../engine/financialEngine';

const FINANCIAL_STORAGE_KEY = 'welorademy_financial_inputs_v1';

class FinancialStoreImpl {
  private inputs: FinancialInputs;
  private metrics: FinancialHealthMetrics;
  private listeners: Set<() => void> = new Set();

  constructor() {
    this.inputs = { ...PRESET_DEMO_DATA.safe };
    this.metrics = calculateFinancialMetrics(this.inputs);
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      if (typeof window === 'undefined' || typeof localStorage === 'undefined') return;
      const stored = localStorage.getItem(FINANCIAL_STORAGE_KEY);
      if (stored) {
        this.inputs = JSON.parse(stored);
        this.metrics = calculateFinancialMetrics(this.inputs);
      }
    } catch (e) {
      console.warn('Failed to load financial store from storage', e);
    }
  }

  private saveToStorage() {
    try {
      if (typeof window === 'undefined' || typeof localStorage === 'undefined') return;
      localStorage.setItem(FINANCIAL_STORAGE_KEY, JSON.stringify(this.inputs));
    } catch (e) {
      console.warn('Failed to save financial store to storage', e);
    }
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.listeners.forEach((l) => l());
  }

  public getInputs(): FinancialInputs {
    return { ...this.inputs };
  }

  public getMetrics(): FinancialHealthMetrics {
    return { ...this.metrics };
  }

  public updateInputs(newInputs: Partial<FinancialInputs>) {
    this.inputs = { ...this.inputs, ...newInputs };
    this.metrics = calculateFinancialMetrics(this.inputs);
    this.saveToStorage();
    this.notify();
  }

  public loadPreset(presetKey: 'safe' | 'growth' | 'struggling') {
    this.inputs = { ...PRESET_DEMO_DATA[presetKey] };
    this.metrics = calculateFinancialMetrics(this.inputs);
    this.saveToStorage();
    this.notify();
  }
}

export const FinancialStore = new FinancialStoreImpl();
