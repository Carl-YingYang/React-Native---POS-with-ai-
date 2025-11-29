import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { TouchableOpacity } from 'react-native';

const THEME_COLOR = "#4B0082";

export default function DriverSubscreensLayout() {
  const router = useRouter();

  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: THEME_COLOR,
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: '700',
          fontSize: 18,
          color: '#FFFFFF',
        },
        headerShadowVisible: false,
        // Add padding for status bar
        headerTitleAlign: 'center',
        headerLeft: () => (
          <TouchableOpacity
            onPress={() => router.back()}
            style={{ marginLeft: 8, padding: 8 }}
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        ),
        // Add rounded bottom corners like delivery-history
        headerTransparent: false,
      }}
    >
      <Stack.Screen
        name="delivery-history"
        options={{
          title: 'Delivery History',
        }}
      />
      <Stack.Screen
        name="driver-settings"
        options={{
          title: 'Settings',
        }}
      />
      <Stack.Screen
        name="edit-driver-profile"
        options={{
          title: 'Edit Profile',
        }}
      />
      <Stack.Screen
        name="vehicle-info"
        options={{
          title: 'Vehicle Information',
        }}
      />
      <Stack.Screen
        name="cashout"
        options={{
          title: 'Cash Out',
        }}
      />
      <Stack.Screen
        name="support"
        options={{
          title: 'Support',
        }}
      />
      <Stack.Screen
        name="settings"
        options={{
          title: 'Home Screen Settings',
        }}
      />
      <Stack.Screen
        name="available-deliveries"
        options={{
          title: 'Available Deliveries',
        }}
      />
    </Stack>
  );
}