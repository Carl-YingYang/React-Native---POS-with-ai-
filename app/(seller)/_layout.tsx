import { useAuth } from '@/contexts/AuthContext';
import { Stack, useRouter } from 'expo-router';
import React, { useEffect } from 'react';

export default function SellerLayout() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user || user.type !== 'SELLER') {
      router.replace('/login');
    }
  }, [user]);

  return <Stack screenOptions={{ headerShown: false }} />;
}