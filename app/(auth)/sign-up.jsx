import { View, Text, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Image, Alert } from 'react-native'
import FormField from '../../components/FormField'
import CustomButton from '../../components/CustomButton'
import ToggleSwitch from '../../components/ToggleSwitch'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, Link } from 'expo-router'
import { auth_signup } from '../../api/auth_api'

const SignUp = () => {
  const [form, setform] = useState({
    fullName:'',
    email:'',
    phoneNum:'',
    password:'',
    role:''
  }
  )
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDoctor, setIsDoctor] = useState(false);

  const handleSubmit = async () => {
    if (!form.email || !form.password || !form.phoneNum || !form.fullName ) {
      Alert.alert('Error', 'Please fill in all the fields');
      return;
    }
    setIsSubmitting(true);

    try {
      const result = await auth_signup({ ...form, role: isDoctor ? 'HEALTHCARE_PROVIDER' : 'PATIENT' }); 
      console.log('Signup Result:', result);

      if (result.status === 200) {
        await AsyncStorage.setItem('AccessToken', result.data.token);
        console.log('Access token saved successfully');
        router.replace("/(tabs)/home");
      } else {
        console.error('Signup failed:', result.data.error);
        Alert.alert('Error', result.data.error || 'Signup failed'); 
      }
    } catch (err) {
      console.error('Error during Signup:', err);
      Alert.alert('Error', 'Failed to Signup. Please try again.'); 
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <SafeAreaView className="bg-white h-full">
      <ScrollView>
        <View className="w-full justify-center px-[30px]  h-full ">
          <Text className='font-LS_Regular text-center font-bold text-[24px] text-primary-default mt-8'>
            New Account
          </Text>
          <Link href="" className='h-16 w-5'>
          <Image
          source={require("../../assets/images/Vector.png")}
          resizeMode="contain">
          </Image>
          </Link>
          <FormField
          title="Full Name"
          value={form.fullName}
          handleChangeText={(e) => setform({...form,
            fullName:e })}
            otherStyles="mt-7"
          >
          </FormField>
          <FormField
          title="Email"
          value={form.email}
          handleChangeText={(e) => setform({...form,
            email:e })}
            otherStyles="mt-7"
            keyboardType="email-address"
            autoCapitalize="none"
          >
          </FormField>
          <FormField
          title="Mobile Number"
          value={form.phoneNum}
          handleChangeText={(e) => setform({...form,
            phoneNum:e })}
            otherStyles="mt-7"
            keyboardType="numeric"
            autoCapitalize="none"
          >
          </FormField>
          <FormField
          title="Password"
          value={form.password}
          handleChangeText={(e) => setform({...form,
            password:e })}
            otherStyles="mt-7"
            autoCapitalize="none"
          >
          </FormField>
          <View className="flex-row pt-5 justify-between ">
            <Text className="text-black-100 font-LS_Regular text-right text-xl font-bold pt-2">
              Are you a Doctor?
            </Text>
            <ToggleSwitch isEnabled={isDoctor} toggleSwitch={() => setIsDoctor(!isDoctor)} />
          </View>
          <View className="justify-center pt-5 flex-row gap-3">
            <Text className="text-center max-w-[190px] font-LS_Regular">
              By continuing, you agree to <Text className="text-primary-default">Terms of Use</Text> and <Text className="text-primary-default">Privacy Policy</Text>.
            </Text>
            </View>
          <View className="items-center">
          <CustomButton
            title={"Sign Up"}
            handlePress={handleSubmit}
            containerStyles={"w-[207px] mt-4  bg-primary-default"}
            textStyles={"text-white"}
          />
          </View>
          <View className="justify-center pt-5 flex-row gap-1">
          <Text className='font-LS_Regular text-black-100'>
            already have an account? 
          </Text>
          <Link href="/log-in" className=' font-LS_Regular font-bold text-primary-default'>
          Log In
          </Link>
          </View>
        </View>
      </ScrollView>

    </SafeAreaView>
  )
}

export default SignUp