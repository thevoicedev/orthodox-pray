import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import Colors from '@/constants/colors';
import { Session, isSessionFree } from '@/constants/data';
import { useApp } from '@/contexts/AppContext';
import { usePremium } from '@/contexts/PremiumContext';

interface SessionCardProps {
  session: Session;
  compact?: boolean;
  showCategory?: boolean;
}

export function SessionCard({ session, compact, showCategory }: SessionCardProps) {
  const { isFavorite, toggleFavorite } = useApp();
  const { isPremium } = usePremium();
  const fav = isFavorite(session.id);
  const isFree = isSessionFree(session.id);
  const locked = !isFree && !isPremium;

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (locked) {
      router.push('/paywall');
    } else {
      router.push({ pathname: '/session/[id]', params: { id: session.id } });
    }
  };

  const handleFavorite = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleFavorite(session.id);
  };

  if (compact) {
    return (
      <Pressable
        onPress={handlePress}
        style={({ pressed }) => [styles.compactCard, { opacity: pressed ? 0.8 : 1 }]}
        testID={`session-card-${session.id}`}
      >
        <View style={styles.compactContent}>
          <View style={styles.compactTitleRow}>
            <Text style={styles.compactTitle} numberOfLines={2}>{session.title}</Text>
            {locked && (
              <MaterialCommunityIcons name="lock" size={14} color={Colors.primary} />
            )}
          </View>
          <Text style={styles.compactDesc} numberOfLines={1}>{session.description}</Text>
          <View style={styles.bottomRow}>
            <View style={styles.durationRow}>
              {session.durations.slice(0, 2).map(d => (
                <View key={d} style={styles.durationBadge}>
                  <Text style={styles.durationText}>{d} min</Text>
                </View>
              ))}
            </View>
            {!isFree && (
              <View style={styles.premiumBadgeSmall}>
                <Text style={styles.premiumBadgeSmallText}>PRO</Text>
              </View>
            )}
          </View>
        </View>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [styles.card, { opacity: pressed ? 0.85 : 1 }]}
      testID={`session-card-${session.id}`}
    >
      <View style={styles.cardContent}>
        <View style={styles.textArea}>
          <View style={styles.titleRow}>
            {showCategory && (
              <Text style={styles.categoryLabel}>{session.category}</Text>
            )}
            {!isFree && (
              <View style={styles.premiumBadge}>
                <MaterialCommunityIcons name="crown" size={10} color={Colors.primary} />
                <Text style={styles.premiumBadgeText}>PRO</Text>
              </View>
            )}
          </View>
          <Text style={styles.title} numberOfLines={2}>{session.title}</Text>
          <Text style={styles.description} numberOfLines={2}>{session.description}</Text>
          <View style={styles.durationRow}>
            {session.durations.map(d => (
              <View key={d} style={styles.durationBadge}>
                <Text style={styles.durationText}>{d} min</Text>
              </View>
            ))}
          </View>
        </View>
        <View style={styles.rightCol}>
          {locked && (
            <MaterialCommunityIcons name="lock" size={18} color={Colors.primary} style={{ marginBottom: 8 }} />
          )}
          <Pressable onPress={handleFavorite} hitSlop={12} style={styles.favBtn}>
            <Ionicons
              name={fav ? "heart" : "heart-outline"}
              size={22}
              color={fav ? Colors.primary : Colors.textMuted}
            />
          </Pressable>
        </View>
      </View>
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
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  textArea: {
    flex: 1,
    marginRight: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 2,
  },
  categoryLabel: {
    fontFamily: 'Inter_500Medium',
    fontSize: 11,
    color: Colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: Colors.accentSoft,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  premiumBadgeText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 9,
    color: Colors.primary,
    letterSpacing: 0.5,
  },
  title: {
    fontFamily: 'CormorantGaramond_600SemiBold',
    fontSize: 20,
    color: Colors.text,
    marginBottom: 4,
    lineHeight: 26,
  },
  description: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
    marginBottom: 10,
  },
  durationRow: {
    flexDirection: 'row',
    gap: 6,
  },
  durationBadge: {
    backgroundColor: Colors.accentSoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  durationText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 11,
    color: Colors.primary,
  },
  rightCol: {
    alignItems: 'center',
  },
  favBtn: {
    padding: 4,
  },
  compactCard: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 14,
    width: 200,
    marginRight: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  compactContent: {
    gap: 4,
  },
  compactTitleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 4,
  },
  compactTitle: {
    fontFamily: 'CormorantGaramond_600SemiBold',
    fontSize: 17,
    color: Colors.text,
    lineHeight: 22,
    flex: 1,
  },
  compactDesc: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 16,
    marginBottom: 6,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  premiumBadgeSmall: {
    backgroundColor: Colors.accentSoft,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  premiumBadgeSmallText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 8,
    color: Colors.primary,
    letterSpacing: 0.5,
  },
});
