#!/usr/bin/env python3
"""
Generate app icons for iOS and Android from a source 1024x1024px icon
Requires Pillow: pip install Pillow
"""

import os
import sys
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    print("Error: Pillow is required. Install with: pip install Pillow")
    sys.exit(1)

# Paths
BASE_DIR = Path(__file__).parent.parent
SOURCE_ICON = BASE_DIR / "resources" / "icon" / "icon-source.png"
IOS_DIR = BASE_DIR / "ios" / "App" / "App" / "Assets.xcassets" / "AppIcon.appiconset"
ANDROID_DIR = BASE_DIR / "android" / "app" / "src" / "main" / "res"

# iOS icon sizes
IOS_SIZES = [
    (20, 1, "icon-20.png"),
    (20, 2, "icon-20@2x.png"),
    (20, 3, "icon-20@3x.png"),
    (29, 1, "icon-29.png"),
    (29, 2, "icon-29@2x.png"),
    (29, 3, "icon-29@3x.png"),
    (40, 1, "icon-40.png"),
    (40, 2, "icon-40@2x.png"),
    (40, 3, "icon-40@3x.png"),
    (60, 2, "icon-60.png"),
    (60, 2, "icon-60@2x.png"),
    (60, 3, "icon-60@3x.png"),
    (76, 1, "icon-76.png"),
    (76, 2, "icon-76@2x.png"),
    (83.5, 2, "icon-83.5@2x.png"),
    (1024, 1, "icon-1024.png"),
]

# Android icon sizes (mipmap directories)
ANDROID_SIZES = {
    "mipmap-mdpi": 48,
    "mipmap-hdpi": 72,
    "mipmap-xhdpi": 96,
    "mipmap-xxhdpi": 144,
    "mipmap-xxxhdpi": 192,
}

# Android foreground sizes (for adaptive icons)
ANDROID_FOREGROUND_SIZES = {
    "mipmap-mdpi": 108,
    "mipmap-hdpi": 162,
    "mipmap-xhdpi": 216,
    "mipmap-xxhdpi": 324,
    "mipmap-xxxhdpi": 432,
}


def generate_ios_icons(source_img):
    """Generate all iOS icon sizes"""
    print("Generating iOS icons...")
    IOS_DIR.mkdir(parents=True, exist_ok=True)
    
    for base_size, scale, filename in IOS_SIZES:
        size = int(base_size * scale)
        icon = source_img.resize((size, size), Image.Resampling.LANCZOS)
        output_path = IOS_DIR / filename
        icon.save(output_path, "PNG")
        print(f"  ✓ {filename} ({size}x{size})")


def generate_android_icons(source_img):
    """Generate all Android icon sizes"""
    print("Generating Android icons...")
    
    # Regular icons
    for mipmap_dir, size in ANDROID_SIZES.items():
        dir_path = ANDROID_DIR / mipmap_dir
        dir_path.mkdir(parents=True, exist_ok=True)
        
        # Regular icon
        icon = source_img.resize((size, size), Image.Resampling.LANCZOS)
        icon.save(dir_path / "ic_launcher.png", "PNG")
        print(f"  ✓ {mipmap_dir}/ic_launcher.png ({size}x{size})")
        
        # Round icon (same as regular for now)
        icon.save(dir_path / "ic_launcher_round.png", "PNG")
        print(f"  ✓ {mipmap_dir}/ic_launcher_round.png ({size}x{size})")
    
    # Foreground icons for adaptive icons
    for mipmap_dir, size in ANDROID_FOREGROUND_SIZES.items():
        dir_path = ANDROID_DIR / mipmap_dir
        icon = source_img.resize((size, size), Image.Resampling.LANCZOS)
        icon.save(dir_path / "ic_launcher_foreground.png", "PNG")
        print(f"  ✓ {mipmap_dir}/ic_launcher_foreground.png ({size}x{size})")


def main():
    print("=" * 50)
    print("SavvyMum App Icon Generator")
    print("=" * 50)
    print()
    
    # Check if source icon exists
    if not SOURCE_ICON.exists():
        print(f"❌ Error: Source icon not found at {SOURCE_ICON}")
        print()
        print("Please add your 1024x1024px icon as:")
        print(f"  {SOURCE_ICON}")
        print()
        print("The icon should be:")
        print("  - 1024x1024 pixels")
        print("  - PNG format")
        print("  - High quality")
        sys.exit(1)
    
    # Load source image
    try:
        source_img = Image.open(SOURCE_ICON)
        if source_img.size != (1024, 1024):
            print(f"⚠️  Warning: Source icon is {source_img.size}, expected (1024, 1024)")
            print("   Resizing to 1024x1024...")
            source_img = source_img.resize((1024, 1024), Image.Resampling.LANCZOS)
    except Exception as e:
        print(f"❌ Error loading source icon: {e}")
        sys.exit(1)
    
    print(f"✓ Source icon loaded: {SOURCE_ICON}")
    print()
    
    # Generate icons
    generate_ios_icons(source_img)
    print()
    generate_android_icons(source_img)
    print()
    
    print("=" * 50)
    print("✓ All icons generated successfully!")
    print("=" * 50)
    print()
    print("Next steps:")
    print("1. Run: npx cap sync")
    print("2. Build and test the app")
    print("3. Verify icons display correctly on device")


if __name__ == "__main__":
    main()
