import { View, Text,Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Link } from 'expo-router'
import { getToken } from '../../lib/Token'
import { getPatientById } from '../../api/patient_api'
import { useState } from 'react'
import useSpringBoot from '../../lib/UseSpringBoot'
import { useEffect } from 'react'
import { jwtDecode } from 'jwt-decode'
import ListItem from '../../components/ListItem'
import { logout } from '../../lib/Logout'
import { pickImageAndUpload } from '../../lib/PickImage&Upload'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { getDoctorById } from '../../api/doctor_api'

const profile = () => {
  const [userId, setUserId] = useState(null);
  const [token, setToken] = useState(null);
  const [userRole, setUserRole] = useState(null);

  // Fetch the user role from AsyncStorage
  useEffect(() => {
    const getUserRole = async () => {
      const role = await AsyncStorage.getItem('UserRole');
      setUserRole(role);
    };
    getUserRole();
  }, []);
  

    
    
  useEffect(() => {
      const fetchToken = async () => {
          try {
              const retrievedToken = await getToken();
              if (!retrievedToken) {
                  Alert.alert('Error', 'No access token found');
                  return;
              }
              setToken(retrievedToken);
              const decodedToken = jwtDecode(retrievedToken);
              setUserId(decodedToken.id);
          } catch (error) {
              console.error('Error decoding token:', error);
              Alert.alert('Error', 'Failed to decode token. Please check the token format.');
          }
      };
      fetchToken();
  }, []);

  const { data: doctor } = useSpringBoot(
    () => (userRole === 'HEALTHCARE_PROVIDER' ? getDoctorById(userId,token) : null),
    [userId,token, userRole]
  );
  const { data: patient } = useSpringBoot(
    () => (userRole === 'PATIENT' ? getPatientById(userId, token) : null),
    [userId, token, userRole]
  );
  const isHealthcareProvider = userRole === 'HEALTHCARE_PROVIDER';

    // Determine the correct profile picture source based on the role
    const profilePic = isHealthcareProvider
        ? doctor?.profilePic  
        : patient?.profilePic;  
  return (
    <SafeAreaView className="bg-white w-full h-full">
      <View className=" mt-10 ">
        <Link href="home" className='h-16 w-5 ml-5'>
        <Image
        source={require("../../assets/images/Vector.png")}
        resizeMode='contain'
        className="ml-5 rounded-full"
        >
        </Image>
        </Link>
        <View className=" justify-center items-center bottom-[65px] ">
        <Text className=" font-LS_Bold text-2xl text-primary-default">
          My Profile
        </Text>
      </View>
      </View>
      <View className="w-full justify-center items-center">
        <View className="flex-col justify-center items-center">
          <Image
            source={{uri: `data:image/jpeg;base64,${profilePic}` }}
            resizeMode='contain'
            className="w-[106px] h-[106px] bottom-[55px] rounded-full"
          >
          </Image>
          <TouchableOpacity className="bottom-[90px] left-10" onPress={() => pickImageAndUpload(userId, token)}>
            <Image
              source={require("../../assets/images/edit.png")}
              resizeMode='contain'
            >
            </Image>
          </TouchableOpacity>
          <Text className="font-LS_Bold text-black-default text-2xl bottom-12">
          {isHealthcareProvider ? `Dr. ${doctor?.fullName}` : patient?.fullName}
          </Text>
        </View>
      </View>
      <ListItem
        icon={require("../../assets/images/profileIcon.png")}
        label="Profile"
        onPress={() => console.log('Profile Pressed')}
      />
      <ListItem
        icon={require("../../assets/images/Wallet.png")}
        label="Payment Method"
        onPress={() => console.log('Payment Method Pressed')}
      />
      <ListItem
        icon={require("../../assets/images/privacy.png")}
        label="Privacy Policy"
        onPress={() => console.log('Privacy Policy Pressed')}
      />
      <ListItem
        icon={require("../../assets/images/SettingsIcon.png")}
        label="Settings"
        onPress={() => console.log('Settings Pressed')}
      />
      <ListItem
        icon={require("../../assets/images/Help.png")}
        label="Help"
        onPress={() => console.log('Help Pressed')}
      />
      <ListItem
        icon={require("../../assets/images/LogOut.png")}
        label="Logout"
        onPress={logout}
      />
    </SafeAreaView>
  )
}

export default profile