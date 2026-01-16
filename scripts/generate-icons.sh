#!/bin/bash

# Generate app icons for iOS and Android
# Requires ImageMagick (install with: brew install imagemagick)

SOURCE_ICON="resources/icon/icon-source.png"
IOS_DIR="ios/App/App/Assets.xcassets/AppIcon.appiconset"
ANDROID_DIR="android/app/src/main/res"

# Colors for the script
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${GREEN}Generating app icons...${NC}"

# Check if source icon exists
if [ ! -f "$SOURCE_ICON" ]; then
    echo -e "${RED}Error: Source icon not found at $SOURCE_ICON${NC}"
    echo "Please add your 1024x1024px icon-source.png file"
    exit 1
fi

# Create directories
mkdir -p "$IOS_DIR"
mkdir -p "$ANDROID_DIR/mipmap-hdpi"
mkdir -p "$ANDROID_DIR/mipmap-mdpi"
mkdir -p "$ANDROID_DIR/mipmap-xhdpi"
mkdir -p "$ANDROID_DIR/mipmap-xxhdpi"
mkdir -p "$ANDROID_DIR/mipmap-xxxhdpi"

# iOS Icons
echo "Generating iOS icons..."
convert "$SOURCE_ICON" -resize 20x20 "$IOS_DIR/icon-20.png"
convert "$SOURCE_ICON" -resize 40x40 "$IOS_DIR/icon-20@2x.png"
convert "$SOURCE_ICON" -resize 60x60 "$IOS_DIR/icon-20@3x.png"
convert "$SOURCE_ICON" -resize 29x29 "$IOS_DIR/icon-29.png"
convert "$SOURCE_ICON" -resize 58x58 "$IOS_DIR/icon-29@2x.png"
convert "$SOURCE_ICON" -resize 87x87 "$IOS_DIR/icon-29@3x.png"
convert "$SOURCE_ICON" -resize 40x40 "$IOS_DIR/icon-40.png"
convert "$SOURCE_ICON" -resize 80x80 "$IOS_DIR/icon-40@2x.png"
convert "$SOURCE_ICON" -resize 120x120 "$IOS_DIR/icon-40@3x.png"
convert "$SOURCE_ICON" -resize 60x60 "$IOS_DIR/icon-60.png"
convert "$SOURCE_ICON" -resize 120x120 "$IOS_DIR/icon-60@2x.png"
convert "$SOURCE_ICON" -resize 180x180 "$IOS_DIR/icon-60@3x.png"
convert "$SOURCE_ICON" -resize 76x76 "$IOS_DIR/icon-76.png"
convert "$SOURCE_ICON" -resize 152x152 "$IOS_DIR/icon-76@2x.png"
convert "$SOURCE_ICON" -resize 167x167 "$IOS_DIR/icon-83.5@2x.png"
convert "$SOURCE_ICON" -resize 1024x1024 "$IOS_DIR/icon-1024.png"

# Android Icons
echo "Generating Android icons..."
convert "$SOURCE_ICON" -resize 48x48 "$ANDROID_DIR/mipmap-mdpi/ic_launcher.png"
convert "$SOURCE_ICON" -resize 72x72 "$ANDROID_DIR/mipmap-hdpi/ic_launcher.png"
convert "$SOURCE_ICON" -resize 96x96 "$ANDROID_DIR/mipmap-xhdpi/ic_launcher.png"
convert "$SOURCE_ICON" -resize 144x144 "$ANDROID_DIR/mipmap-xxhdpi/ic_launcher.png"
convert "$SOURCE_ICON" -resize 192x192 "$ANDROID_DIR/mipmap-xxxhdpi/ic_launcher.png"

# Round icons for Android
convert "$SOURCE_ICON" -resize 48x48 "$ANDROID_DIR/mipmap-mdpi/ic_launcher_round.png"
convert "$SOURCE_ICON" -resize 72x72 "$ANDROID_DIR/mipmap-hdpi/ic_launcher_round.png"
convert "$SOURCE_ICON" -resize 96x96 "$ANDROID_DIR/mipmap-xhdpi/ic_launcher_round.png"
convert "$SOURCE_ICON" -resize 144x144 "$ANDROID_DIR/mipmap-xxhdpi/ic_launcher_round.png"
convert "$SOURCE_ICON" -resize 192x192 "$ANDROID_DIR/mipmap-xxxhdpi/ic_launcher_round.png"

# Foreground icons for adaptive icons
convert "$SOURCE_ICON" -resize 108x108 "$ANDROID_DIR/mipmap-mdpi/ic_launcher_foreground.png"
convert "$SOURCE_ICON" -resize 162x162 "$ANDROID_DIR/mipmap-hdpi/ic_launcher_foreground.png"
convert "$SOURCE_ICON" -resize 216x216 "$ANDROID_DIR/mipmap-xhdpi/ic_launcher_foreground.png"
convert "$SOURCE_ICON" -resize 324x324 "$ANDROID_DIR/mipmap-xxhdpi/ic_launcher_foreground.png"
convert "$SOURCE_ICON" -resize 432x432 "$ANDROID_DIR/mipmap-xxxhdpi/ic_launcher_foreground.png"

echo -e "${GREEN}✓ Icons generated successfully!${NC}"
echo ""
echo "iOS icons: $IOS_DIR"
echo "Android icons: $ANDROID_DIR"
