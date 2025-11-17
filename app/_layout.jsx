import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { Stack, SplashScreen } from 'expo-router'
import { useFonts} from 'expo-font'


SplashScreen.preventAutoHideAsync();

const RootLayout = () => {
  const [fontsLoaded, error] = useFonts({
    "LeagueSpartan-Black": require("../assets/fonts/LeagueSpartan-Black.ttf"),
    "LeagueSpartan-Bold": require("../assets/fonts/LeagueSpartan-Bold.ttf"),
    "LeagueSpartan-ExtraBold": require("../assets/fonts/LeagueSpartan-ExtraBold.ttf"),
    "LeagueSpartan-Light": require("../assets/fonts/LeagueSpartan-Light.ttf"),
    "LeagueSpartan-ExtraLight": require("../assets/fonts/LeagueSpartan-ExtraLight.ttf"),
    "LeagueSpartan-Medium": require("../assets/fonts/LeagueSpartan-Medium.ttf"),
    "LeagueSpartan-Regular": require("../assets/fonts/LeagueSpartan-Regular.ttf"),
    "LeagueSpartan-SemiBold": require("../assets/fonts/LeagueSpartan-SemiBold.ttf"),
    "LeagueSpartan-Thin": require("../assets/fonts/LeagueSpartan-Thin.ttf"),
  });

  useEffect(() => {
    if (error) throw error;
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded, error])

  if (!fontsLoaded && !error) return null;
  
  return(
    <Stack>
      <Stack.Screen name="index" options={
         { 
          headerShown: false}}/>
          <Stack.Screen name="(auth)" options={
         { 
          headerShown: false}}/>
          <Stack.Screen name="(tabs)" options={
         { 
          headerShown: false}}/>
          <Stack.Screen name="doctor/[id]" options={
         { 
          headerShown: false}}/>
          <Stack.Screen name="schedule/[id]" options={
         { 
          headerShown: false}}/>
          
    </Stack>
  )
}

export default RootLayout
