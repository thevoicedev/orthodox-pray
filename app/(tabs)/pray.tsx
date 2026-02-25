import React, { useState, useMemo } from 'react';
import { View, Text, FlatList, Pressable, TextInput, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import Colors from '@/constants/colors';
import { SESSIONS, CATEGORIES, searchSessions, getSessionsByCategory } from '@/constants/data';
import { SessionCard } from '@/components/SessionCard';
import { useApp } from '@/contexts/AppContext';

export default function PrayScreen() {
  const insets = useSafeAreaInsets();
  const topInset = Platform.OS === 'web' ? 67 : insets.top;
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [showFavorites, setShowFavorites] = useState(false);
  const { favorites } = useApp();

  const filteredSessions = useMemo(() => {
    if (showFavorites) {
      const favSessions = SESSIONS.filter(s => favorites.includes(s.id));
      if (search) return favSessions.filter(s =>
        s.title.toLowerCase().includes(search.toLowerCase()) ||
        s.description.toLowerCase().includes(search.toLowerCase())
      );
      return favSessions;
    }
    if (search) return searchSessions(search);
    if (activeCategory) return getSessionsByCategory(activeCategory);
    return SESSIONS;
  }, [search, activeCategory, showFavorites, favorites]);

  return (
    <View style={[styles.container, { paddingTop: topInset }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Pray</Text>
        <Pressable
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            setShowFavorites(!showFavorites);
            setActiveCategory(null);
          }}
          hitSlop={8}
        >
          <Ionicons
            name={showFavorites ? "heart" : "heart-outline"}
            size={24}
            color={showFavorites ? Colors.primary : Colors.textSecondary}
          />
        </Pressable>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={18} color={Colors.textMuted} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search prayers..."
          placeholderTextColor={Colors.textMuted}
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <Pressable onPress={() => setSearch('')} hitSlop={8}>
            <Ionicons name="close-circle" size={18} color={Colors.textMuted} />
          </Pressable>
        )}
      </View>

      {!showFavorites && !search && (
        <FlatList
          horizontal
          data={[{ id: 'all', name: 'All' }, ...CATEGORIES]}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setActiveCategory(item.id === 'all' ? null : item.name);
              }}
              style={[
                styles.categoryChip,
                (item.id === 'all' && !activeCategory) || activeCategory === item.name
                  ? styles.categoryChipActive
                  : null
              ]}
            >
              <Text style={[
                styles.categoryChipText,
                (item.id === 'all' && !activeCategory) || activeCategory === item.name
                  ? styles.categoryChipTextActive
                  : null
              ]}>{item.name}</Text>
            </Pressable>
          )}
          keyExtractor={item => item.id}
          showsHorizontalScrollIndicator={false}
          style={styles.categoryList}
          contentContainerStyle={styles.categoryListContent}
        />
      )}

      <FlatList
        data={filteredSessions}
        renderItem={({ item }) => <SessionCard session={item} showCategory={!activeCategory && !showFavorites} />}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name={showFavorites ? "heart-outline" : "search"} size={48} color={Colors.textMuted} />
            <Text style={styles.emptyTitle}>
              {showFavorites ? 'No Favorites Yet' : 'No Results'}
            </Text>
            <Text style={styles.emptyText}>
              {showFavorites
                ? 'Tap the heart icon on any session to save it here.'
                : 'Try a different search term.'}
            </Text>
          </View>
        }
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 12,
    marginBottom: 16,
  },
  title: {
    fontFamily: 'CormorantGaramond_700Bold',
    fontSize: 28,
    color: Colors.text,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 12,
    paddingHorizontal: 14,
    marginHorizontal: 20,
    marginBottom: 12,
    height: 44,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    color: Colors.text,
    height: '100%',
  },
  categoryList: {
    maxHeight: 40,
    marginBottom: 12,
  },
  categoryListContent: {
    paddingHorizontal: 20,
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  categoryChipActive: {
    backgroundColor: Colors.accentSoft,
    borderColor: Colors.primary,
  },
  categoryChipText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 13,
    color: Colors.textSecondary,
  },
  categoryChipTextActive: {
    color: Colors.primary,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: Platform.OS === 'web' ? 34 : 100,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
    gap: 8,
  },
  emptyTitle: {
    fontFamily: 'CormorantGaramond_600SemiBold',
    fontSize: 20,
    color: Colors.text,
    marginTop: 8,
  },
  emptyText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: 40,
  },
});
