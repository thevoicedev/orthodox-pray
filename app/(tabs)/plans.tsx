import React from 'react';
import { View, Text, FlatList, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Colors from '@/constants/colors';
import { PLANS } from '@/constants/data';
import { PlanCard } from '@/components/PlanCard';
import { useApp } from '@/contexts/AppContext';

export default function PlansScreen() {
  const insets = useSafeAreaInsets();
  const topInset = Platform.OS === 'web' ? 67 : insets.top;
  const { planProgress } = useApp();

  const activePlans = PLANS.filter(p => {
    const prog = planProgress[p.id];
    return prog && prog.completedDays.length < p.days;
  });

  const availablePlans = PLANS.filter(p => {
    const prog = planProgress[p.id];
    return !prog || prog.completedDays.length >= p.days;
  });

  return (
    <View style={[styles.container, { paddingTop: topInset }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Plans</Text>
      </View>
      <Text style={styles.subtitle}>
        Daily prayer programs to build consistency and deepen your life of prayer.
      </Text>

      <FlatList
        data={[...activePlans, ...availablePlans]}
        renderItem={({ item, index }) => (
          <View>
            {index === 0 && activePlans.length > 0 && (
              <Text style={styles.sectionLabel}>In Progress</Text>
            )}
            {index === activePlans.length && availablePlans.length > 0 && (
              <Text style={styles.sectionLabel}>
                {activePlans.length > 0 ? 'Browse Plans' : 'All Plans'}
              </Text>
            )}
            <PlanCard plan={item} />
          </View>
        )}
        keyExtractor={item => item.id}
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
  header: {
    paddingHorizontal: 20,
    marginTop: 12,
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
  sectionLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 10,
    marginTop: 4,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: Platform.OS === 'web' ? 34 : 100,
  },
});
