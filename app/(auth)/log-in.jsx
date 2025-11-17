import React, { useState } from 'react';
import { View, Text, ScrollView, Alert, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FormField from '../../components/FormField';
import CustomButton from '../../components/CustomButton';
import ToggleSwitch from '../../components/ToggleSwitch';
import { auth_login } from '../../api/auth_api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, Link } from 'expo-router';

const LogIn = () => {
  const [form, setForm] = useState({
    email: '',
    password: '',
    role: ''
  }); 
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDoctor, setIsDoctor] = useState(false);

  const handleSubmit = async () => {
    if (!form.email || !form.password) {
      Alert.alert('Error', 'Please fill in all the fields');
      return;
    }
    setIsSubmitting(true);
  
    try {
      const result = await auth_login({ ...form, role: isDoctor ? 'HEALTHCARE_PROVIDER' : 'PATIENT' });
      console.log('Login result:', result);
  
      if (result.status === 200) {
        await AsyncStorage.setItem('AccessToken', result.data.token);
        await AsyncStorage.setItem('UserRole', isDoctor ? 'HEALTHCARE_PROVIDER' : 'PATIENT'); // Save the role
  
        console.log('Access token and role saved successfully');
  
        router.replace("/(tabs)/home");  // Redirect to home after login
      } else {
        console.error('Login failed:', result.data.error);
        Alert.alert('Error', result.data.error || 'Login failed');
      }
    } catch (err) {
      console.error('Error during login:', err);
      Alert.alert('Error', 'Failed to login. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
  

  return (
    <SafeAreaView className="bg-white h-full">
      <ScrollView>
        <View className="w-full justify-center px-[30px]  h-full ">
          <Text className='font-LS_Regular text-center font-bold text-[24px] text-primary-default mt-8'>
            Hello!
          </Text>
          <Link href="" className='h-16 w-5'>
            <Image
              source={require("../../assets/images/Vector.png")}
              resizeMode="contain"
            />
          </Link>
          <Text className='font-LS_Regular font-bold text-[24px] mt-12 text-primary-default '>
            Welcome
          </Text>
          <FormField
            title="Email"
            value={form.email}
            handleChangeText={(e) => setForm({ ...form, email: e })}
            otherStyles="mt-7"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <FormField
            title="Password"
            value={form.password}
            handleChangeText={(e) => setForm({ ...form, password: e })}
            otherStyles="mt-7"
            autoCapitalize="none"
          />
          <Text className="text-primary-default font-LS_Regular text-right text-lg">
            Forgot password?
          </Text>
          <View className="flex-row pt-5 justify-between ">
            <Text className="text-black-100 font-LS_Regular text-right text-xl font-bold pt-2">
              Are you a Doctor?
            </Text>
            <ToggleSwitch isEnabled={isDoctor} toggleSwitch={() => setIsDoctor(!isDoctor)} />
          </View>
          <View className="items-center">
            <CustomButton
              title={"Log In"}
              handlePress={handleSubmit}
              containerStyles={"w-[207px] mt-[100px] bg-primary-default"}
              textStyles={"text-white"}
              isLoading={isSubmitting}
            />
          </View>
          <View className="justify-center pt-5 flex-row gap-1">
            <Text className='font-LS_Regular text-black-100'>
              Don't have an account? 
            </Text>
            <Link href="/sign-up" className='font-LS_Regular font-bold text-primary-default'>
              Sign Up
            </Link>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default LogIn;
