# App Icon Setup Guide

## Quick Setup

### Option 1: Python Script (Recommended)

1. **Install Pillow** (if not already installed):
   ```bash
   pip install Pillow
   ```

2. **Add your source icon**:
   - Save your 1024x1024px app icon as `resources/icon/icon-source.png`
   - Based on your design: light beige background, wallet, clipboard, coin, chart, arrow, sparkles, "SavvyMum" text

3. **Generate all icon sizes**:
   ```bash
   python3 scripts/generate-icons.py
   ```

### Option 2: Online Tool

If you don't have Python/Pillow, use an online tool:

1. **Go to**: https://www.appicon.co/ or https://icon.kitchen/
2. **Upload** your 1024x1024px icon
3. **Download** the generated icons
4. **Place them** in the correct directories:
   - iOS: `ios/App/App/Assets.xcassets/AppIcon.appiconset/`
   - Android: `android/app/src/main/res/mipmap-*/`

### Option 3: Manual (ImageMagick)

```bash
chmod +x scripts/generate-icons.sh
./scripts/generate-icons.sh
```

Requires ImageMagick: `brew install imagemagick`

## Icon Requirements

### iOS Icons (All Required):
- **20x20** (@1x, @2x, @3x) = 20, 40, 60px
- **29x29** (@1x, @2x, @3x) = 29, 58, 87px  
- **40x40** (@1x, @2x, @3x) = 40, 80, 120px
- **60x60** (@2x, @3x) = 120, 180px
- **76x76** (@1x, @2x) = 76, 152px (iPad)
- **83.5x83.5** (@2x) = 167px (iPad Pro)
- **1024x1024** (App Store)

### Android Icons (All Required):
- **mdpi**: 48x48
- **hdpi**: 72x72
- **xhdpi**: 96x96
- **xxhdpi**: 144x144
- **xxxhdpi**: 192x192

Plus:
- Round icons (same sizes)
- Foreground icons for adaptive icons (108, 162, 216, 324, 432px)

## Icon Design Guidelines

Based on your app icon description, ensure:

✅ **Light beige background** fading to white  
✅ **Wallet with money** (left side)  
✅ **Clipboard with checklist** (right side)  
✅ **Golden coin** on clipboard  
✅ **Bar chart** showing growth  
✅ **Upward green arrow**  
✅ **Sparkle effects** (yellow stars)  
✅ **"SavvyMum" text** at bottom (dark green, bold)  

### Design Tips:
- **Contrast**: Icon must be recognizable at small sizes
- **Simplicity**: Avoid fine details that disappear at 20px
- **Colors**: Use vibrant but professional colors
- **Text**: Keep "SavvyMum" text readable at small sizes
- **Background**: Light beige/white works on both light and dark backgrounds

## After Generating Icons

1. **Sync Capacitor**:
   ```bash
   npx cap sync ios
   npx cap sync android
   ```

2. **Verify in Xcode**:
   - Open `ios/App/App.xcworkspace`
   - Check `Assets.xcassets > AppIcon`
   - All slots should be filled

3. **Verify in Android Studio**:
   - Open `android/` folder
   - Check `app/src/main/res/mipmap-*/`
   - All directories should have icons

4. **Test on Device**:
   - Build and run on actual device
   - Check home screen icon
   - Verify it appears correctly

## Troubleshooting

### Icon Not Showing
- ✅ Run `npx cap sync` after adding icons
- ✅ Check file names match exactly
- ✅ Verify icons are PNG format
- ✅ Ensure correct file sizes

### Wrong Size/Blurry
- ✅ Regenerate from 1024x1024 source
- ✅ Use high-quality source image
- ✅ Don't upscale small images

### Icon Missing on First Install
- ✅ Icons are included in app bundle
- ✅ Check `Info.plist` (iOS) and `AndroidManifest.xml` (Android)
- ✅ Rebuild app completely

### Icon Not Updating
- ✅ Delete app from device
- ✅ Clean build folder
- ✅ Rebuild and reinstall

## File Structure

```
savvymum/
├── resources/
│   └── icon/
│       └── icon-source.png (1024x1024 - YOUR ICON HERE)
├── ios/
│   └── App/
│       └── App/
│           └── Assets.xcassets/
│               └── AppIcon.appiconset/
│                   ├── Contents.json
│                   ├── icon-20.png
│                   ├── icon-20@2x.png
│                   └── ... (all iOS icons)
└── android/
    └── app/
        └── src/
            └── main/
                └── res/
                    ├── mipmap-mdpi/
                    │   ├── ic_launcher.png
                    │   └── ...
                    └── ... (all Android icons)
```

## Next Steps

1. ✅ Add your 1024x1024px icon to `resources/icon/icon-source.png`
2. ✅ Run the icon generation script
3. ✅ Sync Capacitor: `npx cap sync`
4. ✅ Build and test on device
5. ✅ Verify icon appears correctly on home screen

Your app icon will now display properly on first install and every time the app opens! 🎉
