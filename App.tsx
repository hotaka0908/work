import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { PaperProvider } from 'react-native-paper';
import { AuthProvider } from '@/services/AuthContext';
import { SubscriptionProvider } from '@/services/SubscriptionContext';
import MainNavigator from '@/components/navigation/MainNavigator';

const Stack = createStackNavigator();

export default function App() {
  return (
    <PaperProvider>
      <AuthProvider>
        <SubscriptionProvider>
          <NavigationContainer>
            <MainNavigator />
          </NavigationContainer>
        </SubscriptionProvider>
      </AuthProvider>
    </PaperProvider>
  );
}