import { Tabs, Redirect } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors, LegacyColors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAuthStore } from '@/src/store/authStore';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const { isAuthenticated, isLoading, user } = useAuthStore();
  const isAdmin = user?.role?.toLowerCase() === 'admin';

  // If the store is still rehydrating, show nothing (or a loader)
  if (isLoading) return null;

  // Protect the tabs: Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.onSurfaceVariant,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          backgroundColor: Colors.white,
          borderTopWidth: 1,
          borderTopColor: '#f1f5f9',
          height: Platform.OS === 'ios' ? 88 : 64,
          paddingBottom: Platform.OS === 'ios' ? 30 : 10,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        }
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={24} name="house.fill" color={color} />,
        }}
      />
      
      {/* User Only Tabs */}
      <Tabs.Screen
        name="customers"
        options={{
          title: 'Customers',
          tabBarIcon: ({ color }) => <IconSymbol size={24} name="person.2.fill" color={color} />,
          href: isAdmin ? null : '/customers',
        }}
      />
      <Tabs.Screen
        name="cashflow"
        options={{
          title: 'Cashbook',
          tabBarIcon: ({ color }) => <IconSymbol size={24} name="indianrupeesign" color={color} />,
          href: isAdmin ? null : '/cashflow',
        }}
      />

      {/* Admin Only Tabs */}
      <Tabs.Screen
        name="audit-reports"
        options={{
          title: 'Audit Logs',
          tabBarIcon: ({ color }) => <IconSymbol size={24} name="list.bullet.rectangle.fill" color={color} />,
          href: isAdmin ? '/audit-reports' : null,
        }}
      />
      <Tabs.Screen
        name="users"
        options={{
          title: 'Users',
          tabBarIcon: ({ color }) => <IconSymbol size={24} name="person.3.fill" color={color} />,
          href: isAdmin ? '/users' : null,
        }}
      />
      <Tabs.Screen
        name="helpdesk"
        options={{
          title: 'Helpdesk',
          tabBarIcon: ({ color }) => <IconSymbol size={24} name="questionmark.circle.fill" color={color} />,
          href: isAdmin ? '/helpdesk' : null,
        }}
      />

      {/* Shared Tab (Renamed for Admin) */}
      <Tabs.Screen
        name="settings"
        options={{
          title: isAdmin ? 'Profile' : 'Settings',
          tabBarIcon: ({ color }) => <IconSymbol size={24} name={isAdmin ? "person.crop.circle.fill" : "gear"} color={color} />,
        }}
      />
    </Tabs>
  );
}
