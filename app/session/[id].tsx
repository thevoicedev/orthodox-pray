import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import Colors from '@/constants/colors';
import { getSessionById, SESSION_STEPS, isSessionFree } from '@/constants/data';
import { useApp } from '@/contexts/AppContext';
import { usePremium } from '@/contexts/PremiumContext';

export default function SessionDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const topInset = Platform.OS === 'web' ? 67 : insets.top;
  const session = getSessionById(id);
  const { isFavorite, toggleFavorite } = useApp();
  const { isPremium } = usePremium();
  const [selectedDuration, setSelectedDuration] = useState(session?.durations[1] || 5);

  const isFree = session ? isSessionFree(session.id) : false;
  const locked = !isFree && !isPremium;

  if (!session) {
    return (
      <View style={[styles.container, { paddingTop: topInset }]}>
        <Text style={styles.errorText}>Session not found</Text>
      </View>
    );
  }

  const fav = isFavorite(session.id);

  const handleStart = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (locked) {
      router.push('/paywall');
    } else {
      router.push({ pathname: '/player/[id]', params: { id: session.id, duration: String(selectedDuration) } });
    }
  };

  return (
    <View style={[styles.container, { paddingTop: topInset }]}>
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Ionicons name="close" size={28} color={Colors.text} />
        </Pressable>
        <Pressable onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          toggleFavorite(session.id);
        }} hitSlop={12}>
          <Ionicons name={fav ? "heart" : "heart-outline"} size={26} color={fav ? Colors.primary : Colors.textSecondary} />
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.iconArea}>
          <LinearGradient
            colors={['#1A1F2E', '#242D3D']}
            style={styles.iconCircle}
          >
            <MaterialCommunityIcons name="hands-pray" size={48} color={Colors.primary} />
          </LinearGradient>
        </View>

        <View style={styles.categoryRow}>
          <Text style={styles.category}>{session.category}</Text>
          {!isFree && (
            <View style={styles.proBadge}>
              <MaterialCommunityIcons name="crown" size={10} color={Colors.primary} />
              <Text style={styles.proBadgeText}>PRO</Text>
            </View>
          )}
        </View>
        <Text style={styles.title}>{session.title}</Text>
        <Text style={styles.description}>{session.description}</Text>

        <View style={styles.tagsRow}>
          {session.tags.map(tag => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionLabel}>Duration</Text>
        <View style={styles.durationRow}>
          {session.durations.map(d => (
            <Pressable
              key={d}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setSelectedDuration(d);
              }}
              style={[styles.durationOption, selectedDuration === d && styles.durationOptionActive]}
            >
              <Text style={[styles.durationOptionText, selectedDuration === d && styles.durationOptionTextActive]}>
                {d} min
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.sectionLabel}>Session Structure</Text>
        <View style={styles.stepsContainer}>
          {SESSION_STEPS.map((step, index) => (
            <View key={step.name} style={styles.stepRow}>
              <View style={styles.stepIndicator}>
                <View style={styles.stepDot} />
                {index < SESSION_STEPS.length - 1 && <View style={styles.stepLine} />}
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepName}>{step.name}</Text>
                <Text style={styles.stepDesc}>{step.description}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { paddingBottom: Platform.OS === 'web' ? 34 : Math.max(insets.bottom, 16) }]}>
        <Pressable onPress={handleStart} style={({ pressed }) => [styles.startButton, locked && styles.startButtonLocked, { opacity: pressed ? 0.9 : 1 }]}>
          {locked ? (
            <>
              <MaterialCommunityIcons name="lock" size={20} color={Colors.background} />
              <Text style={styles.startButtonText}>Unlock with Premium</Text>
            </>
          ) : (
            <>
              <Ionicons name="play" size={22} color={Colors.background} />
              <Text style={styles.startButtonText}>Begin Prayer ({selectedDuration} min)</Text>
            </>
          )}
        </Pressable>
      </View>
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
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 120,
  },
  iconArea: {
    alignItems: 'center',
    marginVertical: 20,
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 6,
  },
  category: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    color: Colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    textAlign: 'center',
  },
  proBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: Colors.accentSoft,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  proBadgeText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 9,
    color: Colors.primary,
    letterSpacing: 0.5,
  },
  title: {
    fontFamily: 'CormorantGaramond_700Bold',
    fontSize: 30,
    color: Colors.text,
    textAlign: 'center',
    lineHeight: 36,
    marginBottom: 12,
  },
  description: {
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 16,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 28,
  },
  tag: {
    backgroundColor: Colors.surface,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  tagText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: Colors.textMuted,
  },
  sectionLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 10,
  },
  durationRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 28,
  },
  durationOption: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: Colors.card,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  durationOptionActive: {
    backgroundColor: Colors.accentSoft,
    borderColor: Colors.primary,
  },
  durationOptionText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 15,
    color: Colors.textSecondary,
  },
  durationOptionTextActive: {
    color: Colors.primary,
  },
  stepsContainer: {
    marginBottom: 20,
  },
  stepRow: {
    flexDirection: 'row',
    minHeight: 56,
  },
  stepIndicator: {
    width: 24,
    alignItems: 'center',
  },
  stepDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary,
    marginTop: 4,
  },
  stepLine: {
    flex: 1,
    width: 2,
    backgroundColor: Colors.border,
    marginTop: 4,
  },
  stepContent: {
    flex: 1,
    paddingLeft: 12,
    paddingBottom: 16,
  },
  stepName: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 15,
    color: Colors.text,
    marginBottom: 2,
  },
  stepDesc: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
    paddingTop: 16,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    gap: 8,
  },
  startButtonLocked: {
    backgroundColor: Colors.primary + 'CC',
  },
  startButtonText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    color: Colors.background,
  },
  errorText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 100,
  },
});
