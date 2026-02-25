import React from 'react';
import { View, Text, FlatList, Pressable, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Colors from '@/constants/colors';
import { PLANS, getSessionById } from '@/constants/data';
import { useApp } from '@/contexts/AppContext';

export default function PlanDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const topInset = Platform.OS === 'web' ? 67 : insets.top;
  const plan = PLANS.find(p => p.id === id);
  const { getPlanProgress, startPlan, completePlanDay } = useApp();
  const progress = plan ? getPlanProgress(plan.id) : undefined;

  if (!plan) {
    return (
      <View style={[styles.container, { paddingTop: topInset }]}>
        <Text style={styles.errorText}>Plan not found</Text>
      </View>
    );
  }

  const completedDays = progress?.completedDays || [];
  const progressPercent = completedDays.length / plan.days;

  const handleStartPlan = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    startPlan(plan.id);
  };

  const handleDayPress = (dayIndex: number, sessionId: string) => {
    const session = getSessionById(sessionId);
    if (!session) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (!completedDays.includes(dayIndex)) {
      completePlanDay(plan.id, dayIndex);
    }
    router.push({ pathname: '/session/[id]', params: { id: sessionId } });
  };

  return (
    <View style={[styles.container, { paddingTop: topInset }]}>
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </Pressable>
        <Text style={styles.topBarTitle}>Plan Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <FlatList
        data={plan.daily_session_ids}
        ListHeaderComponent={
          <View style={styles.headerArea}>
            <Text style={styles.title}>{plan.title}</Text>
            <Text style={styles.description}>{plan.description}</Text>
            <View style={styles.metaRow}>
              <View style={styles.metaItem}>
                <MaterialCommunityIcons name="calendar-range" size={18} color={Colors.primary} />
                <Text style={styles.metaText}>{plan.days} days</Text>
              </View>
              <View style={styles.metaItem}>
                <MaterialCommunityIcons name="check-circle-outline" size={18} color={Colors.success} />
                <Text style={styles.metaText}>{completedDays.length} completed</Text>
              </View>
            </View>

            {progress && (
              <View style={styles.progressSection}>
                <View style={styles.progressBg}>
                  <View style={[styles.progressFill, { width: `${progressPercent * 100}%` }]} />
                </View>
                <Text style={styles.progressLabel}>{Math.round(progressPercent * 100)}% complete</Text>
              </View>
            )}

            {!progress && (
              <Pressable onPress={handleStartPlan} style={({ pressed }) => [styles.startBtn, { opacity: pressed ? 0.9 : 1 }]}>
                <Text style={styles.startBtnText}>Start This Plan</Text>
              </Pressable>
            )}

            <Text style={styles.daysTitle}>Daily Sessions</Text>
          </View>
        }
        renderItem={({ item: sessionId, index }) => {
          const session = getSessionById(sessionId);
          const isCompleted = completedDays.includes(index);
          const isCurrent = progress && index === (progress.currentDay - 1);
          return (
            <Pressable
              onPress={() => handleDayPress(index, sessionId)}
              style={({ pressed }) => [styles.dayCard, { opacity: pressed ? 0.85 : 1 }, isCurrent && styles.dayCardCurrent]}
            >
              <View style={[styles.dayNumber, isCompleted && styles.dayNumberCompleted]}>
                {isCompleted ? (
                  <Ionicons name="checkmark" size={16} color={Colors.background} />
                ) : (
                  <Text style={[styles.dayNumberText, isCompleted && styles.dayNumberTextCompleted]}>{index + 1}</Text>
                )}
              </View>
              <View style={styles.dayContent}>
                <Text style={styles.dayLabel}>Day {index + 1}</Text>
                <Text style={styles.daySession} numberOfLines={1}>
                  {session ? session.title : 'Session unavailable'}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
            </Pressable>
          );
        }}
        keyExtractor={(item, index) => `${item}-${index}`}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  topBarTitle: {
    fontFamily: 'Inter_500Medium',
    fontSize: 16,
    color: Colors.textSecondary,
  },
  headerArea: {
    marginBottom: 12,
  },
  title: {
    fontFamily: 'CormorantGaramond_700Bold',
    fontSize: 28,
    color: Colors.text,
    marginBottom: 8,
  },
  description: {
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    color: Colors.textSecondary,
    lineHeight: 22,
    marginBottom: 16,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 14,
    color: Colors.textSecondary,
  },
  progressSection: {
    marginBottom: 20,
  },
  progressBg: {
    height: 6,
    backgroundColor: Colors.surface,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 3,
  },
  progressLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 4,
  },
  startBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  startBtnText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    color: Colors.background,
  },
  daysTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  dayCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dayCardCurrent: {
    borderColor: Colors.primary,
    backgroundColor: Colors.accentSoft,
  },
  dayNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  dayNumberCompleted: {
    backgroundColor: Colors.success,
  },
  dayNumberText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: Colors.textSecondary,
  },
  dayNumberTextCompleted: {
    color: Colors.background,
  },
  dayContent: {
    flex: 1,
  },
  dayLabel: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    color: Colors.textMuted,
  },
  daySession: {
    fontFamily: 'Inter_500Medium',
    fontSize: 14,
    color: Colors.text,
    marginTop: 1,
  },
  errorText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 100,
  },
});
