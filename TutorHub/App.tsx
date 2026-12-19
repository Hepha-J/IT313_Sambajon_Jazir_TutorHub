import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Ionicons } from '@expo/vector-icons';
import { AuthProvider } from './src/context/AuthContext';
import { RootStackParamList, TabParamList } from './src/navigation/types';
import { SessionsScreen } from './src/screens/SessionsScreen';
import { MyBookingsScreen } from './src/screens/MyBookingsScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { SessionDetailsScreen } from './src/screens/SessionDetailsScreen';
import { BookSessionScreen } from './src/screens/BookSessionScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();
const queryClient = new QueryClient();

const NAVY = '#1E1B4B';

function AppTabs() {
  const bookingsCount = 0;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: NAVY },
        headerTintColor: '#FFFFFF',
        tabBarActiveTintColor: NAVY,
        tabBarInactiveTintColor: '#6B7280',
        tabBarIcon: ({ color, size }) => {
          const iconMap: Record<keyof TabParamList, keyof typeof Ionicons.glyphMap> = {
            Sessions: 'people',
            MyBookings: 'checkmark-circle',
            Profile: 'person-circle',
          };
          return <Ionicons name={iconMap[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Sessions" component={SessionsScreen} options={{ title: 'TutorHub' }} />
      <Tab.Screen
        name="MyBookings"
        component={MyBookingsScreen}
        options={{
          title: 'My Bookings',
          tabBarBadge: bookingsCount > 0 ? bookingsCount : undefined,
        }}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={{
              headerStyle: { backgroundColor: NAVY },
              headerTintColor: '#FFFFFF',
            }}
          >
            <Stack.Screen name="AppTabs" component={AppTabs} options={{ headerShown: false }} />
            <Stack.Screen name="SessionDetails" component={SessionDetailsScreen} />
            <Stack.Screen
              name="BookSession"
              component={BookSessionScreen}
              options={{ presentation: 'modal' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </AuthProvider>
    </QueryClientProvider>
  );
}
