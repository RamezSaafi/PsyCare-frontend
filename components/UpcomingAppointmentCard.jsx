import React from 'react';
import { View, Text, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TouchableOpacity } from 'react-native';

const UpcomingAppointmentCard = ({ appointment, userRole }) => {
  const isHealthcareProvider = userRole === 'HEALTHCARE_PROVIDER';

    // Determine the correct profile picture source based on the role
    const profilePic = isHealthcareProvider
        ? appointment.patient?.profilePic  // Healthcare provider sees patient profile picture
        : appointment.doctor?.profilePic;  // Patient sees doctor profile pictured
  // Manually parse the date string in DD/MM/YYYY HH:mm format
  const [day, month, year, hours, minutes] = appointment.appointmentDateTime
    .match(/(\d{2})\/(\d{2})\/(\d{4}) (\d{2}):(\d{2})/)
    .slice(1)
    .map(Number);
  
  // Create the date object
  const date = new Date(year, month - 1, day, hours, minutes);

  // Define options for date formatting
  const options = { weekday: 'long', month: 'long', day: 'numeric' };
  const formattedDate = date.toLocaleDateString('en-US', options);

  // Get the hours and minutes
  const startHours = date.getHours();
  const startMinutes = date.getMinutes();
  
  // Add 30 minutes
  const newDate = new Date(date.getTime() + 30 * 60000); // 30 minutes in milliseconds
  const endHours = newDate.getHours();
  const endMinutes = newDate.getMinutes();

  // Determine AM or PM for start time
  const startPeriod = startHours >= 12 ? 'PM' : 'AM';
  const formattedStartTime = `${startHours % 12 || 12}:${startMinutes.toString().padStart(2, '0')} ${startPeriod}`;

  // Determine AM or PM for end time
  const endPeriod = endHours >= 12 ? 'PM' : 'AM';
  const formattedEndTime = `${endHours % 12 || 12}:${endMinutes.toString().padStart(2, '0')} ${endPeriod}`;

  const formattedTime = `${formattedStartTime} - ${formattedEndTime}`;

  return (
    <SafeAreaView className="justify-center items-center ">
      <View className="p-3 rounded-xl bg-secondary w-[320px] h-[170px] bottom-7">
        <View className="flex-row">
          <Image
            source={{ uri: `data:image/jpeg;base64,${profilePic}` }}
            resizeMode='contain'
            className="w-[65px] h-[65px] rounded-full"
          />
          <View className="flex-col ml-5">
            <Text className="font-LS_Regular text-xl text-primary-default">
              {isHealthcareProvider? appointment.patient?.fullName:  `Dr. ${appointment.doctor?.fullName}`}
              
            </Text>
            <Text className="font-LS_SBold text-sm  text-black-default">
              {isHealthcareProvider ? `Phone Number:  ${appointment.patient?.phoneNum}` : appointment.doctor?.specialization}
            </Text>
          </View>
        </View>
        <View className="flex-row justify-center items-center gap-2 mt-1">
          <View className="flex-row gap-2 bg-white rounded-xl items-center justify-center w-[140px] h-[25px]">
            <Image
              source={require("../assets/images/date.png")}
              resizeMode='contain'
              className="w-[15px] h-[15px] bottom-1 rounded-full"
            />
            <Text className="text-xs text-primary-default font-LS_Regular bottom-1">
              {formattedDate}
            </Text>
          </View>
          <View className="flex-row gap-2 bg-white rounded-xl justify-center items-center w-[135px]">
            <Image
              source={require("../assets/images/time.png")}
              resizeMode='contain'
              className="w-[15px] h-[15px] bottom-1"
            />
            <Text className="text-xs text-primary-default font-LS_Regular bottom-1">
              {formattedTime}
            </Text>
          </View>
        </View>
        <View className="flex-row justify-center items-center top-3 gap-4">
          <TouchableOpacity
            className="bg-primary-default rounded-xl w-[120px] h-[30px] justify-center items-center"
          >
            <Text className="text-xl text-white font-LS_Regular">
              Details
            </Text>
          </TouchableOpacity>
          <Image
            source={require("../assets/images/confirm.png")}
            resizeMode='contain'
            className="w-[27px] h-[27px]"
          />
          <Image
            source={require("../assets/images/cancel.png")}
            resizeMode='contain'
            className="w-[27px] h-[27px]"
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default UpcomingAppointmentCard;