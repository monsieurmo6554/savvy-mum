#!/bin/bash

# Script to fix RevenueCat and PurchasesHybridCommon compilation errors for Xcode 26.1
# Run this after 'pod install'

set -e

PODS_DIR="Pods"
REVENUECAT_DIR="$PODS_DIR/RevenueCat"
HYBRID_COMMON_DIR="$PODS_DIR/PurchasesHybridCommon/ios/PurchasesHybridCommon/PurchasesHybridCommon"

echo "🔧 Fixing dependency compilation errors for Xcode 26.1..."

# Fix PurchasesHybridCommon SubscriptionPeriod issues
HYBRID_FILE="$HYBRID_COMMON_DIR/StoreProduct+HybridAdditions.swift"
if [ -f "$HYBRID_FILE" ]; then
    echo "📝 Fixing SubscriptionPeriod issues in PurchasesHybridCommon..."
    
    # Check if already fixed (look for the inline implementation)
    if grep -q "Use the unit and value directly" "$HYBRID_FILE"; then
        echo "✅ SubscriptionPeriod already fixed"
    else
        # Fix line 48 and 65: Add availability annotations
        sed -i '' 's/^    static func rc_normalized(subscriptionPeriod: StoreKit.SubscriptionPeriod)/    @available(iOS 11.2, macOS 10.13.2, tvOS 11.2, watchOS 6.2, *)\n    static func rc_normalized(subscriptionPeriod: StoreKit.SubscriptionPeriod)/' "$HYBRID_FILE"
        sed -i '' 's/^    static func rc_normalized(subscriptionPeriodUnit: StoreKit.SubscriptionPeriod.Unit)/    @available(iOS 11.2, macOS 10.13.2, tvOS 11.2, watchOS 6.2, *)\n    static func rc_normalized(subscriptionPeriodUnit: StoreKit.SubscriptionPeriod.Unit)/' "$HYBRID_FILE"
        
        echo "✅ Fixed SubscriptionPeriod annotations"
    fi
else
    echo "⚠️  PurchasesHybridCommon file not found at $HYBRID_FILE"
fi

# Check RevenueCat StoreKitError file
REVENUECAT_ERROR_FILE="$REVENUECAT_DIR/Sources/Error Handling/StoreKitError+Extensions.swift"
if [ -f "$REVENUECAT_ERROR_FILE" ]; then
    echo "📝 Checking RevenueCat StoreKitError..."
    if grep -q "@unknown default" "$REVENUECAT_ERROR_FILE"; then
        echo "✅ @unknown default already present"
    else
        echo "⚠️  @unknown default missing"
    fi
fi

echo ""
echo "✅ All fixes applied!"
echo "📝 Note: Some warnings may still appear but should not block compilation"
