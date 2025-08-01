import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '@/services/AuthContext';
import { RootStackParamList } from '@/types';

// Auth screens
import WelcomeScreen from '@/screens/auth/WelcomeScreen';
import LoginScreen from '@/screens/auth/LoginScreen';
import RegisterScreen from '@/screens/auth/RegisterScreen';
import ProfileSetupScreen from '@/screens/auth/ProfileSetupScreen';

// Main screens
import HomeScreen from '@/screens/main/HomeScreen';
import RoadmapScreen from '@/screens/main/RoadmapScreen';
import TasksScreen from '@/screens/main/TasksScreen';
import ChatScreen from '@/screens/main/ChatScreen';
import ProgressScreen from '@/screens/main/ProgressScreen';
import SettingsScreen from '@/screens/main/SettingsScreen';
import SubscriptionScreen from '@/screens/main/SubscriptionScreen';

// Icons
import Icon from 'react-native-vector-icons/MaterialIcons';

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string;

          switch (route.name) {
            case 'Home':
              iconName = 'home';
              break;
            case 'Tasks':
              iconName = 'assignment';
              break;
            case 'Chat':
              iconName = 'chat';
              break;
            case 'Progress':
              iconName = 'trending-up';
              break;
            case 'Settings':
              iconName = 'settings';
              break;
            default:
              iconName = 'help';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#6366f1',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ title: 'ホーム' }}
      />
      <Tab.Screen 
        name="Tasks" 
        component={TasksScreen} 
        options={{ title: 'タスク' }}
      />
      <Tab.Screen 
        name="Chat" 
        component={ChatScreen} 
        options={{ title: 'チャット' }}
      />
      <Tab.Screen 
        name="Progress" 
        component={ProgressScreen} 
        options={{ title: '進捗' }}
      />
      <Tab.Screen 
        name="Settings" 
        component={SettingsScreen} 
        options={{ title: '設定' }}
      />
    </Tab.Navigator>
  );
};

const MainNavigator = () => {
  const { currentUser, loading } = useAuth();

  if (loading) {
    // TODO: Add loading screen component
    return null;
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!currentUser ? (
        <>
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
        </>
      ) : !currentUser.profileCompleted ? (
        <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
      ) : (
        <>
          <Stack.Screen name="MainTabs" component={MainTabs} />
          <Stack.Screen name="Roadmap" component={RoadmapScreen} />
          <Stack.Screen name="Subscription" component={SubscriptionScreen} />
        </>
      )}
    </Stack.Navigator>
  );
};

export default MainNavigator;