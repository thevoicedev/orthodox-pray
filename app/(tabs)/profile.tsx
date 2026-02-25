import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, TextInput, StyleSheet, Platform, Alert, Switch } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Colors from '@/constants/colors';
import { useApp } from '@/contexts/AppContext';
import { usePremium } from '@/contexts/PremiumContext';
import { router } from 'expo-router';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const topInset = Platform.OS === 'web' ? 67 : insets.top;
  const {
    streakEnabled, toggleStreak, currentStreak, totalSessionsCompleted,
    healthNames, reposeNames, addHealthName, removeHealthName, addReposeName, removeReposeName, favorites,
  } = useApp();
  const { isPremium, subscriptionTier, trialDaysRemaining, cancelSubscription } = usePremium();
  const [newHealthName, setNewHealthName] = useState('');
  const [newReposeName, setNewReposeName] = useState('');

  const handleAddHealth = () => {
    const trimmed = newHealthName.trim();
    if (trimmed) {
      addHealthName(trimmed);
      setNewHealthName('');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  const handleAddRepose = () => {
    const trimmed = newReposeName.trim();
    if (trimmed) {
      addReposeName(trimmed);
      setNewReposeName('');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  const handleRemoveName = (name: string, type: 'health' | 'repose') => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (type === 'health') removeHealthName(name);
    else removeReposeName(name);
  };

  return (
    <View style={[styles.container, { paddingTop: topInset }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Profile</Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{totalSessionsCompleted}</Text>
            <Text style={styles.statLabel}>Sessions</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{currentStreak}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{favorites.length}</Text>
            <Text style={styles.statLabel}>Favorites</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Subscription</Text>
          {isPremium ? (
            <View style={styles.subscriptionCard}>
              <View style={styles.subscriptionHeader}>
                <MaterialCommunityIcons name="crown" size={22} color={Colors.primary} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.subscriptionTitle}>Orthodox Prayer App Premium</Text>
                  <Text style={styles.subscriptionDesc}>
                    {subscriptionTier === 'trial'
                      ? `Trial \u2022 ${trialDaysRemaining} days remaining`
                      : subscriptionTier === 'monthly'
                        ? 'Monthly \u2022 $7.99/month'
                        : 'Yearly \u2022 $49.99/year'}
                  </Text>
                </View>
              </View>
              {subscriptionTier === 'trial' && (
                <Pressable
                  onPress={() => router.push('/paywall')}
                  style={({ pressed }) => [styles.convertBtn, { opacity: pressed ? 0.9 : 1 }]}
                >
                  <Text style={styles.convertBtnText}>Subscribe Now</Text>
                </Pressable>
              )}
              {subscriptionTier !== 'free' && (
                <Pressable
                  onPress={() => {
                    Alert.alert(
                      'Cancel Subscription',
                      'Are you sure you want to cancel? You will lose access to premium content.',
                      [
                        { text: 'Keep', style: 'cancel' },
                        { text: 'Cancel', style: 'destructive', onPress: cancelSubscription },
                      ]
                    );
                  }}
                  style={styles.cancelBtn}
                >
                  <Text style={styles.cancelBtnText}>Cancel Subscription</Text>
                </Pressable>
              )}
            </View>
          ) : (
            <Pressable
              onPress={() => router.push('/paywall')}
              style={styles.upgradeBanner}
            >
              <MaterialCommunityIcons name="crown" size={20} color={Colors.primary} />
              <View style={{ flex: 1 }}>
                <Text style={styles.upgradeTitle}>Upgrade to Premium</Text>
                <Text style={styles.upgradeDesc}>Access all 100+ sessions and plans</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={Colors.primary} />
            </Pressable>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <MaterialCommunityIcons name="fire" size={22} color={Colors.primary} />
              <View>
                <Text style={styles.settingLabel}>Prayer Streak</Text>
                <Text style={styles.settingDesc}>Track consecutive days of prayer</Text>
              </View>
            </View>
            <Switch
              value={streakEnabled}
              onValueChange={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                toggleStreak();
              }}
              trackColor={{ false: Colors.surface, true: Colors.primary + '60' }}
              thumbColor={streakEnabled ? Colors.primary : Colors.textMuted}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Commemorations</Text>
          <Text style={styles.sectionDesc}>
            Add names for prayer. These will be remembered in your sessions.
          </Text>

          <View style={styles.nameSection}>
            <View style={styles.nameSectionHeader}>
              <MaterialCommunityIcons name="heart-pulse" size={18} color={Colors.success} />
              <Text style={styles.nameSectionTitle}>For Health</Text>
            </View>
            <View style={styles.nameInputRow}>
              <TextInput
                style={styles.nameInput}
                placeholder="Add a name..."
                placeholderTextColor={Colors.textMuted}
                value={newHealthName}
                onChangeText={setNewHealthName}
                onSubmitEditing={handleAddHealth}
                returnKeyType="done"
              />
              <Pressable onPress={handleAddHealth} style={styles.addBtn} hitSlop={8}>
                <Ionicons name="add" size={22} color={Colors.primary} />
              </Pressable>
            </View>
            {healthNames.map(name => (
              <View key={name} style={styles.nameTag}>
                <Text style={styles.nameText}>{name}</Text>
                <Pressable onPress={() => handleRemoveName(name, 'health')} hitSlop={8}>
                  <Ionicons name="close" size={16} color={Colors.textMuted} />
                </Pressable>
              </View>
            ))}
            {healthNames.length === 0 && (
              <Text style={styles.noNames}>No names added yet.</Text>
            )}
          </View>

          <View style={styles.nameSection}>
            <View style={styles.nameSectionHeader}>
              <MaterialCommunityIcons name="cross" size={18} color={Colors.textSecondary} />
              <Text style={styles.nameSectionTitle}>For Repose</Text>
            </View>
            <View style={styles.nameInputRow}>
              <TextInput
                style={styles.nameInput}
                placeholder="Add a name..."
                placeholderTextColor={Colors.textMuted}
                value={newReposeName}
                onChangeText={setNewReposeName}
                onSubmitEditing={handleAddRepose}
                returnKeyType="done"
              />
              <Pressable onPress={handleAddRepose} style={styles.addBtn} hitSlop={8}>
                <Ionicons name="add" size={22} color={Colors.primary} />
              </Pressable>
            </View>
            {reposeNames.map(name => (
              <View key={name} style={styles.nameTag}>
                <Text style={styles.nameText}>{name}</Text>
                <Pressable onPress={() => handleRemoveName(name, 'repose')} hitSlop={8}>
                  <Ionicons name="close" size={16} color={Colors.textMuted} />
                </Pressable>
              </View>
            ))}
            {reposeNames.length === 0 && (
              <Text style={styles.noNames}>No names added yet.</Text>
            )}
          </View>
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
  title: {
    fontFamily: 'CormorantGaramond_700Bold',
    fontSize: 28,
    color: Colors.text,
    marginTop: 12,
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statNumber: {
    fontFamily: 'CormorantGaramond_700Bold',
    fontSize: 28,
    color: Colors.primary,
  },
  statLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontFamily: 'CormorantGaramond_600SemiBold',
    fontSize: 22,
    color: Colors.text,
    marginBottom: 4,
  },
  sectionDesc: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
    marginBottom: 16,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 16,
    marginTop: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  settingLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 15,
    color: Colors.text,
  },
  settingDesc: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  nameSection: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  nameSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  nameSectionTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 15,
    color: Colors.text,
  },
  nameInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  nameInput: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: Colors.text,
    backgroundColor: Colors.surface,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  addBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: Colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameTag: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: Colors.surface,
    borderRadius: 8,
    marginBottom: 6,
  },
  nameText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: Colors.text,
  },
  noNames: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: Colors.textMuted,
    fontStyle: 'italic',
  },
  subscriptionCard: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.primary + '30',
  },
  subscriptionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  subscriptionTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    color: Colors.primary,
  },
  subscriptionDesc: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  convertBtn: {
    marginTop: 14,
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  convertBtnText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
    color: Colors.background,
  },
  cancelBtn: {
    marginTop: 10,
    paddingVertical: 8,
    alignItems: 'center',
  },
  cancelBtnText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 13,
    color: Colors.textMuted,
    textDecorationLine: 'underline',
  },
  upgradeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.primary + '30',
  },
  upgradeTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 15,
    color: Colors.primary,
  },
  upgradeDesc: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 1,
  },
});
