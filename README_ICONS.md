# ⚠️ IMPORTANT: App Icon Setup Required

## Before Building Your App

You **must** add your app icon before building for production. The app icon is required for:

- ✅ App Store submission
- ✅ Google Play submission  
- ✅ Home screen display
- ✅ App switcher
- ✅ Notifications

## Quick Start

1. **Create or obtain** a 1024x1024px PNG icon with your SavvyMum design
2. **Save it** as: `resources/icon/icon-source.png`
3. **Generate icons**:
   ```bash
   python3 scripts/generate-icons.py
   ```
4. **Sync**:
   ```bash
   npx cap sync
   ```

## Icon Design

Based on your description, your icon should include:
- Light beige background
- Wallet with money (left)
- Clipboard with checklist (right)
- Golden coin
- Bar chart
- Upward green arrow
- Sparkle effects
- "SavvyMum" text at bottom

See `ICON_SETUP.md` for detailed instructions.
