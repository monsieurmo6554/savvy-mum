# SavvyMum

> **Money Confidence for Busy Mums** - A mobile app helping mothers achieve financial independence through practical money-saving tips, smart shopping strategies, and approachable investment education.

[![Capacitor](https://img.shields.io/badge/Capacitor-7.0-blue.svg)](https://capacitorjs.com)
[![React](https://img.shields.io/badge/React-18.2-blue.svg)](https://reactjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org)
[![Ionic](https://img.shields.io/badge/Ionic-8.6-purple.svg)](https://ionicframework.com)
[![RevenueCat](https://img.shields.io/badge/RevenueCat-8.0-green.svg)](https://revenuecat.com)

---

## Overview

**SavvyMum** is a cross-platform mobile application built for the [RevenueCat Shipyard Creator Contest](https://shipyard.revenuecat.com), specifically designed for **Rebecca Louise's** community of busy mums seeking financial independence.

The app provides practical, actionable financial guidance that fits into a busy mum's schedule, covering everything from everyday money-saving tips to beginner-friendly investment education.

### Problem Statement

Busy mums often struggle with:
- **Limited time** to research money-saving strategies
- **Overwhelming** financial advice that's hard to digest
- **Lack of practical** guidance tailored to their lifestyle
- **Need for financial independence** without complexity

### Solution

SavvyMum delivers:
- **Quick, actionable tips** that save money immediately
- **Shopping swaps** to find cheaper alternatives
- **Batch cooking guides** to reduce food costs
- **Cost comparison tools** for smart shopping
- **Simple investment education** that's not intimidating
- **Premium content** for advanced strategies

---

## Features

### Free Tier
- Daily money-saving tips (limited selection)
- Basic shopping swap suggestions (3 swaps)
- Simple batch cooking recipes (3 recipes)
- Save/bookmark functionality
- Weekly reflection check-ins
- Multi-currency support (GBP, USD, EUR)

### Premium (£4.99/month or £39.99/year)
- **Unlimited** money-saving tips (50+)
- **Full** shopping swap database (50+ swaps)
- **Complete** batch cooking meal plans (50+ recipes)
- **Investment basics** course
- **All future content** updates
- **Priority** support

---

## Tech Stack

### Frontend
- **React 18.2** - UI framework with functional components and hooks
- **TypeScript 5.3** - Type safety and enhanced developer experience
- **Ionic React 8.6** - Native-quality mobile UI components
- **Vite 5.0** - Fast build tool and dev server

### State Management
- **React Context API** - Global state for subscriptions, saved items, and user preferences
- **Local Storage** - Persistent data via Capacitor Preferences

### Mobile
- **Capacitor 7.0** - Cross-platform native runtime
- **iOS 14+** - Full support with safe area handling
- **Android API 21+** - Full support with Kotlin 1.9.22

### Capacitor Plugins
| Plugin | Version | Purpose |
|--------|---------|---------|
| @capacitor/app | 7.1.1 | App lifecycle management |
| @capacitor/haptics | 7.0.3 | Haptic feedback |
| @capacitor/keyboard | 7.0.4 | Keyboard handling |
| @capacitor/local-notifications | 7.0.4 | Local notifications |
| @capacitor/preferences | 7.0.3 | Persistent storage |
| @capacitor/push-notifications | 7.0.4 | Push notifications |
| @capacitor/splash-screen | 7.0.4 | Splash screen control |
| @capacitor/status-bar | 7.0.4 | Status bar styling |
| @revenuecat/purchases-capacitor | 8.0.0 | In-app purchases |

### Backend & Services
- **Supabase** - Database & authentication (optional)
- **RevenueCat** - Subscription management & monetization

### Development Tools
- **CocoaPods** - iOS dependency management
- **Gradle** - Android build system (JVM target 17)
- **Kotlin 1.9.22** - Android Kotlin support

---

## App Configuration

### Bundle Identifier
```
com.dealfusion.savvymum
```

### RevenueCat Configuration

| Setting | Value |
|---------|-------|
| Entitlement Identifier | `SavvyMum Pro` |
| Monthly Product ID | `savvymum_monthly` |
| Annual Product ID | `savvymum_annual` |
| Offering ID | `default` |

---

## Prerequisites

Before you begin, ensure you have:

- **Node.js** 18+ and npm
- **Xcode** 14+ (for iOS development)
- **Android Studio** (for Android development)
- **CocoaPods** (for iOS dependencies)
- **Java 17** (for Android - JVM target compatibility)
- **RevenueCat account** (for monetization)
- **Supabase account** (optional - app works with mock data)

---

## Quick Start

### 1. Clone & Install

```bash
git clone <repository-url>
cd savvymum
npm install
```

### 2. Environment Setup

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_REVENUECAT_IOS_API_KEY=your_revenuecat_ios_api_key
VITE_REVENUECAT_ANDROID_API_KEY=your_revenuecat_android_api_key
```

### 3. Development

```bash
# Start development server
npm run dev

# Build for production
npm run build
```

### 4. iOS Setup

```bash
# Build and sync to iOS
npm run build && npx cap sync ios

# Open in Xcode
npx cap open ios
```

In Xcode:
1. Select your target device/simulator
2. Ensure signing is configured
3. Build and run (Cmd+R)

### 5. Android Setup

```bash
# Build and sync to Android
npm run build && npx cap sync android

# Open in Android Studio
npx cap open android
```

In Android Studio:
1. Wait for Gradle sync to complete
2. Select your target device/emulator
3. Run the app

---

## Project Structure

```
savvymum/
├── src/
│   ├── components/           # Reusable components
│   │   ├── BottomNav.tsx     # Bottom navigation bar
│   │   ├── BottomNav.css
│   │   └── MotionPage.tsx    # Page transition animations
│   ├── contexts/             # React Context providers
│   │   └── AppContext.tsx    # Global app state (subscriptions, saved items)
│   ├── pages/                # App screens
│   │   ├── Home.tsx          # Main dashboard
│   │   ├── Home.css
│   │   ├── Onboarding/       # Onboarding flow
│   │   ├── Tips/             # Money-saving tips
│   │   ├── ShoppingSwaps/    # Shopping alternatives
│   │   ├── BatchCooking/     # Meal planning
│   │   ├── Saved/            # Saved/bookmarked items
│   │   ├── CostComparison/   # Price comparison
│   │   ├── Investment/       # Investment education
│   │   └── Profile/          # Premium subscription page
│   ├── services/             # Business logic
│   │   ├── supabase.ts       # Database & API
│   │   └── revenuecat.ts     # Monetization & subscriptions
│   ├── styles/               # Global styles
│   ├── utils/                # Utility functions
│   ├── App.tsx               # Root component with routing
│   ├── App.css
│   └── index.css             # Global CSS reset & utilities
├── ios/                      # iOS native project
│   └── App/
│       ├── App/
│       │   ├── Assets.xcassets/  # App icons & splash
│       │   └── Info.plist
│       └── Podfile
├── android/                  # Android native project
│   ├── app/
│   │   └── src/main/java/com/dealfusion/savvymum/
│   └── build.gradle
├── resources/                # Icon source files
├── dist/                     # Built web assets
├── capacitor.config.ts       # Capacitor configuration
├── vite.config.ts            # Vite build configuration
├── tsconfig.json             # TypeScript configuration
└── package.json
```

---

## Key Features Implementation

### Subscription State Management

The app uses React Context (`AppContext.tsx`) for global state:

```typescript
const { isPremium, refreshSubscription } = useApp();
```

- `isPremium` - Boolean indicating subscription status
- `refreshSubscription()` - Function to check/update subscription status
- Automatically checks status on app launch
- Updates immediately after successful purchase

### Save/Bookmark System

Users can save tips, swaps, and recipes:

```typescript
const { isItemSaved, saveItem, unsaveItem, getSavedCount } = useApp();
```

- Persisted via Capacitor Preferences
- Accessible from dedicated Saved page
- Badge counts shown throughout app

### Multi-Currency Support

Automatic currency detection and formatting:

```typescript
const { formatAmount, currencySymbol } = useApp();
// formatAmount(15) => "£15.00" or "$15.00" or "€15.00"
```

### Premium Content Gating

Content is locked/unlocked based on subscription:

```typescript
const isLocked = item.isPremium && !isPremium;
```

- Locked items show PRO badge
- Tapping locked items navigates to subscription page
- Premium users see all content unlocked

---

## RevenueCat Integration

### Setup in RevenueCat Dashboard

1. **Create App** with bundle ID `com.dealfusion.savvymum`

2. **Create Products**:
   - `savvymum_monthly` - £4.99/month subscription
   - `savvymum_annual` - £39.99/year subscription

3. **Create Entitlement**: `SavvyMum Pro`

4. **Create Offering**: `default` with both products

5. **Add API Keys** to your `.env` file

### Purchase Flow

```typescript
// Purchase
const success = await purchasePlan('yearly'); // or 'monthly'

// Restore
const restored = await restorePurchases();

// Check status
const isPremium = await checkSubscriptionStatus();
```

---

## Styling & Design

### Design System

- **Primary Color**: Orange (#F97316)
- **Success Color**: Teal (#14B8A6)
- **Font**: SF Pro Display (system font)
- **Border Radius**: 16px for cards
- **Shadows**: Subtle, layered shadows

### iOS Optimizations

- Safe area insets for notch/home indicator
- `touch-action: manipulation` for responsive taps
- Native-style bottom tab bar
- Smooth page transitions

### CSS Architecture

- Global styles in `index.css`
- Component-specific CSS files
- CSS custom properties for theming
- Responsive padding for bottom nav

---

## Development Commands

```bash
# Development
npm run dev              # Start dev server (http://localhost:5173)
npm run build            # Build for production
npm run preview          # Preview production build

# iOS
npm run build && npx cap sync ios    # Build and sync
npx cap open ios                      # Open Xcode

# Android
npm run build && npx cap sync android # Build and sync
npx cap open android                   # Open Android Studio

# General
npx cap sync            # Sync web assets to native projects
```

---

## Troubleshooting

### iOS Issues

**Double-tap required for buttons**
- Ensure buttons use `touch-action: manipulation`
- Check `index.css` for iOS tap handling fixes

**Content hidden behind bottom nav**
- Global padding applied via `ion-tabs ion-content::part(scroll)`

**RevenueCat products not loading**
- Verify bundle ID matches App Store Connect
- Check API key is correct
- Ensure products are approved in sandbox

### Android Issues

**Kotlin JVM target error**
- Ensure `build.gradle` has JVM target set to 17
- Run `./gradlew clean` and rebuild

**App crashes on launch**
- Verify `MainActivity.java` has correct package name
- Check for any missing dependencies

### RevenueCat Issues

**"Purchase did not complete"**
- Verify entitlement identifier matches (`SavvyMum Pro`)
- Check product IDs match dashboard
- Test with sandbox account

---

## Platform Support

| Platform | Version | Status |
|----------|---------|--------|
| iOS      | 14.0+   | Supported |
| Android  | API 21+ | Supported |

---

## Security & Privacy

- **Row Level Security (RLS)** enabled in Supabase
- **Secure API keys** via environment variables
- **Local storage** for user preferences
- **No tracking** without consent
- **GDPR compliant** data handling

---

## Roadmap

### Phase 1 (Complete)
- [x] Core app structure
- [x] Money-saving tips with detail modals
- [x] Shopping swaps with comparisons
- [x] Batch cooking recipes
- [x] Save/bookmark functionality
- [x] Multi-currency support
- [x] RevenueCat subscription integration
- [x] Premium content gating
- [x] Onboarding flow
- [x] iOS & Android deployment

### Phase 2 (Future)
- [ ] User authentication
- [ ] Push notifications for tips
- [ ] Social sharing features
- [ ] Community features
- [ ] Personalized recommendations
- [ ] Home renovation calculator

---

## Contributing

This project is built for the RevenueCat Shipyard Creator Contest.

For questions or issues:
1. Check this README
2. Review [Capacitor Docs](https://capacitorjs.com/docs)
3. Check [Ionic Docs](https://ionicframework.com/docs)
4. Check [RevenueCat Docs](https://docs.revenuecat.com)

---

## License

This project is created for the RevenueCat Shipyard Creator Contest. All rights reserved.

---

## Acknowledgments

- **Rebecca Louise** - For the inspiring brief and community focus
- **RevenueCat** - For the hackathon platform and monetization tools
- **Ionic Team** - For the amazing mobile framework
- **Capacitor Team** - For seamless cross-platform development

---

## Hackathon Submission

**Contest**: RevenueCat Shipyard Creator Contest
**Creator Brief**: Rebecca Louise - Money Confidence for Busy Mums
**Bundle ID**: com.dealfusion.savvymum
**Platform**: iOS & Android

---

<div align="center">

**Built with love for busy mums everywhere**

[Back to Top](#savvymum)

</div>
