import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Platform, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import Colors from '@/constants/colors';
import { usePremium, SubscriptionTier } from '@/contexts/PremiumContext';

const FEATURES = [
  { icon: 'hands-pray', label: '100+ guided prayer sessions' },
  { icon: 'calendar-check', label: 'All prayer plans & journeys' },
  { icon: 'weather-night', label: 'Full sleep session library' },
  { icon: 'download', label: 'Offline downloads' },
  { icon: 'cross', label: 'Name commemorations' },
  { icon: 'fire', label: 'Streak tracking & stats' },
];

export default function PaywallScreen() {
  const insets = useSafeAreaInsets();
  const topInset = Platform.OS === 'web' ? 67 : insets.top;
  const { subscribe, restorePurchase, trialDaysRemaining, subscriptionTier } = usePremium();
  const [selectedPlan, setSelectedPlan] = useState<'yearly' | 'monthly'>('yearly');
  const [isRestoring, setIsRestoring] = useState(false);
  const [restoreResult, setRestoreResult] = useState<string | null>(null);

  const handleSubscribe = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    subscribe(selectedPlan as SubscriptionTier);
    router.back();
  };

  const handleRestore = async () => {
    setIsRestoring(true);
    setRestoreResult(null);
    const found = await restorePurchase();
    setIsRestoring(false);
    if (found) {
      setRestoreResult('Purchase restored successfully!');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setTimeout(() => router.back(), 1200);
    } else {
      setRestoreResult('No previous purchase found.');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }
  };

  return (
    <View style={[styles.container, { paddingTop: topInset }]}>
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Ionicons name="close" size={28} color={Colors.text} />
        </Pressable>
        <Pressable onPress={handleRestore} hitSlop={8} disabled={isRestoring}>
          {isRestoring ? (
            <ActivityIndicator size="small" color={Colors.textSecondary} />
          ) : (
            <Text style={styles.restoreText}>Restore</Text>
          )}
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.heroArea}>
          <LinearGradient
            colors={['#1A1F2E', '#242D3D']}
            style={styles.heroIcon}
          >
            <MaterialCommunityIcons name="cross-outline" size={56} color={Colors.primary} />
          </LinearGradient>
          <Text style={styles.heroTitle}>Hesychia Premium</Text>
          <Text style={styles.heroSubtitle}>
            Deepen your life of prayer with full access to all sessions, plans, and features.
          </Text>
        </View>

        <View style={styles.featuresSection}>
          {FEATURES.map((feature) => (
            <View key={feature.label} style={styles.featureRow}>
              <View style={styles.featureIconWrap}>
                <MaterialCommunityIcons name={feature.icon as any} size={20} color={Colors.primary} />
              </View>
              <Text style={styles.featureLabel}>{feature.label}</Text>
            </View>
          ))}
        </View>

        {trialDaysRemaining > 0 && subscriptionTier === 'free' && (
          <View style={styles.trialBanner}>
            <MaterialCommunityIcons name="gift-outline" size={20} color={Colors.primary} />
            <Text style={styles.trialText}>
              {trialDaysRemaining} days free trial remaining
            </Text>
          </View>
        )}

        <View style={styles.plansSection}>
          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setSelectedPlan('yearly');
            }}
            style={[styles.planCard, selectedPlan === 'yearly' && styles.planCardSelected]}
          >
            <View style={styles.planLeft}>
              <View style={[styles.radioOuter, selectedPlan === 'yearly' && styles.radioOuterSelected]}>
                {selectedPlan === 'yearly' && <View style={styles.radioInner} />}
              </View>
              <View>
                <View style={styles.planTitleRow}>
                  <Text style={[styles.planTitle, selectedPlan === 'yearly' && styles.planTitleSelected]}>Annual</Text>
                  <View style={styles.saveBadge}>
                    <Text style={styles.saveBadgeText}>SAVE 50%</Text>
                  </View>
                </View>
                <Text style={styles.planPrice}>$49.99/year</Text>
                <Text style={styles.planPerMonth}>$4.17/month</Text>
              </View>
            </View>
          </Pressable>

          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setSelectedPlan('monthly');
            }}
            style={[styles.planCard, selectedPlan === 'monthly' && styles.planCardSelected]}
          >
            <View style={styles.planLeft}>
              <View style={[styles.radioOuter, selectedPlan === 'monthly' && styles.radioOuterSelected]}>
                {selectedPlan === 'monthly' && <View style={styles.radioInner} />}
              </View>
              <View>
                <Text style={[styles.planTitle, selectedPlan === 'monthly' && styles.planTitleSelected]}>Monthly</Text>
                <Text style={styles.planPrice}>$7.99/month</Text>
              </View>
            </View>
          </Pressable>
        </View>

        {restoreResult && (
          <Text style={[styles.restoreResult, { color: restoreResult.includes('successfully') ? Colors.success : Colors.textSecondary }]}>
            {restoreResult}
          </Text>
        )}

        <Pressable onPress={handleSubscribe} style={({ pressed }) => [styles.subscribeButton, { opacity: pressed ? 0.9 : 1 }]}>
          <Text style={styles.subscribeButtonText}>
            {trialDaysRemaining > 0 && subscriptionTier === 'free' ? 'Start Free Trial' : 'Subscribe'}
          </Text>
        </Pressable>

        <Text style={styles.legalText}>
          Cancel anytime. {trialDaysRemaining > 0 && subscriptionTier === 'free' ? `Free for ${trialDaysRemaining} days, then ` : ''}
          {selectedPlan === 'yearly' ? '$49.99/year' : '$7.99/month'}.
          Subscription auto-renews unless cancelled at least 24 hours before the end of the current period.
        </Text>

        <View style={{ height: Platform.OS === 'web' ? 34 : 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  restoreText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 15,
    color: Colors.textSecondary,
  },
  scrollContent: {
    paddingHorizontal: 24,
  },
  heroArea: {
    alignItems: 'center',
    marginBottom: 28,
  },
  heroIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    borderWidth: 2,
    borderColor: Colors.primary + '40',
  },
  heroTitle: {
    fontFamily: 'CormorantGaramond_700Bold',
    fontSize: 32,
    color: Colors.text,
    marginBottom: 8,
  },
  heroSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 12,
  },
  featuresSection: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    gap: 14,
  },
  featureIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureLabel: {
    fontFamily: 'Inter_500Medium',
    fontSize: 15,
    color: Colors.text,
    flex: 1,
  },
  trialBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.accentSoft,
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.primary + '30',
  },
  trialText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: Colors.primary,
  },
  plansSection: {
    gap: 10,
    marginBottom: 20,
  },
  planCard: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 18,
    borderWidth: 2,
    borderColor: Colors.border,
  },
  planCardSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.accentSoft,
  },
  planLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: Colors.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterSelected: {
    borderColor: Colors.primary,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.primary,
  },
  planTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  planTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 17,
    color: Colors.text,
  },
  planTitleSelected: {
    color: Colors.primary,
  },
  saveBadge: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  saveBadgeText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 10,
    color: Colors.background,
    letterSpacing: 0.5,
  },
  planPrice: {
    fontFamily: 'Inter_500Medium',
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  planPerMonth: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 1,
  },
  restoreResult: {
    fontFamily: 'Inter_500Medium',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 12,
  },
  subscribeButton: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 12,
  },
  subscribeButtonText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 17,
    color: Colors.background,
  },
  legalText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 16,
  },
});
