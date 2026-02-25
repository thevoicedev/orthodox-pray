import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Platform, ActivityIndicator, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import Colors from '@/constants/colors';
import { usePremium, SubscriptionTier } from '@/contexts/PremiumContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const FEATURES = [
  { icon: 'hands-pray', label: '100+ guided prayer sessions' },
  { icon: 'calendar-check', label: 'All prayer plans & journeys' },
  { icon: 'weather-night', label: 'Full sleep & evening library' },
  { icon: 'download', label: 'Offline downloads' },
  { icon: 'cross-outline', label: 'Unlimited commemorations' },
  { icon: 'fire', label: 'Streak tracking & insights' },
];

const TRIAL_STEPS = [
  { day: 'Today', desc: 'Get full access to everything' },
  { day: 'Day 5', desc: "We'll remind you before trial ends" },
  { day: 'Day 7', desc: 'Trial ends. Cancel anytime before.' },
];

const TESTIMONIALS = [
  {
    text: 'This app has transformed my prayer life. The Jesus Prayer sessions are exactly what I needed.',
    author: 'Michael K.',
    detail: 'Orthodox Christian, 6 months',
  },
  {
    text: "Finally, a prayer app that speaks our language. No mindfulness jargon — just the prayers of the Church.",
    author: 'Maria S.',
    detail: 'Catechumen, 3 months',
  },
];

export default function PaywallScreen() {
  const insets = useSafeAreaInsets();
  const topInset = Platform.OS === 'web' ? 67 : insets.top;
  const bottomInset = Platform.OS === 'web' ? 34 : Math.max(insets.bottom, 16);
  const { subscribe, startTrial, restorePurchase, isPremium, subscriptionTier } = usePremium();
  const [selectedPlan, setSelectedPlan] = useState<'yearly' | 'monthly'>('yearly');
  const [isRestoring, setIsRestoring] = useState(false);
  const [restoreResult, setRestoreResult] = useState<string | null>(null);

  const canTrial = subscriptionTier === 'free';

  const handleSubscribe = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    if (canTrial) {
      startTrial();
    } else {
      subscribe(selectedPlan as SubscriptionTier);
    }
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)');
    }
  };

  const handleRestore = async () => {
    setIsRestoring(true);
    setRestoreResult(null);
    const found = await restorePurchase();
    setIsRestoring(false);
    if (found) {
      setRestoreResult('Purchase restored!');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setTimeout(() => {
        if (router.canGoBack()) router.back();
        else router.replace('/(tabs)');
      }, 1200);
    } else {
      setRestoreResult('No previous purchase found.');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }
  };

  const handleDismiss = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)');
    }
  };

  return (
    <LinearGradient colors={['#0D1117', '#121825', '#1A1528']} style={styles.container}>
      <View style={[styles.topBar, { paddingTop: topInset + 4 }]}>
        <Pressable onPress={handleDismiss} hitSlop={12} style={styles.closeBtn}>
          <Ionicons name="close" size={24} color={Colors.textSecondary} />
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
          <View style={styles.heroIconOuter}>
            <LinearGradient
              colors={['#1A1F2E', '#242D3D']}
              style={styles.heroIcon}
            >
              <MaterialCommunityIcons name="cross-outline" size={52} color={Colors.primary} />
            </LinearGradient>
          </View>
          <Text style={styles.heroTitle}>Orthodox Prayer App Premium</Text>
          <Text style={styles.heroSubtitle}>
            Deepen your life of prayer with the full treasury of Orthodox prayer sessions.
          </Text>
        </View>

        {canTrial && (
          <View style={styles.trialStepsSection}>
            <Text style={styles.trialStepsTitle}>How your free trial works</Text>
            {TRIAL_STEPS.map((step, i) => (
              <View key={step.day} style={styles.trialStepRow}>
                <View style={styles.trialStepIndicator}>
                  <View style={[styles.trialStepDot, i === 0 && styles.trialStepDotFirst]} />
                  {i < TRIAL_STEPS.length - 1 && <View style={styles.trialStepLine} />}
                </View>
                <View style={styles.trialStepContent}>
                  <Text style={styles.trialStepDay}>{step.day}</Text>
                  <Text style={styles.trialStepDesc}>{step.desc}</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        <View style={styles.featuresSection}>
          <Text style={styles.featuresSectionTitle}>Everything included</Text>
          {FEATURES.map((feature) => (
            <View key={feature.label} style={styles.featureRow}>
              <View style={styles.featureCheck}>
                <Ionicons name="checkmark" size={16} color={Colors.primary} />
              </View>
              <Text style={styles.featureLabel}>{feature.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.plansSection}>
          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setSelectedPlan('yearly');
            }}
            style={[styles.planCard, selectedPlan === 'yearly' && styles.planCardSelected]}
          >
            {selectedPlan === 'yearly' && (
              <View style={styles.bestValueTag}>
                <Text style={styles.bestValueText}>BEST VALUE</Text>
              </View>
            )}
            <View style={styles.planCardInner}>
              <View style={styles.planLeft}>
                <View style={[styles.radioOuter, selectedPlan === 'yearly' && styles.radioOuterSelected]}>
                  {selectedPlan === 'yearly' && <View style={styles.radioInner} />}
                </View>
                <View style={{ flex: 1 }}>
                  <View style={styles.planTitleRow}>
                    <Text style={[styles.planTitle, selectedPlan === 'yearly' && styles.planTitleSelected]}>Annual</Text>
                    <View style={styles.saveBadge}>
                      <Text style={styles.saveBadgeText}>SAVE 48%</Text>
                    </View>
                  </View>
                  <Text style={styles.planBreakdown}>$4.17/month</Text>
                </View>
              </View>
              <View style={styles.planRight}>
                <Text style={[styles.planPrice, selectedPlan === 'yearly' && styles.planPriceSelected]}>$49.99</Text>
                <Text style={styles.planPeriod}>/year</Text>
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
            <View style={styles.planCardInner}>
              <View style={styles.planLeft}>
                <View style={[styles.radioOuter, selectedPlan === 'monthly' && styles.radioOuterSelected]}>
                  {selectedPlan === 'monthly' && <View style={styles.radioInner} />}
                </View>
                <View>
                  <Text style={[styles.planTitle, selectedPlan === 'monthly' && styles.planTitleSelected]}>Monthly</Text>
                </View>
              </View>
              <View style={styles.planRight}>
                <Text style={[styles.planPrice, selectedPlan === 'monthly' && styles.planPriceSelected]}>$7.99</Text>
                <Text style={styles.planPeriod}>/month</Text>
              </View>
            </View>
          </Pressable>
        </View>

        <View style={styles.testimonialSection}>
          {TESTIMONIALS.map((t, i) => (
            <View key={i} style={styles.testimonialCard}>
              <View style={styles.stars}>
                {[1,2,3,4,5].map(s => (
                  <Ionicons key={s} name="star" size={14} color={Colors.primary} />
                ))}
              </View>
              <Text style={styles.testimonialText}>"{t.text}"</Text>
              <Text style={styles.testimonialAuthor}>{t.author}</Text>
              <Text style={styles.testimonialDetail}>{t.detail}</Text>
            </View>
          ))}
        </View>

        {restoreResult && (
          <Text style={[styles.restoreResult, { color: restoreResult.includes('restored') ? Colors.success : Colors.textSecondary }]}>
            {restoreResult}
          </Text>
        )}

        <View style={{ height: 120 }} />
      </ScrollView>

      <LinearGradient
        colors={['transparent', '#0D1117CC', '#0D1117']}
        style={[styles.bottomGradient, { paddingBottom: bottomInset }]}
        pointerEvents="box-none"
      >
        <Pressable onPress={handleSubscribe} style={({ pressed }) => [styles.subscribeButton, { opacity: pressed ? 0.9 : 1 }]}>
          <Text style={styles.subscribeButtonText}>
            {canTrial ? 'Start 7-Day Free Trial' : 'Subscribe Now'}
          </Text>
        </Pressable>
        <Text style={styles.legalText}>
          {canTrial
            ? `Free for 7 days, then ${selectedPlan === 'yearly' ? '$49.99/year' : '$7.99/month'}. Cancel anytime.`
            : `${selectedPlan === 'yearly' ? '$49.99/year' : '$7.99/month'}. Cancel anytime. Auto-renews.`
          }
        </Text>
        <Pressable onPress={handleDismiss}>
          <Text style={styles.noThanksText}>No thanks</Text>
        </Pressable>
      </LinearGradient>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 8,
    zIndex: 10,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  restoreText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 14,
    color: Colors.textSecondary,
  },
  scrollContent: {
    paddingHorizontal: 24,
  },
  heroArea: {
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 8,
  },
  heroIconOuter: {
    marginBottom: 24,
  },
  heroIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.primary + '30',
  },
  heroTitle: {
    fontFamily: 'CormorantGaramond_700Bold',
    fontSize: 34,
    color: Colors.text,
    marginBottom: 10,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 8,
  },
  trialStepsSection: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: Colors.primary + '20',
  },
  trialStepsTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    color: Colors.text,
    marginBottom: 16,
  },
  trialStepRow: {
    flexDirection: 'row',
    minHeight: 48,
  },
  trialStepIndicator: {
    alignItems: 'center',
    width: 24,
    marginRight: 12,
  },
  trialStepDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.border,
    borderWidth: 2,
    borderColor: Colors.textMuted,
    marginTop: 2,
  },
  trialStepDotFirst: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  trialStepLine: {
    flex: 1,
    width: 2,
    backgroundColor: Colors.border,
    marginVertical: 4,
  },
  trialStepContent: {
    flex: 1,
    paddingBottom: 12,
  },
  trialStepDay: {
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
    color: Colors.text,
  },
  trialStepDesc: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  featuresSection: {
    marginBottom: 24,
  },
  featuresSectionTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    color: Colors.text,
    marginBottom: 14,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    gap: 12,
  },
  featureCheck: {
    width: 28,
    height: 28,
    borderRadius: 14,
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
  plansSection: {
    gap: 10,
    marginBottom: 24,
  },
  planCard: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  planCardSelected: {
    borderColor: Colors.primary,
  },
  bestValueTag: {
    backgroundColor: Colors.primary,
    paddingVertical: 4,
    alignItems: 'center',
  },
  bestValueText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 11,
    color: Colors.background,
    letterSpacing: 1,
  },
  planCardInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 18,
  },
  planLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 1,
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
    backgroundColor: Colors.primary + '25',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  saveBadgeText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 10,
    color: Colors.primary,
    letterSpacing: 0.5,
  },
  planBreakdown: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  planRight: {
    alignItems: 'flex-end',
  },
  planPrice: {
    fontFamily: 'Inter_700Bold',
    fontSize: 20,
    color: Colors.text,
  },
  planPriceSelected: {
    color: Colors.primary,
  },
  planPeriod: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: Colors.textMuted,
  },
  testimonialSection: {
    gap: 12,
    marginBottom: 16,
  },
  testimonialCard: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  stars: {
    flexDirection: 'row',
    gap: 2,
    marginBottom: 10,
  },
  testimonialText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: Colors.text,
    lineHeight: 20,
    fontStyle: 'italic',
    marginBottom: 10,
  },
  testimonialAuthor: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    color: Colors.text,
  },
  testimonialDetail: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 1,
  },
  restoreResult: {
    fontFamily: 'Inter_500Medium',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 12,
  },
  bottomGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
    paddingTop: 32,
    alignItems: 'center',
    gap: 8,
  },
  subscribeButton: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    width: '100%',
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
  noThanksText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: Colors.textMuted,
    textDecorationLine: 'underline',
    paddingVertical: 4,
  },
});
