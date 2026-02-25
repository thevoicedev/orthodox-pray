import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import Colors from '@/constants/colors';
import { Plan } from '@/constants/data';
import { useApp } from '@/contexts/AppContext';

interface PlanCardProps {
  plan: Plan;
  compact?: boolean;
}

export function PlanCard({ plan, compact }: PlanCardProps) {
  const { getPlanProgress } = useApp();
  const progress = getPlanProgress(plan.id);
  const completedDays = progress?.completedDays.length || 0;
  const progressPercent = completedDays / plan.days;

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push({ pathname: '/plan/[id]', params: { id: plan.id } });
  };

  const getIcon = (): string => {
    if (plan.tags.includes('beginner')) return 'candle';
    if (plan.tags.includes('jesus-prayer')) return 'hands-pray';
    if (plan.tags.includes('lent') || plan.tags.includes('seasonal')) return 'church';
    if (plan.tags.includes('sleep')) return 'weather-night';
    return 'book-open-variant';
  };

  const getColor = (): string => {
    if (plan.tags.includes('beginner')) return Colors.primary;
    if (plan.tags.includes('jesus-prayer')) return '#7C6AC4';
    if (plan.tags.includes('lent') || plan.tags.includes('seasonal')) return '#D29922';
    if (plan.tags.includes('sleep')) return Colors.sleepAccent;
    return Colors.primary;
  };

  if (compact) {
    return (
      <Pressable
        onPress={handlePress}
        style={({ pressed }) => [styles.compactCard, { opacity: pressed ? 0.85 : 1, borderLeftColor: getColor() }]}
      >
        <View style={styles.compactTop}>
          <MaterialCommunityIcons name={getIcon() as any} size={20} color={getColor()} />
          <Text style={styles.compactDays}>{plan.days} days</Text>
        </View>
        <Text style={styles.compactTitle} numberOfLines={2}>{plan.title}</Text>
        {progress && (
          <View style={styles.progressContainer}>
            <View style={styles.progressBg}>
              <View style={[styles.progressFill, { width: `${progressPercent * 100}%`, backgroundColor: getColor() }]} />
            </View>
            <Text style={styles.progressText}>{completedDays}/{plan.days}</Text>
          </View>
        )}
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [styles.card, { opacity: pressed ? 0.85 : 1 }]}
    >
      <View style={styles.header}>
        <View style={[styles.iconContainer, { backgroundColor: getColor() + '20' }]}>
          <MaterialCommunityIcons name={getIcon() as any} size={24} color={getColor()} />
        </View>
        <View style={styles.headerText}>
          <Text style={styles.title}>{plan.title}</Text>
          <Text style={styles.subtitle}>{plan.days} days</Text>
        </View>
        <MaterialCommunityIcons name="chevron-right" size={24} color={Colors.textMuted} />
      </View>
      <Text style={styles.description} numberOfLines={2}>{plan.description}</Text>
      {progress && (
        <View style={styles.progressContainer}>
          <View style={styles.progressBg}>
            <View style={[styles.progressFill, { width: `${progressPercent * 100}%`, backgroundColor: getColor() }]} />
          </View>
          <Text style={styles.progressText}>{completedDays} of {plan.days} completed</Text>
        </View>
      )}
      {!progress && (
        <View style={[styles.startBadge, { backgroundColor: getColor() + '20' }]}>
          <Text style={[styles.startText, { color: getColor() }]}>Start Plan</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontFamily: 'CormorantGaramond_600SemiBold',
    fontSize: 20,
    color: Colors.text,
    lineHeight: 24,
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  description: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
    marginBottom: 12,
  },
  progressContainer: {
    marginTop: 4,
  },
  progressBg: {
    height: 4,
    backgroundColor: Colors.surface,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  progressText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 4,
  },
  startBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  startText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
  },
  compactCard: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 14,
    width: 180,
    marginRight: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    borderLeftWidth: 3,
  },
  compactTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  compactDays: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    color: Colors.textMuted,
  },
  compactTitle: {
    fontFamily: 'CormorantGaramond_600SemiBold',
    fontSize: 16,
    color: Colors.text,
    lineHeight: 20,
  },
});
