import React, { createContext, useContext, useEffect, useState } from 'react';
import Purchases, { CustomerInfo, PurchasesOffering } from 'react-native-purchases';
import { Platform } from 'react-native';
import Constants from 'expo-constants';
import { useAuth } from './AuthContext';

interface SubscriptionContextType {
  customerInfo: CustomerInfo | null;
  offerings: PurchasesOffering[] | null;
  isPremium: boolean;
  loading: boolean;
  purchasePackage: (packageToPurchase: any) => Promise<void>;
  restorePurchases: () => Promise<void>;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
};

export const SubscriptionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser } = useAuth();
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo | null>(null);
  const [offerings, setOfferings] = useState<PurchasesOffering[] | null>(null);
  const [loading, setLoading] = useState(true);

  const isPremium = customerInfo?.entitlements?.active?.['premium'] !== undefined;

  useEffect(() => {
    const initializePurchases = async () => {
      try {
        const apiKey = Platform.select({
          ios: Constants.expoConfig?.extra?.revenueCatApiKeyIos,
          android: Constants.expoConfig?.extra?.revenueCatApiKeyAndroid,
        });

        if (!apiKey) {
          console.warn('RevenueCat API key not configured');
          setLoading(false);
          return;
        }

        await Purchases.configure({
          apiKey,
        });

        if (currentUser) {
          await Purchases.logIn(currentUser.id);
          const info = await Purchases.getCustomerInfo();
          setCustomerInfo(info);
        }

        const offerings = await Purchases.getOfferings();
        if (offerings.current) {
          setOfferings([offerings.current]);
        }
      } catch (error) {
        console.error('Failed to initialize purchases:', error);
      } finally {
        setLoading(false);
      }
    };

    if (currentUser) {
      initializePurchases();
    } else {
      setLoading(false);
    }
  }, [currentUser]);

  const purchasePackage = async (packageToPurchase: any) => {
    try {
      const { customerInfo } = await Purchases.purchasePackage(packageToPurchase);
      setCustomerInfo(customerInfo);
    } catch (error) {
      console.error('Purchase failed:', error);
      throw error;
    }
  };

  const restorePurchases = async () => {
    try {
      const customerInfo = await Purchases.restorePurchases();
      setCustomerInfo(customerInfo);
    } catch (error) {
      console.error('Restore purchases failed:', error);
      throw error;
    }
  };

  const value: SubscriptionContextType = {
    customerInfo,
    offerings,
    isPremium,
    loading,
    purchasePackage,
    restorePurchases
  };

  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  );
};