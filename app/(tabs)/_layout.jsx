import { View, Text } from 'react-native'
import { Tabs, Redirect } from 'expo-router'
import React from 'react'
import { Image } from 'react-native'
import { StatusBar } from 'expo-status-bar'

const TabIcon = ({ icon, color, focused }) => {
  return (
    <Image
      source={icon}
      style={{
        tintColor: color,
        width: 24, // Adjust width as needed
        height: 24, // Adjust height as needed
        resizeMode: 'contain', // Ensure the icon is contained within the bounds
      }}
    />
  );
};
const TabsLayout = () => {
  return (
    <>
      <Tabs
        screenOptions={{
          tabBarShowLabel: false,
          tabBarActiveTintColor: '#00278C',
          tabBarInactiveTintColor: '#FFFFFF',
          tabBarStyle: {
            backgroundColor: '#2260FF',
            borderRadius: 24,
            width: 370, // Set the width of the tab bar
            alignSelf: 'center', // Center the tab bar horizontally
            marginBottom: 10, // Optional: To add space at the bottom
            height: 48, // Optional: To adjust the height of the tab bar
            paddingHorizontal: 10, // Optional: To adjust the padding
          },
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            headerShown: false,
            tabBarIcon: ({ color, focused }) => (
              <TabIcon
                icon={require("../../assets/images/home.png")}
                color={color}
                focused={focused}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="chat"
          options={{
            headerShown: false,
            tabBarIcon: ({ color, focused }) => (
              <TabIcon
                icon={require("../../assets/images/chat.png")}
                color={color}
                focused={focused}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            headerShown: false,
            tabBarIcon: ({ color, focused }) => (
              <TabIcon
                icon={require("../../assets/images/profile.png")}
                color={color}
                focused={focused}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="appointment"
          options={{
            headerShown: false,
            tabBarIcon: ({ color, focused }) => (
              <TabIcon
                icon={require("../../assets/images/appointment.png")}
                color={color}
                focused={focused}
              />
            ),
          }}
        />
      </Tabs>
    <StatusBar backgroundColor="#E2EAFF" style="light" />
  </>
  )
}

export default TabsLayout