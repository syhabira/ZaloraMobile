import { Tabs } from 'expo-router';
import { Handbag, Heart, List, User } from 'lucide-react-native';
import React from 'react';
import { Text, View } from 'react-native';
export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#1a1a1a',
        tabBarInactiveTintColor: '#a1a1a1',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          height: 100,
          paddingBottom: 10,
          paddingTop: 10,
          borderTopWidth: 1,
          borderTopColor: '#f0f0f0',
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      }}>
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <View style={{ alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 28, color, fontWeight: '200' }}>Z</Text>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="index"
        options={{
          title: 'Kategori',
          tabBarIcon: ({ color }) => <List size={22} color={color} strokeWidth={1.5} />,
        }}
      />
      <Tabs.Screen
        name="tas"
        options={{
          title: 'Tas',
          tabBarIcon: ({ color }) => <Handbag size={22} color={color} strokeWidth={1.5} />,
        }}
      />
      <Tabs.Screen
        name="wishlist"
        options={{
          title: 'Wishlist',
          tabBarIcon: ({ color }) => <Heart size={22} color={color} strokeWidth={1.5} />,
        }}
      />
      <Tabs.Screen
        name="akun"
        options={{
          title: 'Akun Saya',
          tabBarIcon: ({ color }) => <User size={22} color={color} strokeWidth={1.5} />,
        }}
      />
      <Tabs.Screen
        name="DetailScreen"
        options={{
          href: null,
          headerShown: false,
        }}
      />
    </Tabs>
  );  
}
