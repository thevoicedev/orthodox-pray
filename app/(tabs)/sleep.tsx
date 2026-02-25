import React from 'react';
import { View, Text, FlatList, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Colors from '@/constants/colors';
import { getSleepSessions } from '@/constants/data';
import { SessionCard } from '@/components/SessionCard';

export default function SleepScreen() {
  const insets = useSafeAreaInsets();
  const topInset = Platform.OS === 'web' ? 67 : insets.top;
  const sleepSessions = getSleepSessions();

  return (
    <View style={[styles.container, { paddingTop: topInset }]}>
      <View style={styles.header}>
        <MaterialCommunityIcons name="weather-night" size={28} color={Colors.sleepAccent} />
        <Text style={styles.title}>Sleep</Text>
      </View>
      <Text style={styles.subtitle}>
        Evening prayers and bedtime sessions to help you rest in God's mercy.
      </Text>

      <FlatList
        data={sleepSessions}
        renderItem={({ item }) => (
          <View style={styles.sleepCard}>
            <SessionCard session={item} />
          </View>
        )}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <MaterialCommunityIcons name="moon-waning-crescent" size={48} color={Colors.textMuted} />
            <Text style={styles.emptyText}>Sleep sessions will appear here.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.sleepBackground,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 12,
    gap: 10,
  },
  title: {
    fontFamily: 'CormorantGaramond_700Bold',
    fontSize: 28,
    color: Colors.text,
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: Colors.textSecondary,
    paddingHorizontal: 20,
    marginTop: 4,
    marginBottom: 20,
    lineHeight: 20,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: Platform.OS === 'web' ? 34 : 100,
  },
  sleepCard: {
    opacity: 1,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
    gap: 12,
  },
  emptyText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: Colors.textSecondary,
  },
});
