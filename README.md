# 💰 SavvyMum

> **Money Confidence for Busy Mums** - A mobile app helping mothers achieve financial independence through practical money-saving tips, smart shopping strategies, and approachable investment education.

[![Capacitor](https://img.shields.io/badge/Capacitor-7.0-blue.svg)](https://capacitorjs.com)
[![React](https://img.shields.io/badge/React-18.2-blue.svg)](https://reactjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org)
[![Ionic](https://img.shields.io/badge/Ionic-8.6-purple.svg)](https://ionicframework.com)

---

## 📱 Overview

**SavvyMum** is a cross-platform mobile application built for the [RevenueCat Shipyard Creator Contest](https://shipyard.revenuecat.com), specifically designed for **Rebecca Louise's** community of busy mums seeking financial independence.

The app provides practical, actionable financial guidance that fits into a busy mum's schedule, covering everything from everyday money-saving tips to beginner-friendly investment education.

### 🎯 Problem Statement

Busy mums often struggle with:
- **Limited time** to research money-saving strategies
- **Overwhelming** financial advice that's hard to digest
- **Lack of practical** guidance tailored to their lifestyle
- **Need for financial independence** without complexity

### ✨ Solution

SavvyMum delivers:
- **Quick, actionable tips** that save money immediately
- **Shopping swaps** to find cheaper alternatives
- **Batch cooking guides** to reduce food costs
- **Cost comparison tools** for smart shopping
- **Simple investment education** that's not intimidating
- **Premium content** for advanced strategies

---

## 🚀 Features

### Free Tier
- ✅ Daily money-saving tips (limited)
- ✅ Basic shopping swap suggestions
- ✅ Simple cost comparison tool
- ✅ Basic batch cooking meal plans
- ✅ First investment lesson

### Premium ($4.99/month or $39.99/year)
- 🎯 **Unlimited** money-saving tips
- 🎯 **Advanced** shopping swap database
- 🎯 **Personalized** batch cooking meal plans
- 🎯 **Detailed** cost comparison analytics
- 🎯 **Complete** investment basics course
- 🎯 **Home renovation** savings calculator
- 🎯 **Priority** support
- 🎯 **Exclusive** content from Rebecca Louise

---

## 🛠️ Tech Stack

### Frontend
- **React 18.2** - UI framework
- **TypeScript 5.3** - Type safety
- **Ionic React 8.6** - Mobile UI components
- **Vite 5.0** - Build tool

### Mobile
- **Capacitor 7.0** - Cross-platform native runtime
- **iOS 14+** support
- **Android** support

### Backend & Services
- **Supabase** - Database & authentication
- **RevenueCat** - Subscription management & monetization

### Development
- **CocoaPods** - iOS dependency management
- **Gradle** - Android build system

---

## 📋 Prerequisites

Before you begin, ensure you have:

- **Node.js** 18+ and npm
- **Xcode** 14+ (for iOS development)
- **Android Studio** (for Android development)
- **CocoaPods** (for iOS dependencies)
- **Supabase account** (optional - app works with mock data)
- **RevenueCat account** (optional - for monetization)

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone <repository-url>
cd savvymum
npm install
```

### 2. Environment Setup

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Add your credentials (optional - app works without them):

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_REVENUECAT_API_KEY=your_revenuecat_api_key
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
# Add iOS platform
npx cap add ios

# Sync and open in Xcode
npm run cap:ios
```

Then in Xcode:
1. Select your target device/simulator
2. Build and run (⌘R)

### 5. Android Setup

```bash
# Add Android platform
npx cap add android

# Sync and open in Android Studio
npm run cap:android
```

---

## 📁 Project Structure

```
savvymum/
├── src/
│   ├── pages/              # App screens
│   │   ├── Home.tsx        # Main dashboard
│   │   ├── Tips/           # Money-saving tips
│   │   ├── ShoppingSwaps/  # Shopping alternatives
│   │   ├── BatchCooking/   # Meal planning
│   │   ├── CostComparison/ # Price comparison
│   │   ├── Investment/     # Investment education
│   │   └── Profile/        # User profile & subscription
│   ├── services/           # Business logic
│   │   ├── supabase.ts     # Database & API
│   │   └── revenuecat.ts   # Monetization
│   ├── types/              # TypeScript definitions
│   └── App.tsx             # Root component
├── ios/                    # iOS native project
├── android/                # Android native project
├── dist/                   # Built web assets
└── capacitor.config.ts     # Capacitor configuration
```

---

## 🗄️ Database Schema

The app uses Supabase for data storage. See `src/services/supabase.ts` for the complete SQL schema.

### Key Tables
- `money_tips` - Money-saving tips and advice
- `shopping_swaps` - Product alternatives database
- `meal_plans` - Batch cooking recipes
- `cost_comparisons` - Price comparison data
- `investment_lessons` - Educational content
- `user_progress` - User learning progress

---

## 💳 Monetization

### RevenueCat Integration

The app uses RevenueCat for subscription management:

1. **Create products** in RevenueCat dashboard:
   - Premium Monthly: $4.99/month
   - Premium Yearly: $39.99/year

2. **Create entitlement**: `premium`

3. **Link products** to the entitlement

4. **Add API key** to `.env`

### Subscription Flow

- Free users see limited content
- Premium content is gated
- In-app purchase flow via RevenueCat
- Restore purchases functionality

---

## 🧪 Development

### Available Scripts

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run sync         # Sync web assets to native
npm run ios          # Run on iOS
npm run android      # Run on Android
npm run cap:ios      # Open iOS in Xcode
npm run cap:android  # Open Android in Android Studio
```

### Mock Data

The app includes mock data for development. When Supabase credentials are not configured, the app automatically uses mock data, allowing you to:

- Test all features without backend setup
- Develop offline
- Demo the app without dependencies

---

## 🎨 Design Philosophy

- **Mobile-first**: Optimized for on-the-go usage
- **Time-efficient**: Quick access to actionable tips
- **Non-intimidating**: Simple, approachable financial guidance
- **Beautiful UI**: Modern, clean interface using Ionic components
- **Accessible**: Easy navigation for busy users

---

## 📱 Platform Support

| Platform | Version | Status |
|----------|---------|--------|
| iOS      | 14.0+   | ✅ Supported |
| Android  | API 21+ | ✅ Supported |

---

## 🔒 Security & Privacy

- **Row Level Security (RLS)** enabled in Supabase
- **User authentication** via Supabase Auth
- **Secure API keys** via environment variables
- **No data collection** without user consent
- **GDPR compliant** data handling

---

## 🚧 Roadmap

### Phase 1 (Current)
- [x] Core app structure
- [x] Money-saving tips
- [x] Shopping swaps
- [x] Batch cooking
- [x] Cost comparison
- [x] Investment basics
- [x] RevenueCat integration

### Phase 2 (Future)
- [ ] User authentication
- [ ] Social sharing features
- [ ] Push notifications
- [ ] Advanced analytics
- [ ] Community features
- [ ] Home renovation calculator

---

## 🤝 Contributing

This project is built for the RevenueCat Shipyard Creator Contest. For questions or issues:

1. Check the [Setup Guide](./SETUP_GUIDE.md)
2. Review [Capacitor Docs](https://capacitorjs.com/docs)
3. Check [Ionic Docs](https://ionicframework.com/docs)

---

## 📄 License

This project is created for the RevenueCat Shipyard Creator Contest. All rights reserved.

---

## 🙏 Acknowledgments

- **Rebecca Louise** - For the inspiring brief and community focus
- **RevenueCat** - For the hackathon platform and monetization tools
- **Ionic Team** - For the amazing mobile framework
- **Capacitor Team** - For seamless cross-platform development

---

## 📞 Support

For issues or questions:
- Check the [Setup Guide](./SETUP_GUIDE.md)
- Review the [Capacitor documentation](https://capacitorjs.com/docs)
- Visit the [RevenueCat Shipyard website](https://shipyard.revenuecat.com)

---

## 🏆 Hackathon Submission

**Contest**: RevenueCat Shipyard Creator Contest  
**Creator Brief**: Rebecca Louise - Money Confidence for Busy Mums  
**Submission Date**: February 12, 2026  
**Platform**: iOS & Android

---

<div align="center">

**Built with ❤️ for busy mums everywhere**

[⬆ Back to Top](#-savvymum)

</div>
