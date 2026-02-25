import React, { createContext, useContext, useState, useEffect, useMemo, useCallback, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface PlanProgress {
  planId: string;
  currentDay: number;
  completedDays: number[];
  startedAt: string;
}

interface AppContextValue {
  favorites: string[];
  toggleFavorite: (sessionId: string) => void;
  isFavorite: (sessionId: string) => boolean;
  streakEnabled: boolean;
  toggleStreak: () => void;
  currentStreak: number;
  lastPrayedDate: string | null;
  recordPrayer: (sessionId: string) => void;
  planProgress: Record<string, PlanProgress>;
  startPlan: (planId: string) => void;
  completePlanDay: (planId: string, day: number) => void;
  getPlanProgress: (planId: string) => PlanProgress | undefined;
  healthNames: string[];
  reposeNames: string[];
  addHealthName: (name: string) => void;
  removeHealthName: (name: string) => void;
  addReposeName: (name: string) => void;
  removeReposeName: (name: string) => void;
  lastPlayedSessionId: string | null;
  lastPlayedDuration: number | null;
  totalSessionsCompleted: number;
  isLoading: boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

const STORAGE_KEYS = {
  FAVORITES: '@orthodox_favorites',
  STREAK_ENABLED: '@orthodox_streak_enabled',
  CURRENT_STREAK: '@orthodox_current_streak',
  LAST_PRAYED: '@orthodox_last_prayed',
  PLAN_PROGRESS: '@orthodox_plan_progress',
  HEALTH_NAMES: '@orthodox_health_names',
  REPOSE_NAMES: '@orthodox_repose_names',
  LAST_SESSION: '@orthodox_last_session',
  LAST_DURATION: '@orthodox_last_duration',
  TOTAL_COMPLETED: '@orthodox_total_completed',
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [streakEnabled, setStreakEnabled] = useState(false);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [lastPrayedDate, setLastPrayedDate] = useState<string | null>(null);
  const [planProgress, setPlanProgress] = useState<Record<string, PlanProgress>>({});
  const [healthNames, setHealthNames] = useState<string[]>([]);
  const [reposeNames, setReposeNames] = useState<string[]>([]);
  const [lastPlayedSessionId, setLastPlayedSessionId] = useState<string | null>(null);
  const [lastPlayedDuration, setLastPlayedDuration] = useState<number | null>(null);
  const [totalSessionsCompleted, setTotalSessionsCompleted] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [fav, streak, streakCount, lastPrayed, plans, health, repose, lastSess, lastDur, total] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.FAVORITES),
        AsyncStorage.getItem(STORAGE_KEYS.STREAK_ENABLED),
        AsyncStorage.getItem(STORAGE_KEYS.CURRENT_STREAK),
        AsyncStorage.getItem(STORAGE_KEYS.LAST_PRAYED),
        AsyncStorage.getItem(STORAGE_KEYS.PLAN_PROGRESS),
        AsyncStorage.getItem(STORAGE_KEYS.HEALTH_NAMES),
        AsyncStorage.getItem(STORAGE_KEYS.REPOSE_NAMES),
        AsyncStorage.getItem(STORAGE_KEYS.LAST_SESSION),
        AsyncStorage.getItem(STORAGE_KEYS.LAST_DURATION),
        AsyncStorage.getItem(STORAGE_KEYS.TOTAL_COMPLETED),
      ]);
      if (fav) setFavorites(JSON.parse(fav));
      if (streak) setStreakEnabled(JSON.parse(streak));
      if (streakCount) setCurrentStreak(JSON.parse(streakCount));
      if (lastPrayed) setLastPrayedDate(lastPrayed);
      if (plans) setPlanProgress(JSON.parse(plans));
      if (health) setHealthNames(JSON.parse(health));
      if (repose) setReposeNames(JSON.parse(repose));
      if (lastSess) setLastPlayedSessionId(lastSess);
      if (lastDur) setLastPlayedDuration(JSON.parse(lastDur));
      if (total) setTotalSessionsCompleted(JSON.parse(total));
    } catch (e) {
      console.error('Failed to load data:', e);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleFavorite = useCallback(async (sessionId: string) => {
    setFavorites(prev => {
      const next = prev.includes(sessionId)
        ? prev.filter(id => id !== sessionId)
        : [...prev, sessionId];
      AsyncStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(next));
      return next;
    });
  }, []);

  const isFavorite = useCallback((sessionId: string) => {
    return favorites.includes(sessionId);
  }, [favorites]);

  const toggleStreak = useCallback(async () => {
    setStreakEnabled(prev => {
      const next = !prev;
      AsyncStorage.setItem(STORAGE_KEYS.STREAK_ENABLED, JSON.stringify(next));
      return next;
    });
  }, []);

  const recordPrayer = useCallback(async (sessionId: string) => {
    const today = new Date().toISOString().split('T')[0];
    setLastPrayedDate(today);
    setLastPlayedSessionId(sessionId);
    AsyncStorage.setItem(STORAGE_KEYS.LAST_PRAYED, today);
    AsyncStorage.setItem(STORAGE_KEYS.LAST_SESSION, sessionId);

    setTotalSessionsCompleted(prev => {
      const next = prev + 1;
      AsyncStorage.setItem(STORAGE_KEYS.TOTAL_COMPLETED, JSON.stringify(next));
      return next;
    });

    setCurrentStreak(prev => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];
      const next = lastPrayedDate === yesterdayStr || lastPrayedDate === today ? prev + (lastPrayedDate === today ? 0 : 1) : 1;
      AsyncStorage.setItem(STORAGE_KEYS.CURRENT_STREAK, JSON.stringify(next));
      return next;
    });
  }, [lastPrayedDate]);

  const startPlan = useCallback(async (planId: string) => {
    setPlanProgress(prev => {
      const next = {
        ...prev,
        [planId]: {
          planId,
          currentDay: 1,
          completedDays: [],
          startedAt: new Date().toISOString(),
        }
      };
      AsyncStorage.setItem(STORAGE_KEYS.PLAN_PROGRESS, JSON.stringify(next));
      return next;
    });
  }, []);

  const completePlanDay = useCallback(async (planId: string, day: number) => {
    setPlanProgress(prev => {
      const existing = prev[planId];
      if (!existing) return prev;
      const completedDays = existing.completedDays.includes(day)
        ? existing.completedDays
        : [...existing.completedDays, day];
      const next = {
        ...prev,
        [planId]: {
          ...existing,
          completedDays,
          currentDay: Math.max(existing.currentDay, day + 1),
        }
      };
      AsyncStorage.setItem(STORAGE_KEYS.PLAN_PROGRESS, JSON.stringify(next));
      return next;
    });
  }, []);

  const getPlanProgress = useCallback((planId: string) => {
    return planProgress[planId];
  }, [planProgress]);

  const addHealthName = useCallback(async (name: string) => {
    setHealthNames(prev => {
      const next = [...prev, name];
      AsyncStorage.setItem(STORAGE_KEYS.HEALTH_NAMES, JSON.stringify(next));
      return next;
    });
  }, []);

  const removeHealthName = useCallback(async (name: string) => {
    setHealthNames(prev => {
      const next = prev.filter(n => n !== name);
      AsyncStorage.setItem(STORAGE_KEYS.HEALTH_NAMES, JSON.stringify(next));
      return next;
    });
  }, []);

  const addReposeName = useCallback(async (name: string) => {
    setReposeNames(prev => {
      const next = [...prev, name];
      AsyncStorage.setItem(STORAGE_KEYS.REPOSE_NAMES, JSON.stringify(next));
      return next;
    });
  }, []);

  const removeReposeName = useCallback(async (name: string) => {
    setReposeNames(prev => {
      const next = prev.filter(n => n !== name);
      AsyncStorage.setItem(STORAGE_KEYS.REPOSE_NAMES, JSON.stringify(next));
      return next;
    });
  }, []);

  const value = useMemo(() => ({
    favorites,
    toggleFavorite,
    isFavorite,
    streakEnabled,
    toggleStreak,
    currentStreak,
    lastPrayedDate,
    recordPrayer,
    planProgress,
    startPlan,
    completePlanDay,
    getPlanProgress,
    healthNames,
    reposeNames,
    addHealthName,
    removeHealthName,
    addReposeName,
    removeReposeName,
    lastPlayedSessionId,
    lastPlayedDuration,
    totalSessionsCompleted,
    isLoading,
  }), [favorites, toggleFavorite, isFavorite, streakEnabled, toggleStreak, currentStreak, lastPrayedDate, recordPrayer, planProgress, startPlan, completePlanDay, getPlanProgress, healthNames, reposeNames, addHealthName, removeHealthName, addReposeName, removeReposeName, lastPlayedSessionId, lastPlayedDuration, totalSessionsCompleted, isLoading]);

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
