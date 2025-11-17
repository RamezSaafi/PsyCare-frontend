import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, Text, View, Image, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '../components/CustomButton';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const checkAuthStatus = async () => {
        try {
            const token = await AsyncStorage.getItem('AccessToken');
            console.log("Retrieved token:", token);

            if (token) {
                setIsLoggedIn(true);
                console.log("Token exists, navigating to home.");
                router.replace('/home'); // Ensure this route is correct
            } else {
                setIsLoggedIn(false);
                console.log("No token found");
                
            }
        } catch (error) {
            console.error('Error checking auth status:', error);
        } finally {
            setLoading(false);
        }
    };
    checkAuthStatus();
}, []); // Only run once on mount
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Loading...</Text>
      </View>
    );
  }
  
  return (
    <SafeAreaView className="bg-white h-full">
      <ScrollView contentContainerStyle={{ height: '100%' }}>
        <View className="w-full justify-center items-center h-full px-4">
          <Image
            className='mt-2'
            source={require("../assets/images/logoB.png")}
            resizeMode='contain'
          />
          <View className=' mt-5'>
            <Text className="font-LS_Light text-5xl text-center text-primary-default">PSY</Text>
            <Text className="font-LS_Light text-5xl text-center text-primary-default">CARE</Text>
          </View>
          <View className=' mt-20'>
            <Text className="mt-6 pl-[30px] pr-[30px] font-LS_Regular text-xl text-center text-black tracking-tighter">
            Welcome to Psy Care 🌟
            </Text>
          </View>
          <CustomButton
            title={"Log In"}
            handlePress={() => router.push('/(auth)/log-in')}
            containerStyles={"w-[207px] mt-8 bg-primary-default"}
            textStyles={"text-white"}
          />
          <CustomButton
            title={"Sign Up"}
            handlePress={() => router.push('/(auth)/sign-up')}
            containerStyles={"w-[207px] mt-2 bg-secondary"}
            textStyles={"text-primary-default"}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
