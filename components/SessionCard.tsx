import React from 'react';
import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import Colors from '@/constants/colors';
import { Session } from '@/constants/data';
import { useApp } from '@/contexts/AppContext';

interface SessionCardProps {
  session: Session;
  compact?: boolean;
  showCategory?: boolean;
}

export function SessionCard({ session, compact, showCategory }: SessionCardProps) {
  const { isFavorite, toggleFavorite } = useApp();
  const fav = isFavorite(session.id);

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push({ pathname: '/session/[id]', params: { id: session.id } });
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
          <Text style={styles.compactTitle} numberOfLines={2}>{session.title}</Text>
          <Text style={styles.compactDesc} numberOfLines={1}>{session.description}</Text>
          <View style={styles.durationRow}>
            {session.durations.slice(0, 3).map(d => (
              <View key={d} style={styles.durationBadge}>
                <Text style={styles.durationText}>{d} min</Text>
              </View>
            ))}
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
          {showCategory && (
            <Text style={styles.categoryLabel}>{session.category}</Text>
          )}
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
        <Pressable onPress={handleFavorite} hitSlop={12} style={styles.favBtn}>
          <Ionicons
            name={fav ? "heart" : "heart-outline"}
            size={22}
            color={fav ? Colors.primary : Colors.textMuted}
          />
        </Pressable>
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
  categoryLabel: {
    fontFamily: 'Inter_500Medium',
    fontSize: 11,
    color: Colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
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
  favBtn: {
    alignSelf: 'flex-start',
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
  compactTitle: {
    fontFamily: 'CormorantGaramond_600SemiBold',
    fontSize: 17,
    color: Colors.text,
    lineHeight: 22,
  },
  compactDesc: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 16,
    marginBottom: 6,
  },
});
