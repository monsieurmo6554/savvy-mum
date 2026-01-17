#!/usr/bin/env python3
"""
Generate app icons and splash screens for iOS and Android from source images
Requires Pillow: pip install Pillow
"""

import os
import sys
from pathlib import Path

try:
    from PIL import Image, ImageDraw, ImageFont
except ImportError:
    print("Error: Pillow is required. Install with: pip install Pillow")
    sys.exit(1)

# Paths
BASE_DIR = Path(__file__).parent.parent
SOURCE_ICON = BASE_DIR / "resources" / "icon" / "icon-source.png"
IOS_DIR = BASE_DIR / "ios" / "App" / "App" / "Assets.xcassets" / "AppIcon.appiconset"
IOS_SPLASH_DIR = BASE_DIR / "ios" / "App" / "App" / "Assets.xcassets" / "Splash.imageset"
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

# iOS splash screen sizes (2732x2732 base)
IOS_SPLASH_SIZES = [
    (2732, 1, "splash-2732x2732.png"),
    (2732, 2, "splash-2732x2732-1.png"),
    (2732, 3, "splash-2732x2732-2.png"),
]

# Android splash screen sizes (portrait)
ANDROID_SPLASH_PORTRAIT = {
    "drawable-port-mdpi": (320, 480),
    "drawable-port-hdpi": (480, 800),
    "drawable-port-xhdpi": (720, 1280),
    "drawable-port-xxhdpi": (1080, 1920),
    "drawable-port-xxxhdpi": (1440, 2560),
}

# Android splash screen sizes (landscape)
ANDROID_SPLASH_LANDSCAPE = {
    "drawable-land-mdpi": (480, 320),
    "drawable-land-hdpi": (800, 480),
    "drawable-land-xhdpi": (1280, 720),
    "drawable-land-xxhdpi": (1920, 1080),
    "drawable-land-xxxhdpi": (2560, 1440),
}

# Default splash (for drawable folder)
ANDROID_SPLASH_DEFAULT = (1080, 1920)


def create_icon_cover(img, target_size, scale=1.12):
    """
    Resize the exact image to fill the app icon mask.
    iOS masks icons with rounded corners; if the source already has rounded
    corners, it looks zoomed out. We scale up slightly and center-crop.
    """
    if img.mode != 'RGB':
        img = img.convert('RGB')

    # Scale up slightly to avoid "double-rounded" looking icons
    scaled_size = int(target_size * scale)
    resized = img.resize((scaled_size, scaled_size), Image.Resampling.LANCZOS)

    # Center-crop to the target size
    x = (scaled_size - target_size) // 2
    y = (scaled_size - target_size) // 2
    return resized.crop((x, y, x + target_size, y + target_size))


def create_splash_exact(img, width, height):
    """Scale the exact image to fill the splash size (cover + center crop)."""
    if img.mode != 'RGB':
        img = img.convert('RGB')

    icon_aspect = img.width / img.height
    screen_aspect = width / height

    if icon_aspect > screen_aspect:
        new_height = height
        new_width = int(height * icon_aspect)
    else:
        new_width = width
        new_height = int(width / icon_aspect)

    resized = img.resize((new_width, new_height), Image.Resampling.LANCZOS)
    x = (new_width - width) // 2
    y = (new_height - height) // 2
    return resized.crop((x, y, x + width, y + height))


def generate_ios_icons(source_img):
    """Generate all iOS icon sizes with safe area padding"""
    print("Generating iOS icons...")
    IOS_DIR.mkdir(parents=True, exist_ok=True)
    
    for base_size, scale, filename in IOS_SIZES:
        size = int(base_size * scale)
        # Create icon with proper padding
        icon = create_icon_cover(source_img, size)
        output_path = IOS_DIR / filename
        icon.save(output_path, "PNG")
        print(f"  ✓ {filename} ({size}x{size})")


def generate_android_icons(source_img):
    """Generate all Android icon sizes with safe area padding"""
    print("Generating Android icons...")
    
    # Regular icons
    for mipmap_dir, size in ANDROID_SIZES.items():
        dir_path = ANDROID_DIR / mipmap_dir
        dir_path.mkdir(parents=True, exist_ok=True)
        
        # Regular icon with padding
        icon = create_icon_cover(source_img, size)
        icon.save(dir_path / "ic_launcher.png", "PNG")
        print(f"  ✓ {mipmap_dir}/ic_launcher.png ({size}x{size})")
        
        # Round icon (same as regular for now)
        icon.save(dir_path / "ic_launcher_round.png", "PNG")
        print(f"  ✓ {mipmap_dir}/ic_launcher_round.png ({size}x{size})")
    
    # Foreground icons for adaptive icons
    for mipmap_dir, size in ANDROID_FOREGROUND_SIZES.items():
        dir_path = ANDROID_DIR / mipmap_dir
        icon = create_icon_cover(source_img, size)
        icon.save(dir_path / "ic_launcher_foreground.png", "PNG")
        print(f"  ✓ {mipmap_dir}/ic_launcher_foreground.png ({size}x{size})")


def generate_ios_splash(source_img):
    """Generate iOS splash screens"""
    print("Generating iOS splash screens...")
    IOS_SPLASH_DIR.mkdir(parents=True, exist_ok=True)
    
    for base_size, scale, filename in IOS_SPLASH_SIZES:
        size = int(base_size * scale)
        splash = create_splash_exact(source_img, size, size)
        output_path = IOS_SPLASH_DIR / filename
        splash.save(output_path, "PNG")
        print(f"  ✓ {filename} ({size}x{size})")


def generate_android_splash(source_img):
    """Generate Android splash screens for all orientations and densities"""
    print("Generating Android splash screens...")
    
    # Portrait splash screens
    for drawable_dir, (width, height) in ANDROID_SPLASH_PORTRAIT.items():
        dir_path = ANDROID_DIR / drawable_dir
        dir_path.mkdir(parents=True, exist_ok=True)
        splash = create_splash_exact(source_img, width, height)
        splash.save(dir_path / "splash.png", "PNG")
        print(f"  ✓ {drawable_dir}/splash.png ({width}x{height})")
    
    # Landscape splash screens
    for drawable_dir, (width, height) in ANDROID_SPLASH_LANDSCAPE.items():
        dir_path = ANDROID_DIR / drawable_dir
        dir_path.mkdir(parents=True, exist_ok=True)
        splash = create_splash_exact(source_img, width, height)
        splash.save(dir_path / "splash.png", "PNG")
        print(f"  ✓ {drawable_dir}/splash.png ({width}x{height})")
    
    # Default splash (drawable folder)
    drawable_dir = ANDROID_DIR / "drawable"
    drawable_dir.mkdir(parents=True, exist_ok=True)
    width, height = ANDROID_SPLASH_DEFAULT
    splash = create_splash_exact(source_img, width, height)
    splash.save(drawable_dir / "splash.png", "PNG")
    print(f"  ✓ drawable/splash.png ({width}x{height})")


def main():
    print("=" * 50)
    print("SavvyMum App Icon & Splash Screen Generator")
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
        
        # Convert to RGBA if needed
        if source_img.mode != 'RGBA':
            source_img = source_img.convert('RGBA')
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
    
    # Generate splash screens
    generate_ios_splash(source_img)
    print()
    generate_android_splash(source_img)
    print()
    
    print("=" * 50)
    print("✓ All icons and splash screens generated successfully!")
    print("=" * 50)
    print()
    print("Next steps:")
    print("1. Run: npx cap sync")
    print("2. Build and test the app")
    print("3. Verify icons and splash screens display correctly")


if __name__ == "__main__":
    main()
