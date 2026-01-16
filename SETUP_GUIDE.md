# SavvyMum Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
cd savvymum
npm install
```

### 2. Set Up Environment Variables
```bash
cp .env.example .env
```

Then edit `.env` and add:
- Your Supabase URL and anon key
- Your RevenueCat API key

### 3. Initialize Capacitor (iOS & Android)

**For iOS:**
```bash
npm run build
npx cap add ios
npx cap sync ios
npm run cap:ios  # Opens Xcode
```

**For Android:**
```bash
npm run build
npx cap add android
npx cap sync android
npm run cap:android  # Opens Android Studio
```

### 4. Set Up Supabase Database

1. Go to [supabase.com](https://supabase.com) and create a project
2. Go to SQL Editor
3. Copy and paste the SQL schema from `src/services/supabase.ts` (the commented SQL)
4. Run the SQL to create all tables

### 5. Set Up RevenueCat

1. Go to [revenuecat.com](https://revenuecat.com) and create a project
2. Create products:
   - Premium Monthly: $4.99/month
   - Premium Yearly: $39.99/year
3. Create an entitlement called "premium"
4. Link products to the entitlement
5. Get your API key and add it to `.env`

### 6. Add Sample Data (Optional)

You can add sample data through Supabase dashboard:
- Money tips
- Shopping swaps
- Meal plans
- Investment lessons

### 7. Run Development Server

```bash
npm run dev
```

### 8. Build and Test on Device

**iOS:**
```bash
npm run build
npm run cap:sync
npm run ios
```

**Android:**
```bash
npm run build
npm run cap:sync
npm run android
```

## Project Structure

```
savvymum/
├── src/
│   ├── pages/
│   │   ├── Home.tsx              # Main dashboard
│   │   ├── Tips/                 # Money-saving tips
│   │   ├── ShoppingSwaps/        # Shopping swap suggestions
│   │   ├── BatchCooking/         # Meal planning
│   │   ├── CostComparison/       # Price comparison tool
│   │   ├── Investment/            # Investment basics course
│   │   └── Profile/              # User profile & subscription
│   ├── services/
│   │   ├── supabase.ts           # Database & API calls
│   │   └── revenuecat.ts         # Monetization
│   └── types/
│       └── index.ts              # TypeScript types
├── android/                      # Android native project
├── ios/                          # iOS native project
└── dist/                         # Built web assets
```

## Features to Implement

### Week 1: Foundation
- [x] Project setup
- [ ] Supabase integration
- [ ] RevenueCat integration
- [ ] Basic navigation
- [ ] Home screen

### Week 2: Core Features
- [ ] Money tips feed (with premium gating)
- [ ] Shopping swaps database
- [ ] Cost comparison tool
- [ ] Basic batch cooking

### Week 3: Advanced Features
- [ ] Investment lessons with progress tracking
- [ ] Premium paywall
- [ ] User authentication
- [ ] Content management

### Week 4: Polish
- [ ] UI/UX refinement
- [ ] Testing on both platforms
- [ ] Demo video
- [ ] Documentation

## Monetization Setup

### Free Tier Features:
- Limited daily tips (3 per day)
- Basic shopping swaps
- Simple cost comparison
- Basic batch cooking ideas

### Premium Features:
- Unlimited tips
- Advanced shopping swap database
- Personalized meal plans
- Detailed cost comparisons
- Full investment course
- Home renovation calculator
- Priority support

## Tips for Success

1. **Content is Key**: Focus on high-quality, actionable tips
2. **UX for Busy Mums**: Make everything quick and easy to access
3. **Mobile-First**: Optimize for on-the-go usage
4. **Clear Value**: Make premium features obviously valuable
5. **Test Early**: Test on real iOS and Android devices

## Resources

- [Capacitor Docs](https://capacitorjs.com/docs)
- [Ionic React Docs](https://ionicframework.com/docs/react)
- [Supabase Docs](https://supabase.com/docs)
- [RevenueCat Docs](https://docs.revenuecat.com)
- [Rebecca Louise's Brief](https://shipyard.revenuecat.com)

Good luck! 🚀
