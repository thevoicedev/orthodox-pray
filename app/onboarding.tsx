import React, { useState, useRef } from 'react';
import { View, Text, Pressable, StyleSheet, Platform, Dimensions, FlatList, Animated } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import Colors from '@/constants/colors';
import { usePremium } from '@/contexts/PremiumContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const SLIDES = [
  {
    icon: 'cross-outline' as const,
    title: 'Welcome to Molitva',
    subtitle: 'Rooted in Montenegro\u2019s Orthodox heritage \u2014 a place of stillness and prayer.',
    gradientColors: ['#0D1117', '#141A24'] as const,
  },
  {
    icon: 'hands-pray' as const,
    title: 'Guided Prayer Sessions',
    subtitle: 'Over 100 sessions rooted in the prayers of the Holy Fathers — from the Jesus Prayer to the Psalms.',
    gradientColors: ['#0D1117', '#1A1528'] as const,
  },
  {
    icon: 'calendar-check' as const,
    title: 'Prayer Plans & Journeys',
    subtitle: 'Build a daily rule of prayer with guided multi-day plans for every season of the Church year.',
    gradientColors: ['#0D1117', '#1A1F28'] as const,
  },
  {
    icon: 'weather-night' as const,
    title: 'Evening & Sleep Prayers',
    subtitle: 'End each day with Compline, evening prayers, and quiet meditations to prepare for restful sleep.',
    gradientColors: ['#070B14', '#0D1520'] as const,
  },
];

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const topInset = Platform.OS === 'web' ? 67 : insets.top;
  const bottomInset = Platform.OS === 'web' ? 34 : Math.max(insets.bottom, 20);
  const { completeOnboarding } = usePremium();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  const handleNext = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (currentIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
      setCurrentIndex(currentIndex + 1);
    } else {
      completeOnboarding();
      router.replace('/paywall');
    }
  };

  const handleSkip = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    completeOnboarding();
    router.replace('/paywall');
  };

  const renderSlide = ({ item, index }: { item: typeof SLIDES[0]; index: number }) => (
    <LinearGradient
      colors={[...item.gradientColors]}
      style={[styles.slide, { width: SCREEN_WIDTH }]}
    >
      <View style={styles.slideContent}>
        <View style={styles.iconContainer}>
          <View style={styles.iconGlow} />
          <MaterialCommunityIcons name={item.icon} size={80} color={Colors.primary} />
        </View>
        <Text style={styles.slideTitle}>{item.title}</Text>
        <Text style={styles.slideSubtitle}>{item.subtitle}</Text>
      </View>
    </LinearGradient>
  );

  const isLast = currentIndex === SLIDES.length - 1;

  return (
    <View style={[styles.container, { paddingTop: topInset }]}>
      <View style={styles.topBar}>
        <View style={{ width: 60 }} />
        <View style={styles.dots}>
          {SLIDES.map((_, i) => (
            <View key={i} style={[styles.dot, i === currentIndex && styles.dotActive]} />
          ))}
        </View>
        {!isLast ? (
          <Pressable onPress={handleSkip} hitSlop={12}>
            <Text style={styles.skipText}>Skip</Text>
          </Pressable>
        ) : (
          <View style={{ width: 60 }} />
        )}
      </View>

      <FlatList
        ref={flatListRef}
        data={SLIDES}
        renderItem={renderSlide}
        keyExtractor={(_, i) => String(i)}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        style={styles.flatList}
      />

      <View style={[styles.bottomArea, { paddingBottom: bottomInset }]}>
        <Pressable
          onPress={handleNext}
          style={({ pressed }) => [styles.nextButton, { opacity: pressed ? 0.9 : 1 }]}
        >
          <Text style={styles.nextButtonText}>
            {isLast ? 'Start Free Trial' : 'Continue'}
          </Text>
        </Pressable>

        {isLast && (
          <Pressable onPress={() => { completeOnboarding(); router.replace('/(tabs)'); }}>
            <Text style={styles.noThanksText}>Continue with limited access</Text>
          </Pressable>
        )}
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
    zIndex: 10,
  },
  skipText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 15,
    color: Colors.textSecondary,
    width: 60,
    textAlign: 'right',
  },
  dots: {
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.border,
  },
  dotActive: {
    backgroundColor: Colors.primary,
    width: 24,
  },
  flatList: {
    flex: 1,
  },
  slide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  slideContent: {
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  iconContainer: {
    width: 160,
    height: 160,
    borderRadius: 80,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
    borderWidth: 2,
    borderColor: Colors.primary + '25',
  },
  iconGlow: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.primary + '10',
  },
  slideTitle: {
    fontFamily: 'CormorantGaramond_700Bold',
    fontSize: 32,
    color: Colors.text,
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 38,
  },
  slideSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  bottomArea: {
    paddingHorizontal: 24,
    paddingTop: 16,
    gap: 16,
    alignItems: 'center',
  },
  nextButton: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    width: '100%',
  },
  nextButtonText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 17,
    color: Colors.background,
  },
  noThanksText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: Colors.textMuted,
    textDecorationLine: 'underline',
  },
});
