const STORAGE_KEYS = {
  auth: 'cp_auth',
  onboarding: 'cp_onboarding_done',
  theme: 'cp_theme',
} as const;

export const storage = {
  get<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : null;
    } catch {
      return null;
    }
  },
  set<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  },
  remove(key: string): void {
    localStorage.removeItem(key);
  },
  keys: STORAGE_KEYS,
};
