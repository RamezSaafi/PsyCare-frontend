import React, { useEffect, useState } from 'react';
import { View, Text, Image, Alert, TouchableOpacity } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { getDoctorById } from '../../api/doctor_api';
import useSpringBoot from '../../lib/UseSpringBoot';
import { getToken } from '../../lib/Token';
import { jwtDecode } from 'jwt-decode';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link , router} from 'expo-router';

const DoctorDetails = () => {
  const [token, setToken] = useState(null);
  const { id } = useLocalSearchParams();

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
        } catch (error) {
            console.error('Error decoding token:', error);
            Alert.alert('Error', 'Failed to decode token. Please check the token format.');
        }
    };
    fetchToken();
  }, []);

  const { data: doctor } = useSpringBoot(
    () => getDoctorById(id, token),
    [id, token]
  );

  return (
    <SafeAreaView className="w-full h-full bg-white">
      <View className="flex-row mt-10">
        <Link href={"/(tabs)/home"} className='ml-5 bottom-1'>
          <Image
            source={require("../../assets/images/Vector.png")}
            resizeMode='contain'
          />
        </Link>
        <TouchableOpacity
          className="rounded-xl flex-row gap-2 bg-primary-default ml-5 w-[100px] top-0.5"
          onPress={() => {
            if (doctor) {
              // Navigate to the schedule page with the doctor's ID
              // Make sure to replace `SchedulePage` with your actual route
              // For example: `/schedule/${doctor.id}`
              router.push(`/schedule/${doctor.id}`);
            }
          }}
        >
          <Image
            source={require("../../assets/images/Vector (9).png")}
            resizeMode='contain'
            className="w-3.5 h-3.5 bottom-0.5"
          />
          <Text className="font-LS_Regular text-white text-sm bottom-1.5">
            Schedule
          </Text>
        </TouchableOpacity>
      </View>
      <View className="justify-center items-center mt-4">
        <View className="rounded-xl bg-secondary w-[340px] h-[250px]">
          <View className="flex-row gap-3">
            <Image
              source={{ uri: `data:image/jpeg;base64,${doctor?.profilePic}` }}
              resizeMode='contain'
              className="w-[150px] h-[150px] top-5 left-5 rounded-full"
            />
            <View className="flex-col gap-1">
              <View className="bg-primary-default rounded-2xl h-10 w-[140px] justify-center items-center top-5 left-6">
                <Text className="text-white font-LS_Regular text-[14px] tracking-tightest">20 years experience</Text>
              </View>
              <View className="bg-primary-default rounded-2xl w-[140px] justify-center items-center top-5 left-6">
                <Text className='text-white font-LS_Regular text-[14px] p-2'>Focus: The impact of hormonal imbalances on skin conditions, specializing in acne, hirsutism, and other skin disorders.</Text>
              </View>
            </View>
          </View>
          <View className="justify-center items-center">
            <View className="bg-white w-[300px] justify-center items-center mt-9 rounded-lg">
              <Text className="font-LS_Regular text-primary-default text-xl">Dr. {doctor?.fullName}</Text>
              <Text className="font-LS_Regular text-black-default text-sm">{doctor?.specialization}</Text>
            </View>
          </View>
        </View>
      </View>
      <Text className="font-LS_Regular text-primary-default text-xl pl-10 pt-10 pr-10">Profile</Text>
      <Text className="font-LS_Regular text-black-default text-sm pl-10 pr-10 mt">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</Text>
    </SafeAreaView>
  );
};

export default DoctorDetails;
