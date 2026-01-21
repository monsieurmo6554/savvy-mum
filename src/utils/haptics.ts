import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { Capacitor } from '@capacitor/core';

/**
 * Haptic feedback utilities for native feel
 * Provides iOS-style haptic feedback throughout the app
 */

const isNative = Capacitor.isNativePlatform();

export const haptics = {
  /**
   * Light impact - for subtle interactions like hovering or selection changes
   */
  light: async () => {
    if (isNative) {
      await Haptics.impact({ style: ImpactStyle.Light });
    }
  },

  /**
   * Medium impact - for standard button taps and interactions
   */
  medium: async () => {
    if (isNative) {
      await Haptics.impact({ style: ImpactStyle.Medium });
    }
  },

  /**
   * Heavy impact - for significant actions like confirming a purchase
   */
  heavy: async () => {
    if (isNative) {
      await Haptics.impact({ style: ImpactStyle.Heavy });
    }
  },

  /**
   * Success notification - for successful actions like saving or purchasing
   */
  success: async () => {
    if (isNative) {
      await Haptics.notification({ type: NotificationType.Success });
    }
  },

  /**
   * Warning notification - for cautionary actions
   */
  warning: async () => {
    if (isNative) {
      await Haptics.notification({ type: NotificationType.Warning });
    }
  },

  /**
   * Error notification - for failed actions
   */
  error: async () => {
    if (isNative) {
      await Haptics.notification({ type: NotificationType.Error });
    }
  },

  /**
   * Selection changed - for picker/toggle changes
   */
  selection: async () => {
    if (isNative) {
      await Haptics.selectionChanged();
    }
  },

  /**
   * Vibrate - custom duration vibration
   */
  vibrate: async (duration: number = 100) => {
    if (isNative) {
      await Haptics.vibrate({ duration });
    }
  }
};

export default haptics;
