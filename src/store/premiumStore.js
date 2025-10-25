import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@bodymetrics_premium';

export const usePremiumStore = create((set, get) => ({
  isPremium: false,
  subscriptionType: null, // 'monthly', 'annual', 'lifetime'
  subscriptionExpiry: null,
  isLoading: false,
  purchaseInProgress: false,

  // Premium features
  features: {
    unlimitedHistory: false,
    advancedAnalytics: false,
    cloudBackup: false,
    customThemes: false,
    exportReports: false,
    adFree: false,
    prioritySupport: false,
  },

  // Actions
  setPremiumStatus: async (isPremium, subscriptionData = {}) => {
    const features = {
      unlimitedHistory: isPremium,
      advancedAnalytics: isPremium,
      cloudBackup: isPremium,
      customThemes: isPremium,
      exportReports: isPremium,
      adFree: isPremium,
      prioritySupport: isPremium,
    };

    set({
      isPremium,
      features,
      subscriptionType: subscriptionData.type || null,
      subscriptionExpiry: subscriptionData.expiry || null,
    });

    const premiumData = {
      isPremium,
      subscriptionType: subscriptionData.type,
      subscriptionExpiry: subscriptionData.expiry,
    };

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(premiumData));
  },

  startPurchase: () => set({ purchaseInProgress: true }),

  completePurchase: async (success, subscriptionData = {}) => {
    if (success) {
      await get().setPremiumStatus(true, subscriptionData);
    }
    set({ purchaseInProgress: false });
  },

  restorePurchases: async () => {
    try {
      set({ isLoading: true });

      // In a real app, this would call the IAP service
      // For now, we'll just load from storage
      const data = await AsyncStorage.getItem(STORAGE_KEY);

      if (data) {
        const premiumData = JSON.parse(data);
        await get().setPremiumStatus(premiumData.isPremium, {
          type: premiumData.subscriptionType,
          expiry: premiumData.subscriptionExpiry,
        });
      }
    } catch (error) {
      console.error('Error restoring purchases:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  loadPremiumStatus: async () => {
    try {
      set({ isLoading: true });
      const data = await AsyncStorage.getItem(STORAGE_KEY);

      if (data) {
        const premiumData = JSON.parse(data);

        // Check if subscription is still valid
        if (premiumData.subscriptionExpiry) {
          const expiry = new Date(premiumData.subscriptionExpiry);
          const now = new Date();

          if (now > expiry && premiumData.subscriptionType !== 'lifetime') {
            // Subscription expired
            await get().setPremiumStatus(false);
            return;
          }
        }

        await get().setPremiumStatus(premiumData.isPremium, {
          type: premiumData.subscriptionType,
          expiry: premiumData.subscriptionExpiry,
        });
      }
    } catch (error) {
      console.error('Error loading premium status:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  hasFeature: (featureName) => {
    return get().features[featureName] || false;
  },

  // For testing/demo purposes
  enablePremiumForTesting: async () => {
    await get().setPremiumStatus(true, {
      type: 'lifetime',
      expiry: null,
    });
  },

  disablePremium: async () => {
    await get().setPremiumStatus(false);
  },
}));
