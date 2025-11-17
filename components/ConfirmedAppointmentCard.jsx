import React from 'react';
import { View, Text , Image} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TouchableOpacity } from 'react-native';

const ConfirmedAppointmentCard = ({ appointment, userRole }) => {
    const isHealthcareProvider = userRole === 'HEALTHCARE_PROVIDER';

    // Determine the correct profile picture source based on the role
    const profilePic = isHealthcareProvider
        ? appointment.patient?.profilePic  // Healthcare provider sees patient profile picture
        : appointment.doctor?.profilePic;  // Patient sees doctor profile picture

    return (
        <SafeAreaView className=" justify-center items-center  ">
        <View className="p-2  rounded-xl  bg-secondary w-[320px] h-[150px] bottom-7">
            <View className="flex-row">
            <Image
            source={{uri: `data:image/jpeg;base64,${profilePic}` }}
            resizeMode='contain'
            className="w-[65px] h-[65px] rounded-full"
            >
            </Image>
            <View className="flex-col ml-5">
            <Text className="font-LS_Regular text-xl text-primary-default">
                {isHealthcareProvider? appointment.patient?.fullName : appointment.doctor?.fullName}
            </Text>
            <Text className="font-LS_SBold text-sm  text-black-default">
            {isHealthcareProvider? `Phone Number:   ${appointment.patient?.phoneNum}` : appointment.doctor?.specialization}
            </Text>
            </View>
            </View>
            {!isHealthcareProvider && (
            <View className="flex-row justify-center items-center top-5 gap-4">
                <TouchableOpacity
                    className="bg-white  rounded-xl w-[120px] h-[30px] justify-center items-center"
                >    
                <Text className="text-xl text-primary-default font-LS_Regular">
                    Re-Book
                </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    className="bg-primary-default  rounded-xl w-[120px] h-[30px] justify-center items-center"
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

export default ConfirmedAppointmentCard;
