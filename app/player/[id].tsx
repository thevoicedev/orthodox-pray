import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View, Text, Pressable, StyleSheet, Platform, Animated } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import Colors from '@/constants/colors';
import { getSessionById, SESSION_STEPS, isSessionFree } from '@/constants/data';
import { useApp } from '@/contexts/AppContext';
import { usePremium } from '@/contexts/PremiumContext';

export default function PlayerScreen() {
  const { id, duration } = useLocalSearchParams<{ id: string; duration: string }>();
  const insets = useSafeAreaInsets();
  const topInset = Platform.OS === 'web' ? 67 : insets.top;
  const session = getSessionById(id);
  const { recordPrayer } = useApp();
  const { isPremium, incrementSessionCompleted, shouldShowPostSessionPaywall } = usePremium();
  const totalSeconds = (parseInt(duration || '5', 10)) * 60;

  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  useEffect(() => {
    if (isPlaying) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, { toValue: 1.08, duration: 2000, useNativeDriver: true }),
          Animated.timing(pulseAnim, { toValue: 1, duration: 2000, useNativeDriver: true }),
        ])
      ).start();
    } else {
      pulseAnim.stopAnimation();
      pulseAnim.setValue(1);
    }
  }, [isPlaying]);

  useEffect(() => {
    const stepDuration = totalSeconds / SESSION_STEPS.length;
    const newStep = Math.min(Math.floor(elapsed / stepDuration), SESSION_STEPS.length - 1);
    if (newStep !== currentStep) {
      setCurrentStep(newStep);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  }, [elapsed, totalSeconds, currentStep]);

  const togglePlay = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (isPlaying) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      intervalRef.current = setInterval(() => {
        setElapsed(prev => {
          if (prev + 1 >= totalSeconds) {
            if (intervalRef.current) clearInterval(intervalRef.current);
            setIsPlaying(false);
            setCompleted(true);
            if (session) {
              recordPrayer(session.id);
              if (!isPremium && isSessionFree(session.id)) {
                incrementSessionCompleted();
              }
            }
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            return totalSeconds;
          }
          return prev + 1;
        });
      }, 1000);
    }
  }, [isPlaying, totalSeconds, session, recordPrayer]);

  const handleClose = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    router.back();
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const progress = elapsed / totalSeconds;
  const remaining = totalSeconds - elapsed;

  if (!session) {
    return (
      <View style={[styles.container, { paddingTop: topInset }]}>
        <Text style={styles.errorText}>Session not found</Text>
      </View>
    );
  }

  if (completed) {
    return (
      <LinearGradient colors={['#0D1117', '#1A1F2E']} style={[styles.container, { paddingTop: topInset }]}>
        <View style={styles.completedContainer}>
          <View style={styles.completedIconWrap}>
            <MaterialCommunityIcons name="check-circle" size={72} color={Colors.primary} />
          </View>
          <Text style={styles.completedTitle}>Prayer Complete</Text>
          <Text style={styles.completedSubtitle}>
            Through the prayers of our Holy Fathers, Lord Jesus Christ our God, have mercy on us.
          </Text>
          <Text style={styles.completedDuration}>{duration} minutes</Text>

          {shouldShowPostSessionPaywall && (
            <View style={styles.postSessionUpsell}>
              <MaterialCommunityIcons name="crown" size={20} color={Colors.primary} />
              <Text style={styles.upsellText}>Unlock 100+ more guided prayers</Text>
              <Pressable
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  router.back();
                  setTimeout(() => router.push('/paywall'), 300);
                }}
                style={({ pressed }) => [styles.upsellButton, { opacity: pressed ? 0.9 : 1 }]}
              >
                <Text style={styles.upsellButtonText}>Try 7 Days Free</Text>
              </Pressable>
            </View>
          )}

          <Pressable onPress={handleClose} style={({ pressed }) => [styles.doneButton, { opacity: pressed ? 0.9 : 1 }]}>
            <Text style={styles.doneButtonText}>Amen</Text>
          </Pressable>
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={['#0D1117', '#141A24', '#1A1F2E']} style={[styles.container, { paddingTop: topInset }]}>
      <View style={styles.topBar}>
        <Pressable onPress={handleClose} hitSlop={12}>
          <Ionicons name="chevron-down" size={28} color={Colors.text} />
        </Pressable>
        <Text style={styles.topBarTitle} numberOfLines={1}>{session.category}</Text>
        <View style={{ width: 28 }} />
      </View>

      <View style={styles.content}>
        <Text style={styles.stepLabel}>{SESSION_STEPS[currentStep].name}</Text>
        <Text style={styles.stepDescription}>{SESSION_STEPS[currentStep].description}</Text>

        <View style={styles.timerArea}>
          <Animated.View style={[styles.timerCircle, { transform: [{ scale: pulseAnim }] }]}>
            <View style={styles.timerInner}>
              <Text style={styles.timerText}>{formatTime(remaining)}</Text>
              <Text style={styles.timerLabel}>remaining</Text>
            </View>
            <View style={styles.progressRing}>
              <View style={[styles.progressArc, { 
                borderColor: Colors.primary,
                borderTopColor: 'transparent',
                borderRightColor: progress > 0.25 ? Colors.primary : 'transparent',
                borderBottomColor: progress > 0.5 ? Colors.primary : 'transparent',
                borderLeftColor: progress > 0.75 ? Colors.primary : 'transparent',
                transform: [{ rotate: `${progress * 360}deg` }],
              }]} />
            </View>
          </Animated.View>
        </View>

        <Text style={styles.sessionTitle}>{session.title}</Text>

        <View style={styles.stepsIndicator}>
          {SESSION_STEPS.map((step, i) => (
            <View key={step.name} style={styles.stepDotRow}>
              <View style={[styles.stepDot, i <= currentStep && styles.stepDotActive]} />
              <Text style={[styles.stepDotLabel, i === currentStep && styles.stepDotLabelActive]}>
                {step.name}
              </Text>
            </View>
          ))}
        </View>
      </View>

      <View style={[styles.controls, { paddingBottom: Platform.OS === 'web' ? 34 : Math.max(insets.bottom, 20) }]}>
        <Pressable
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            setElapsed(Math.max(0, elapsed - 15));
          }}
          hitSlop={12}
        >
          <Ionicons name="play-back" size={28} color={Colors.textSecondary} />
        </Pressable>

        <Pressable onPress={togglePlay} style={({ pressed }) => [styles.playButton, { opacity: pressed ? 0.9 : 1 }]}>
          <Ionicons name={isPlaying ? "pause" : "play"} size={36} color={Colors.background} />
        </Pressable>

        <Pressable
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            setElapsed(Math.min(totalSeconds, elapsed + 15));
          }}
          hitSlop={12}
        >
          <Ionicons name="play-forward" size={28} color={Colors.textSecondary} />
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    fontSize: 14,
    color: Colors.textSecondary,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  stepLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    color: Colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: 8,
  },
  stepDescription: {
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
  },
  timerArea: {
    marginBottom: 32,
  },
  timerCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 3,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerInner: {
    alignItems: 'center',
  },
  timerText: {
    fontFamily: 'CormorantGaramond_700Bold',
    fontSize: 44,
    color: Colors.text,
  },
  timerLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: -4,
  },
  progressRing: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 100,
  },
  progressArc: {
    width: '100%',
    height: '100%',
    borderRadius: 100,
    borderWidth: 3,
    position: 'absolute',
  },
  sessionTitle: {
    fontFamily: 'CormorantGaramond_600SemiBold',
    fontSize: 22,
    color: Colors.text,
    textAlign: 'center',
    marginBottom: 24,
  },
  stepsIndicator: {
    flexDirection: 'row',
    gap: 16,
  },
  stepDotRow: {
    alignItems: 'center',
    gap: 4,
  },
  stepDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.border,
  },
  stepDotActive: {
    backgroundColor: Colors.primary,
  },
  stepDotLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    color: Colors.textMuted,
  },
  stepDotLabelActive: {
    color: Colors.primary,
    fontFamily: 'Inter_600SemiBold',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 40,
    paddingTop: 20,
  },
  playButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  completedIconWrap: {
    marginBottom: 20,
  },
  completedTitle: {
    fontFamily: 'CormorantGaramond_700Bold',
    fontSize: 32,
    color: Colors.text,
    marginBottom: 16,
  },
  completedSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 12,
  },
  completedDuration: {
    fontFamily: 'Inter_500Medium',
    fontSize: 14,
    color: Colors.textMuted,
    marginBottom: 32,
  },
  postSessionUpsell: {
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: Colors.primary + '25',
    width: '100%',
    gap: 10,
  },
  upsellText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 15,
    color: Colors.text,
    textAlign: 'center',
  },
  upsellButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 32,
    marginTop: 4,
  },
  upsellButtonText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 15,
    color: Colors.background,
  },
  doneButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 48,
    paddingVertical: 16,
    borderRadius: 14,
  },
  doneButtonText: {
    fontFamily: 'CormorantGaramond_700Bold',
    fontSize: 20,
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
