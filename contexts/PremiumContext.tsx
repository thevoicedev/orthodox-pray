import React, { createContext, useContext, useState, useEffect, useMemo, useCallback, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type SubscriptionTier = 'free' | 'trial' | 'monthly' | 'yearly';

interface PremiumContextValue {
  isPremium: boolean;
  subscriptionTier: SubscriptionTier;
  trialDaysRemaining: number;
  subscribe: (tier: SubscriptionTier) => void;
  startTrial: () => void;
  restorePurchase: () => Promise<boolean>;
  cancelSubscription: () => void;
  hasSeenOnboarding: boolean;
  completeOnboarding: () => void;
  sessionCompletedCount: number;
  incrementSessionCompleted: () => void;
  shouldShowPostSessionPaywall: boolean;
  isLoading: boolean;
}

const PremiumContext = createContext<PremiumContextValue | null>(null);

const STORAGE_KEYS = {
  SUBSCRIPTION: '@hesychia_subscription',
  TRIAL_START: '@hesychia_trial_start',
  ONBOARDING_SEEN: '@hesychia_onboarding_seen',
  FREE_SESSIONS_COMPLETED: '@hesychia_free_sessions_done',
};

const TRIAL_DAYS = 7;
const PAYWALL_NUDGE_EVERY = 2;

export function PremiumProvider({ children }: { children: ReactNode }) {
  const [subscriptionTier, setSubscriptionTier] = useState<SubscriptionTier>('free');
  const [trialStart, setTrialStart] = useState<string | null>(null);
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(true);
  const [sessionCompletedCount, setSessionCompletedCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [sub, trial, onboarding, sessCount] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.SUBSCRIPTION),
        AsyncStorage.getItem(STORAGE_KEYS.TRIAL_START),
        AsyncStorage.getItem(STORAGE_KEYS.ONBOARDING_SEEN),
        AsyncStorage.getItem(STORAGE_KEYS.FREE_SESSIONS_COMPLETED),
      ]);
      if (sub) setSubscriptionTier(sub as SubscriptionTier);
      if (trial) setTrialStart(trial);
      setHasSeenOnboarding(onboarding === 'true');
      if (sessCount) setSessionCompletedCount(parseInt(sessCount, 10));
    } catch (e) {
      console.error('Failed to load premium data:', e);
    } finally {
      setIsLoading(false);
    }
  };

  const trialDaysRemaining = useMemo(() => {
    if (!trialStart) return 0;
    const start = new Date(trialStart);
    const now = new Date();
    const elapsed = Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return Math.max(0, TRIAL_DAYS - elapsed);
  }, [trialStart]);

  const isPremium = subscriptionTier === 'monthly' || subscriptionTier === 'yearly' || (subscriptionTier === 'trial' && trialDaysRemaining > 0);

  const startTrial = useCallback(async () => {
    const now = new Date().toISOString();
    setTrialStart(now);
    setSubscriptionTier('trial');
    await AsyncStorage.setItem(STORAGE_KEYS.TRIAL_START, now);
    await AsyncStorage.setItem(STORAGE_KEYS.SUBSCRIPTION, 'trial');
  }, []);

  const subscribe = useCallback(async (tier: SubscriptionTier) => {
    setSubscriptionTier(tier);
    await AsyncStorage.setItem(STORAGE_KEYS.SUBSCRIPTION, tier);
    if (tier === 'trial') {
      await startTrial();
    }
  }, [startTrial]);

  const restorePurchase = useCallback(async (): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    const sub = await AsyncStorage.getItem(STORAGE_KEYS.SUBSCRIPTION);
    if (sub && sub !== 'free') {
      setSubscriptionTier(sub as SubscriptionTier);
      return true;
    }
    return false;
  }, []);

  const cancelSubscription = useCallback(async () => {
    setSubscriptionTier('free');
    await AsyncStorage.setItem(STORAGE_KEYS.SUBSCRIPTION, 'free');
  }, []);

  const completeOnboarding = useCallback(async () => {
    setHasSeenOnboarding(true);
    await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDING_SEEN, 'true');
  }, []);

  const incrementSessionCompleted = useCallback(async () => {
    setSessionCompletedCount(prev => {
      const next = prev + 1;
      AsyncStorage.setItem(STORAGE_KEYS.FREE_SESSIONS_COMPLETED, String(next));
      return next;
    });
  }, []);

  const shouldShowPostSessionPaywall = !isPremium && sessionCompletedCount > 0 && sessionCompletedCount % PAYWALL_NUDGE_EVERY === 0;

  const value = useMemo(() => ({
    isPremium,
    subscriptionTier,
    trialDaysRemaining,
    subscribe,
    startTrial,
    restorePurchase,
    cancelSubscription,
    hasSeenOnboarding,
    completeOnboarding,
    sessionCompletedCount,
    incrementSessionCompleted,
    shouldShowPostSessionPaywall,
    isLoading,
  }), [isPremium, subscriptionTier, trialDaysRemaining, subscribe, startTrial, restorePurchase, cancelSubscription, hasSeenOnboarding, completeOnboarding, sessionCompletedCount, incrementSessionCompleted, shouldShowPostSessionPaywall, isLoading]);

  return (
    <PremiumContext.Provider value={value}>
      {children}
    </PremiumContext.Provider>
  );
}

export function usePremium() {
  const context = useContext(PremiumContext);
  if (!context) {
    throw new Error('usePremium must be used within PremiumProvider');
  }
  return context;
}
