import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function AnimatedTabIcon({
  iconName,
  label,
  color,
  focused,
  colorScheme,
}: {
  iconName: keyof typeof Ionicons.glyphMap;
  label: string;
  color: string;
  focused: boolean;
  colorScheme: 'light' | 'dark' | null;
}) {
  const scaleAnim = useRef(new Animated.Value(focused ? 1.15 : 1)).current;
  const opacityAnim = useRef(new Animated.Value(focused ? 1 : 0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: focused ? 1.15 : 1,
        useNativeDriver: true,
        friction: 5,
      }),
      Animated.timing(opacityAnim, {
        toValue: focused ? 1 : 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, [focused]);

  return (
    <Animated.View
      style={{
        alignItems: 'center',
        justifyContent: focused ? 'flex-start' : 'center',
        height: 64,
      }}
    >
      {focused && (
        <Animated.View
          style={{
            position: 'absolute',
            width: 60,
            height: 50,
            backgroundColor: colorScheme === 'dark' ? '#2A2A2A' : '#F5F0FF',
            borderRadius: 14,
            top: -4,
            zIndex: -1,
            opacity: opacityAnim,
            transform: [{ scale: scaleAnim }],
          }}
        />
      )}

      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <Ionicons name={iconName} size={focused ? 28 : 25} color={color} />
      </Animated.View>

      <Animated.Text
        style={{
          fontSize: 8,
          fontWeight: focused ? '700' : '500',
          color,
          marginTop: 4,
          opacity: opacityAnim,
          textAlign: 'center',
          minWidth: 60,
          transform: [
            {
              translateY: opacityAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [4, 0],
              }),
            },
          ],
        }}
      >
        {label}
      </Animated.Text>
    </Animated.View>
  );
}

export default function SellerTabsLayout() {
  const rawColorScheme = useColorScheme();
  const colorScheme: 'light' | 'dark' | null = rawColorScheme ?? null;
  const insets = useSafeAreaInsets();

  const renderTabIcon =
    (iconName: keyof typeof Ionicons.glyphMap, label: string) =>
    ({ color, focused }: { color: string; focused: boolean }) =>
      (
        <AnimatedTabIcon
          iconName={iconName}
          label={label}
          color={color}
          focused={focused}
          colorScheme={colorScheme}
        />
      );

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#5E17EB',
        tabBarInactiveTintColor: colorScheme === 'dark' ? '#888' : '#999',
        tabBarItemStyle: {
          flex: 1,
          alignItems: 'center',
          justifyContent: 'space-evenly',
        },
        tabBarStyle: {
          height: 53 + insets.bottom,
          backgroundColor: colorScheme === 'dark' ? '#1A1A1A' : '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: colorScheme === 'dark' ? '#2A2A2A' : '#EDEDED',
          paddingTop: 5,
          paddingBottom: insets.bottom + (Platform.OS === 'android' ? 10 : 4),
          paddingHorizontal: 0,
          elevation: 8,
          shadowColor: '#000',
          shadowOpacity: 0.08,
          shadowOffset: { width: 0, height: -2 },
          shadowRadius: 8,
        },
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          tabBarLabel: () => null,
          title: 'Dashboard',
          tabBarIcon: renderTabIcon('home', 'Dashboard'),
        }}
      />
      <Tabs.Screen
        name="delivery"
        options={{
          tabBarLabel: () => null,
          title: 'Delivery',
          tabBarIcon: renderTabIcon('cube', 'Delivery'),
        }}
      />
      <Tabs.Screen
        name="inventory"
        options={{
          tabBarLabel: () => null,
          title: 'Inventory',
          tabBarIcon: renderTabIcon('albums', 'Inventory'),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarLabel: () => null,
          title: 'Profile',
          tabBarIcon: renderTabIcon('person', 'Profile'),
        }}
      />
    </Tabs>
  );
}