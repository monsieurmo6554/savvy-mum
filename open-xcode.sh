#!/bin/bash

# Script to open the correct Xcode workspace file
# This ensures CocoaPods dependencies are available

cd "$(dirname "$0")"
WORKSPACE_PATH="ios/App/App.xcworkspace"

if [ ! -f "$WORKSPACE_PATH" ]; then
    echo "❌ Error: Workspace file not found at $WORKSPACE_PATH"
    echo "Please run 'pod install' first in ios/App/"
    exit 1
fi

echo "✅ Opening Xcode workspace: $WORKSPACE_PATH"
echo "⚠️  Make sure you open the .xcworkspace file, NOT .xcodeproj!"
open "$WORKSPACE_PATH"
