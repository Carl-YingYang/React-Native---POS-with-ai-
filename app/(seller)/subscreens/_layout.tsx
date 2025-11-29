import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { TouchableOpacity } from 'react-native';

const THEME_COLOR = "#4B0082";

export default function SellerSubscreensLayout() {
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
        name="add-product"
        options={{
          title: 'Add Product',
 
        }}
      />
      <Stack.Screen
        name="all-deliveries"
        options={{
          title: 'All Deliveries',
        }}
      />
      <Stack.Screen
        name="analytics"
        options={{
          title: 'Analytics',
        }}
      />
      <Stack.Screen
        name="delivery-detail"
        options={{
          title: 'Delivery Details',
        }}
      />
      <Stack.Screen
        name="edit-product"
        options={{
          title: 'Edit Product',
        }}
      />
      <Stack.Screen
        name="edit-profile"
        options={{
          title: 'Edit Profile',
        }}
      />
      <Stack.Screen
        name="menu-editor"
        options={{
          title: 'Menu Editor',
        }}
      />
      <Stack.Screen
        name="order-management"
        options={{
          title: 'Order Management',
        }}
      />
      <Stack.Screen
        name="reservations"
        options={{
          title: 'Reservations',
        }}
      />
      <Stack.Screen
        name="store-settings"
        options={{
          title: 'Store Settings',
        }}
      />
    </Stack>
  );
}