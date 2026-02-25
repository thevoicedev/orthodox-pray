import React, { createContext, useContext, useState, useEffect, useMemo, useCallback, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type SubscriptionTier = 'free' | 'monthly' | 'yearly';

interface PremiumContextValue {
  isPremium: boolean;
  subscriptionTier: SubscriptionTier;
  trialDaysRemaining: number;
  subscribe: (tier: SubscriptionTier) => void;
  restorePurchase: () => Promise<boolean>;
  cancelSubscription: () => void;
  isLoading: boolean;
}

const PremiumContext = createContext<PremiumContextValue | null>(null);

const STORAGE_KEYS = {
  SUBSCRIPTION: '@orthodox_subscription',
  TRIAL_START: '@orthodox_trial_start',
};

const TRIAL_DAYS = 7;

export function PremiumProvider({ children }: { children: ReactNode }) {
  const [subscriptionTier, setSubscriptionTier] = useState<SubscriptionTier>('free');
  const [trialStart, setTrialStart] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [sub, trial] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.SUBSCRIPTION),
        AsyncStorage.getItem(STORAGE_KEYS.TRIAL_START),
      ]);
      if (sub) setSubscriptionTier(sub as SubscriptionTier);
      if (trial) setTrialStart(trial);
    } catch (e) {
      console.error('Failed to load premium data:', e);
    } finally {
      setIsLoading(false);
    }
  };

  const trialDaysRemaining = useMemo(() => {
    if (!trialStart) return TRIAL_DAYS;
    const start = new Date(trialStart);
    const now = new Date();
    const elapsed = Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return Math.max(0, TRIAL_DAYS - elapsed);
  }, [trialStart]);

  const isPremium = subscriptionTier !== 'free' || trialDaysRemaining > 0;

  const subscribe = useCallback(async (tier: SubscriptionTier) => {
    setSubscriptionTier(tier);
    await AsyncStorage.setItem(STORAGE_KEYS.SUBSCRIPTION, tier);
    if (!trialStart) {
      const now = new Date().toISOString();
      setTrialStart(now);
      await AsyncStorage.setItem(STORAGE_KEYS.TRIAL_START, now);
    }
  }, [trialStart]);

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

  const value = useMemo(() => ({
    isPremium,
    subscriptionTier,
    trialDaysRemaining,
    subscribe,
    restorePurchase,
    cancelSubscription,
    isLoading,
  }), [isPremium, subscriptionTier, trialDaysRemaining, subscribe, restorePurchase, cancelSubscription, isLoading]);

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
