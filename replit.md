# Molitva - Orthodox Christian Prayer App

## Overview
A Hallow-like mobile prayer app rooted in Montenegro's Orthodox heritage. "Molitva" means "Prayer" in Montenegrin. Guided audio prayer sessions with plans, sleep content, and name commemorations. Uses Hallow-style monetization patterns.

## Architecture
- **Frontend**: Expo React Native with file-based routing (Expo Router)
- **Backend**: Express.js server (port 5000) for API and landing page
- **State Management**: React Context + AsyncStorage for local persistence
- **Styling**: Dark theme with gold accents inspired by Orthodox iconography

## Key Files
- `constants/data.ts` - All session and plan data (100+ sessions across 7 categories)
- `constants/colors.ts` - Theme colors (dark navy + gold accent palette)
- `contexts/AppContext.tsx` - App state: favorites, streaks, plan progress, commemorations
- `contexts/PremiumContext.tsx` - Premium subscription state with onboarding tracking
- `components/SessionCard.tsx` - Reusable session card with premium lock badges
- `components/PlanCard.tsx` - Reusable plan card with progress and premium gating

## App Structure (Tabs)
- **Home** - Quick pray, premium/trial banners, continue session, explore categories
- **Pray** - Browse all sessions with search, category filters, favorites
- **Sleep** - Evening/bedtime prayer sessions
- **Plans** - Multi-day prayer programs with daily tracking
- **Profile** - Subscription management, stats, streak toggle, commemorations

## Routes
- `/(tabs)/` - Main tab navigation
- `/onboarding` - First-launch onboarding flow (4 slides → paywall)
- `/session/[id]` - Session detail (modal) with premium gating
- `/player/[id]` - Prayer player (fullscreen modal) with post-session upsell
- `/category/[name]` - Category listing
- `/plan/[id]` - Plan detail with daily sessions
- `/paywall` - Full-screen premium paywall (Hallow-style)

## Monetization (Hallow-Style Freemium)
- **Onboarding funnel**: 4-slide intro → paywall on first launch
- **Free sessions**: bb01-bb05, jp01-jp02, jp07, ps01-ps02, sl01-sl02, ps16-ps17, rh01, fs01
- **Free plan**: 7-day Beginner; Premium plans: 30-day Jesus Prayer, 21-day Lent, 10-night Sleep
- **Subscription tiers**: free → trial (7 days) → monthly ($7.99) / yearly ($49.99)
- **Trial flow**: "Start 7-Day Free Trial" CTA, 3-step breakdown (Today/Day 5/Day 7)
- **Post-session paywall**: Upsell nudge every 2 completed free sessions
- **Trial countdown**: Banner on home screen showing days remaining
- **Profile management**: Subscribe/cancel/convert from trial
- **Paywall features**: Testimonials, feature checklist, plan selection, "No thanks" dismiss
- **Gating**: Locked sessions show PRO badge + lock icon, redirect to paywall
- **Mocked**: Subscription flows use AsyncStorage (ready for RevenueCat integration)

## Session Categories
1. Beginner Basics (20 sessions)
2. Jesus Prayer (25 sessions)
3. Psalms as Prayer (15 sessions)
4. Peace & Strength (15 sessions)
5. Repentance & Healing (15 sessions)
6. Feasts & Seasons (10 sessions)
7. Sleep (10 sessions)

## Plans
- 7 Days: Beginner Orthodox Prayer (free)
- 30 Days: The Jesus Prayer (premium)
- 21 Days: Great Lent Starter Journey (premium)
- 10 Nights: Peaceful Sleep (premium)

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
