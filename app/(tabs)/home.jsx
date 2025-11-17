import React, { useEffect, useState } from 'react';
import { View, Text, Alert, FlatList, Image } from 'react-native';
import {jwtDecode} from 'jwt-decode'; // Fix the import for jwt-decode
import { SafeAreaView } from 'react-native-safe-area-context';
import { getAllPatients, getPatientById } from '../../api/patient_api'; // Keep patient-related API here
import { getAllDoctors, getDoctorById } from '../../api/doctor_api'; // Fetch getAllDoctors from doctor_api
import useSpringBoot from '../../lib/UseSpringBoot';
import { getToken } from '../../lib/Token';
import SearchBarr from '../../components/SearchBarr';
import DoctorCard from '../../components/DoctorCard';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PatientCard from '../../components/PatientCard';

// Home Component
const Home = () => {
  const [userId, setUserId] = useState(null);
  const [username, setUsername] = useState(null);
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

  // Fetch and decode token to get user information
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
        setUsername(decodedToken.username);
      } catch (error) {
        console.error('Error decoding token:', error);
        Alert.alert('Error', 'Failed to decode token.');
      }
    };
    fetchToken();
  }, []);

  // Fetch patient and doctors data only when the role is 'PATIENT'
  const { data: patient } = useSpringBoot(
    () => (userRole === 'PATIENT' ? getPatientById(userId, token) : null),
    [userId, token, userRole]
  );

  const { data: doctors } = useSpringBoot(
    () => (userRole === 'PATIENT' ? getAllDoctors(token) : null),
    [token, userRole]
  );
  const { data: doctor } = useSpringBoot(
    () => (userRole === 'HEALTHCARE_PROVIDER' ? getDoctorById(userId,token) : null),
    [userId,token, userRole]
  );
  const { data: patients } = useSpringBoot(
    () => (userRole === 'HEALTHCARE_PROVIDER' ? getAllPatients(token) : null),
    [token, userRole]
  );
  if (!userRole) {
    return <Text>Loading...</Text>;
  }

  // Rendering doctor or patient home based on the role
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      {userRole === 'HEALTHCARE_PROVIDER' ? (
        <DoctorHome username={username} patients={patients} doctor={doctor} />
      ) : (
        <PatientHome username={username} patient={patient} doctors={doctors} />
      )}
    </View>
  );
};

// Patient Home Component
const PatientHome = ({ username, patient, doctors }) => (
  <SafeAreaView className="h-full w-full bg-white">
    <View className="w-full pt-5 h-max bg-white">
      <View className="flex-row">
        
          <Image
            className="ml-7 mt-1 rounded-full"
            source={{ uri: `data:image/jpeg;base64,${patient?.profilePic}` }}
            resizeMode="contain"
            width={60}
            height={60}
          />
       
        <View className="flex-col ml-3">
          <Text className="text-primary-default font-LS_Regular left text-lg">Hi, Welcome Back</Text>
          <Text className="text-black-default font-LS_Regular left text-lg font-bold">{username}</Text>
        </View>
        {/* Notification & Settings icons */}
        <Image source={require("../../assets/images/notif.png")} resizeMode="contain" className="ml-[70px] mt-2" />
        <Image source={require("../../assets/images/settings.png")} resizeMode="contain" className="mt-1 ml-2" />
      </View>

      <View className="flex-row gap-4 w-full mt-5 ml-6">
        <Image source={require("../../assets/images/Group 6.png")} resizeMode="contain" className="w-12 h-12" />
        <Image source={require("../../assets/images/Vector 158 (Stroke).png")} resizeMode="contain" className="w-7 h-7" />
        <SearchBarr />
      </View>
    </View>

    <View className="w-full h-max bg-white">
      <FlatList
        data={doctors}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <DoctorCard doctor={item} />}
      />
    </View>
  </SafeAreaView>
);


// Doctor Home Component
const DoctorHome = ({ username, doctor, patients }) => (
  <SafeAreaView className="h-full w-full bg-white">
    <View className="w-full pt-5 h-max bg-white">
      <View className="flex-row">
    
          <Image
            className="ml-7 mt-1 rounded-full"
            source={{ uri: `data:image/jpeg;base64,${doctor?.profilePic}` }}
            resizeMode="contain"
            width={60}
            height={60}
          />
       
        <View className="flex-col ml-3">
          <Text className="text-primary-default font-LS_Regular left text-lg">Hi, Welcome Back</Text>
          <Text className="text-black-default font-LS_Regular left text-lg font-bold">Dr.{username}</Text>
        </View>
        {/* Notification & Settings icons */}
        <Image source={require("../../assets/images/notif.png")} resizeMode="contain" className="ml-[70px] mt-2" />
        <Image source={require("../../assets/images/settings.png")} resizeMode="contain" className="mt-1 ml-2" />
      </View>
      <View className="flex-row gap-4 w-full mt-5 ml-6">
        <Image source={require("../../assets/images/Patient.png")} resizeMode="contain" className="w-7 h-7" />
        <Image source={require("../../assets/images/Vector 158 (Stroke).png")} resizeMode="contain" className="w-7 h-7" />
        <SearchBarr />
      </View>
    </View>

    <View className="w-full h-max bg-white mt-5">
      <FlatList
        data={patients}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <PatientCard patient={item} />}
      />
    </View>
  </SafeAreaView>
);

export default Home;
