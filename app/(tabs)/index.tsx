import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, Platform, FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import Colors from '@/constants/colors';
import { SESSIONS, PLANS, CATEGORIES, getSessionById } from '@/constants/data';
import { useApp } from '@/contexts/AppContext';
import { usePremium } from '@/contexts/PremiumContext';
import { SessionCard } from '@/components/SessionCard';
import { PlanCard } from '@/components/PlanCard';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { lastPlayedSessionId, currentStreak, streakEnabled, totalSessionsCompleted, planProgress } = useApp();
  const { isPremium, trialDaysRemaining, subscriptionTier, hasSeenOnboarding, isLoading } = usePremium();
  const topInset = Platform.OS === 'web' ? 67 : insets.top;

  React.useEffect(() => {
    if (!isLoading && !hasSeenOnboarding) {
      router.replace('/onboarding');
    }
  }, [isLoading, hasSeenOnboarding]);

  const lastSession = lastPlayedSessionId ? getSessionById(lastPlayedSessionId) : null;
  const suggestedSession = SESSIONS[Math.floor(Math.random() * 5)];
  const activePlans = Object.values(planProgress).filter(p => {
    const plan = PLANS.find(pl => pl.id === p.planId);
    return plan && p.completedDays.length < plan.days;
  });

  const handleQuickPray = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push({ pathname: '/player/[id]', params: { id: 'jp01', duration: '5' } });
  };

  return (
    <View style={[styles.container, { paddingTop: topInset }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greeting}>Lord, have mercy</Text>
            <Text style={styles.subtitle}>Begin your prayer</Text>
          </View>
          {streakEnabled && currentStreak > 0 && (
            <View style={styles.streakBadge}>
              <MaterialCommunityIcons name="fire" size={18} color={Colors.primary} />
              <Text style={styles.streakText}>{currentStreak}</Text>
            </View>
          )}
        </View>

        <Pressable onPress={handleQuickPray} style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}>
          <LinearGradient
            colors={['#1A1F2E', '#242D3D']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.quickPrayCard}
          >
            <View style={styles.quickPrayIcon}>
              <MaterialCommunityIcons name="hands-pray" size={32} color={Colors.primary} />
            </View>
            <View style={styles.quickPrayText}>
              <Text style={styles.quickPrayTitle}>Pray Now</Text>
              <Text style={styles.quickPraySubtitle}>5-minute Jesus Prayer</Text>
            </View>
            <View style={styles.quickPrayArrow}>
              <Ionicons name="play" size={20} color={Colors.primary} />
            </View>
          </LinearGradient>
        </Pressable>

        {!isPremium && subscriptionTier === 'free' && (
          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push('/paywall');
            }}
            style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}
          >
            <LinearGradient
              colors={['#2A1F0A', '#1A1510']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.premiumBanner}
            >
              <View style={styles.premiumBannerLeft}>
                <MaterialCommunityIcons name="crown" size={22} color={Colors.primary} />
                <View>
                  <Text style={styles.premiumBannerTitle}>Try Premium Free</Text>
                  <Text style={styles.premiumBannerSub}>7 days free, then $49.99/year</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color={Colors.primary} />
            </LinearGradient>
          </Pressable>
        )}

        {subscriptionTier === 'trial' && trialDaysRemaining > 0 && (
          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push('/paywall');
            }}
            style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}
          >
            <View style={styles.trialBanner}>
              <MaterialCommunityIcons name="clock-outline" size={18} color={Colors.primary} />
              <Text style={styles.trialBannerText}>
                Trial: {trialDaysRemaining} {trialDaysRemaining === 1 ? 'day' : 'days'} remaining
              </Text>
              <Text style={styles.trialBannerAction}>Subscribe</Text>
            </View>
          </Pressable>
        )}

        {lastSession && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Continue</Text>
            <SessionCard session={lastSession} />
          </View>
        )}

        {activePlans.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Your Plans</Text>
            <FlatList
              horizontal
              data={activePlans.map(p => PLANS.find(pl => pl.id === p.planId)!).filter(Boolean)}
              renderItem={({ item }) => <PlanCard plan={item} compact />}
              keyExtractor={item => item.id}
              showsHorizontalScrollIndicator={false}
              scrollEnabled={activePlans.length > 1}
            />
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Explore</Text>
          <View style={styles.categoryGrid}>
            {CATEGORIES.map(cat => (
              <Pressable
                key={cat.id}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  router.push({ pathname: '/category/[name]', params: { name: cat.name } });
                }}
                style={({ pressed }) => [styles.categoryCard, { opacity: pressed ? 0.85 : 1 }]}
              >
                <View style={[styles.categoryIcon, { backgroundColor: cat.color + '20' }]}>
                  <MaterialCommunityIcons name={cat.icon as any} size={24} color={cat.color} />
                </View>
                <Text style={styles.categoryName} numberOfLines={1}>{cat.name}</Text>
                <Text style={styles.categoryCount}>{cat.sessionCount} sessions</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Suggested</Text>
          <FlatList
            horizontal
            data={SESSIONS.slice(0, 6)}
            renderItem={({ item }) => <SessionCard session={item} compact />}
            keyExtractor={item => item.id}
            showsHorizontalScrollIndicator={false}
            scrollEnabled={true}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Evening Rest</Text>
          <SessionCard session={SESSIONS.find(s => s.id === 'sl01')!} />
        </View>

        <View style={{ height: Platform.OS === 'web' ? 34 : 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 12,
  },
  greeting: {
    fontFamily: 'CormorantGaramond_700Bold',
    fontSize: 28,
    color: Colors.text,
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.accentSoft,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  streakText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    color: Colors.primary,
  },
  quickPrayCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  quickPrayIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: Colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  quickPrayText: {
    flex: 1,
  },
  quickPrayTitle: {
    fontFamily: 'CormorantGaramond_700Bold',
    fontSize: 24,
    color: Colors.text,
  },
  quickPraySubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  quickPrayArrow: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontFamily: 'CormorantGaramond_600SemiBold',
    fontSize: 22,
    color: Colors.text,
    marginBottom: 12,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  categoryCard: {
    width: '48%',
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  categoryName: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: Colors.text,
    marginBottom: 2,
  },
  categoryCount: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: Colors.textMuted,
  },
  premiumBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 14,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: Colors.primary + '30',
  },
  premiumBannerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  premiumBannerTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 15,
    color: Colors.primary,
  },
  premiumBannerSub: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  trialBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.accentSoft,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: Colors.primary + '25',
  },
  trialBannerText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 13,
    color: Colors.primary,
    flex: 1,
  },
  trialBannerAction: {
    fontFamily: 'Inter_700Bold',
    fontSize: 13,
    color: Colors.primary,
  },
});
