# Hesychia - Orthodox Christian Prayer App

## Overview
A Hallow-like mobile prayer app designed for Orthodox Christians. Guided audio prayer sessions with plans, sleep content, and name commemorations.

## Architecture
- **Frontend**: Expo React Native with file-based routing (Expo Router)
- **Backend**: Express.js server (port 5000) for API and landing page
- **State Management**: React Context + AsyncStorage for local persistence
- **Styling**: Dark theme with gold accents inspired by Orthodox iconography

## Key Files
- `constants/data.ts` - All session and plan data (100+ sessions across 6 categories)
- `constants/colors.ts` - Theme colors (dark navy + gold accent palette)
- `contexts/AppContext.tsx` - App state: favorites, streaks, plan progress, commemorations
- `components/SessionCard.tsx` - Reusable prayer session card
- `components/PlanCard.tsx` - Reusable plan card with progress

## App Structure (Tabs)
- **Home** - Quick pray, continue session, explore categories, suggested sessions
- **Pray** - Browse all sessions with search, category filters, favorites
- **Sleep** - Evening/bedtime prayer sessions
- **Plans** - Multi-day prayer programs with daily tracking
- **Profile** - Stats, streak toggle, name commemorations (health/repose)

## Routes
- `/(tabs)/` - Main tab navigation
- `/session/[id]` - Session detail (modal)
- `/player/[id]` - Prayer player (fullscreen modal)
- `/category/[name]` - Category listing
- `/plan/[id]` - Plan detail with daily sessions

## Session Categories
1. Beginner Basics (20 sessions)
2. Jesus Prayer (25 sessions)
3. Psalms as Prayer (15 sessions)
4. Peace & Strength (15 sessions)
5. Repentance & Healing (15 sessions)
6. Feasts & Seasons (10 sessions)
7. Sleep (10 sessions)

## Plans
- 7 Days: Beginner Orthodox Prayer
- 30 Days: The Jesus Prayer
- 21 Days: Great Lent Starter Journey
- 10 Nights: Peaceful Sleep

## Fonts
- Cormorant Garamond (headers) - elegant, Orthodox aesthetic
- Inter (body text) - clean readability

## Dependencies
- @expo-google-fonts/cormorant-garamond
- @expo-google-fonts/inter
- expo-crypto
- expo-haptics
- expo-linear-gradient
- @react-native-async-storage/async-storage
