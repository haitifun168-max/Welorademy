export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  avatarUrl?: string;
  financialGoal: string;
  riskTolerance: 'Low' | 'Medium' | 'High';
  joinedDate: string;
}

const AUTH_STORAGE_KEY = 'welorademy_auth_user_v1';

class AuthStoreImpl {
  private user: UserProfile | null = null;
  private listeners: Set<() => void> = new Set();

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      if (typeof window === 'undefined' || typeof localStorage === 'undefined') return;
      const stored = localStorage.getItem(AUTH_STORAGE_KEY);
      if (stored) {
        this.user = JSON.parse(stored);
      } else {
        // Default Demo User
        this.user = {
          id: 'usr_demo_101',
          email: 'demouser@welora.edu.vn',
          fullName: 'Nguyễn Văn Welora',
          avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
          financialGoal: 'Tự do tài chính trước năm 45 tuổi',
          riskTolerance: 'Medium',
          joinedDate: '2026-01-15',
        };
        this.saveToStorage();
      }
    } catch (e) {
      console.warn('Failed to load auth store from storage', e);
    }
  }

  private saveToStorage() {
    try {
      if (typeof window === 'undefined' || typeof localStorage === 'undefined') return;
      if (this.user) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(this.user));
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch (e) {
      console.warn('Failed to save auth store to storage', e);
    }
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.listeners.forEach((l) => l());
  }

  public getUser(): UserProfile | null {
    return this.user;
  }

  public isLoggedIn(): boolean {
    return this.user !== null;
  }

  public login(email: string, fullName?: string): UserProfile {
    this.user = {
      id: `usr_${Date.now()}`,
      email,
      fullName: fullName || email.split('@')[0],
      financialGoal: 'Bền vững tài chính & Tích lũy gia sản',
      riskTolerance: 'Medium',
      joinedDate: new Date().toISOString().split('T')[0],
    };
    this.saveToStorage();
    this.notify();
    return this.user;
  }

  public updateProfile(updates: Partial<UserProfile>): UserProfile | null {
    if (!this.user) return null;
    this.user = { ...this.user, ...updates };
    this.saveToStorage();
    this.notify();
    return this.user;
  }

  public logout() {
    this.user = null;
    this.saveToStorage();
    this.notify();
  }
}

export const AuthStore = new AuthStoreImpl();
