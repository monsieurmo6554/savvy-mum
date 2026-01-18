import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Preferences } from '@capacitor/preferences';
import { detectCurrency, CurrencyCode, getCurrencyInfo, formatConvertedAmount } from '../utils/currency';
import { checkSubscriptionStatus } from '../services/revenuecat';

interface SavedItem {
  id: number;
  type: 'tip' | 'swap' | 'recipe';
  savedAt: string;
}

interface WeeklyReflection {
  weekStart: string;
  completed: boolean;
  response?: 'yes' | 'not_yet';
}

interface AppState {
  currency: CurrencyCode;
  savedItems: SavedItem[];
  weeklyReflections: WeeklyReflection[];
  encouragementShown: boolean;
  isPremium: boolean;
  isLoadingSubscription: boolean;
}

interface AppContextType extends AppState {
  // Currency
  formatAmount: (gbpAmount: number) => string;
  currencySymbol: string;

  // Saved items
  saveItem: (id: number, type: 'tip' | 'swap' | 'recipe') => void;
  unsaveItem: (id: number, type: 'tip' | 'swap' | 'recipe') => void;
  isItemSaved: (id: number, type: 'tip' | 'swap' | 'recipe') => boolean;
  getSavedCount: () => number;

  // Weekly reflection
  getThisWeeksReflection: () => WeeklyReflection | null;
  setWeeklyReflection: (response: 'yes' | 'not_yet') => void;

  // Encouragement
  markEncouragementShown: () => void;

  // Subscription
  refreshSubscription: () => Promise<boolean>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = 'savvymum_app_state';

function getWeekStart(): string {
  const now = new Date();
  const dayOfWeek = now.getDay();
  const diff = now.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
  const monday = new Date(now.setDate(diff));
  return monday.toISOString().split('T')[0];
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>({
    currency: 'USD',
    savedItems: [],
    weeklyReflections: [],
    encouragementShown: false,
    isPremium: false,
    isLoadingSubscription: true,
  });

  // Check subscription status
  const refreshSubscription = useCallback(async (): Promise<boolean> => {
    try {
      const isPremium = await checkSubscriptionStatus();
      setState(prev => ({
        ...prev,
        isPremium,
        isLoadingSubscription: false,
      }));
      return isPremium;
    } catch (error) {
      console.error('Error checking subscription:', error);
      setState(prev => ({
        ...prev,
        isLoadingSubscription: false,
      }));
      return false;
    }
  }, []);

  // Check subscription on mount
  useEffect(() => {
    refreshSubscription();
  }, [refreshSubscription]);

  // Load state from storage on mount
  useEffect(() => {
    async function loadState() {
      try {
        const { value } = await Preferences.get({ key: STORAGE_KEY });
        if (value) {
          const parsed = JSON.parse(value);
          setState(prev => ({
            ...prev,
            ...parsed,
            currency: detectCurrency(), // Always detect currency fresh
          }));
        } else {
          setState(prev => ({
            ...prev,
            currency: detectCurrency(),
          }));
        }
      } catch (e) {
        console.error('Failed to load app state:', e);
        setState(prev => ({
          ...prev,
          currency: detectCurrency(),
        }));
      }
    }
    loadState();
  }, []);

  // Save state to storage whenever it changes
  useEffect(() => {
    async function saveState() {
      try {
        await Preferences.set({
          key: STORAGE_KEY,
          value: JSON.stringify(state),
        });
      } catch (e) {
        console.error('Failed to save app state:', e);
      }
    }
    saveState();
  }, [state]);

  const formatAmount = (gbpAmount: number): string => {
    return formatConvertedAmount(gbpAmount, state.currency);
  };

  const currencySymbol = getCurrencyInfo(state.currency).symbol;

  const saveItem = (id: number, type: 'tip' | 'swap' | 'recipe') => {
    setState(prev => ({
      ...prev,
      savedItems: [
        ...prev.savedItems.filter(item => !(item.id === id && item.type === type)),
        { id, type, savedAt: new Date().toISOString() }
      ],
    }));
  };

  const unsaveItem = (id: number, type: 'tip' | 'swap' | 'recipe') => {
    setState(prev => ({
      ...prev,
      savedItems: prev.savedItems.filter(item => !(item.id === id && item.type === type)),
    }));
  };

  const isItemSaved = (id: number, type: 'tip' | 'swap' | 'recipe'): boolean => {
    return state.savedItems.some(item => item.id === id && item.type === type);
  };

  const getSavedCount = (): number => {
    return state.savedItems.length;
  };

  const getThisWeeksReflection = (): WeeklyReflection | null => {
    const weekStart = getWeekStart();
    return state.weeklyReflections.find(r => r.weekStart === weekStart) || null;
  };

  const setWeeklyReflection = (response: 'yes' | 'not_yet') => {
    const weekStart = getWeekStart();
    setState(prev => ({
      ...prev,
      weeklyReflections: [
        ...prev.weeklyReflections.filter(r => r.weekStart !== weekStart),
        { weekStart, completed: true, response }
      ],
    }));
  };

  const markEncouragementShown = () => {
    setState(prev => ({
      ...prev,
      encouragementShown: true,
    }));
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        formatAmount,
        currencySymbol,
        saveItem,
        unsaveItem,
        isItemSaved,
        getSavedCount,
        getThisWeeksReflection,
        setWeeklyReflection,
        markEncouragementShown,
        refreshSubscription,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
