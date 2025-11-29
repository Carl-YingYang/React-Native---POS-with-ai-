import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { TouchableOpacity } from 'react-native';

const THEME_COLOR = "#4B0082";

export default function UserSubscreensLayout() {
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
      {/* Home/General Subscreens */}
      <Stack.Screen
        name="notifications"
        options={{ title: 'Notifications' }}
      />
      <Stack.Screen
        name="filters"
        options={{ title: 'Filters' }}
      />
      <Stack.Screen
        name="deals"
        options={{ title: 'Deals & Offers' }}
      />
      <Stack.Screen
        name="all-restaurants"
        options={{ title: 'All Restaurants' }}
      />
      <Stack.Screen
        name="order-tracking"
        options={{ title: 'Track Order' }}
      />
      <Stack.Screen
        name="favorites"
        options={{ title: 'Favorites' }}
      />
      <Stack.Screen
        name="order-history"
        options={{ title: 'Order History',
         }}
      />
      <Stack.Screen
        name="cart"
        options={{ title: 'Cart' }}
      />

      {/* Delivery Subscreens */}
      <Stack.Screen
        name="active-delivery"
        options={{ title: 'Active Delivery' }}
      />
      <Stack.Screen
        name="cancel-order"
        options={{ title: 'Cancel Order' }}
      />

      {/* Dietary Subscreens */}
      <Stack.Screen
        name="add-meal"
        options={{ title: 'Add Meal' }}
      />
      <Stack.Screen
        name="manual-meal-entry"
        options={{ title: 'Manual Entry' }}
      />
      <Stack.Screen
        name="dietary-settings"
        options={{ title: 'Dietary Settings' }}
      />

      {/* Profile Subscreens */}
      <Stack.Screen
        name="edit-profile"
        options={{ title: 'Edit Profile' }}
      />
      <Stack.Screen
        name="wishlist"
        options={{ title: 'Wishlist' }}
      />
      <Stack.Screen
        name="support"
        options={{ title: 'Support' }}
      />
      <Stack.Screen
        name="ai-chat"
        options={{ title: 'AI Chat' }}
      />
    </Stack>
  );
}