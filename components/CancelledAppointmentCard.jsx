import React from 'react';
import { View, Text, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TouchableOpacity } from 'react-native';

const CancelledAppointmentCard = ({ appointment, userRole }) => {
    const isHealthcareProvider = userRole === 'HEALTHCARE_PROVIDER';

    // Determine the correct profile picture source based on the role
    const profilePic = isHealthcareProvider
        ? appointment.patient?.profilePic  // Healthcare provider sees patient profile picture
        : appointment.doctor?.profilePic;  // Patient sees doctor profile picture

    return (
        <SafeAreaView className="justify-center items-center ">
            <View className="p-3 rounded-xl bg-secondary w-[320px] h-[160px] bottom-7">
                <View className="flex-row">
                    <Image
                        source={{ uri: profilePic 
                            ? `data:image/jpeg;base64,${profilePic}` 
                            : 'data:image/jpeg;base64,defaultImageBase64' }}  // Fallback image
                        resizeMode="contain"
                        className="w-[70px] h-[70px] rounded-full"
                    />
                    <View className="flex-col ml-5">
                        {/* Display name based on role */}
                        <Text className="font-LS_Regular text-xl text-primary-default">
                            {isHealthcareProvider ? appointment.patient?.fullName : `Dr. ${appointment.doctor?.fullName}`}
                        </Text>
                        <Text className="font-LS_SBold text-sm  text-black-default">
                            {isHealthcareProvider ? `Phone Number:  ${appointment.patient?.phoneNum}` : appointment.doctor?.specialization}
                        </Text>
                    </View>
                </View>
                {!isHealthcareProvider && (
                <View className="justify-center items-center top-6">
                        <TouchableOpacity
                            className="bg-primary-default rounded-xl w-[270px] h-[35px] justify-center items-center"
                        >
                            <Text className="text-xl text-white font-LS_Regular">
                                Add Review
                            </Text>
                        </TouchableOpacity>
                        </View>
                    )}
                    {isHealthcareProvider && (
            <View className="justify-center items-center mt-5">
            <TouchableOpacity
            className="bg-primary-default rounded-xl w-[120px] h-[30px] justify-center items-center"
          >
            <Text className="text-xl text-white font-LS_Regular">
              Details
            </Text>
          </TouchableOpacity>
          </View>
            )}
                
            </View>
        </SafeAreaView>
    );
};

export default CancelledAppointmentCard;
