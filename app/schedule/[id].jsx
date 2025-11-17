import React, { useEffect, useState } from 'react';
import { View, Text, Alert, SafeAreaView, Image, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { useLocalSearchParams, Link } from 'expo-router';
import { getDoctorById } from '../../api/doctor_api';
import useSpringBoot from '../../lib/UseSpringBoot';
import { getToken } from '../../lib/Token';
import { jwtDecode } from 'jwt-decode';
import moment from 'moment';
import { createAppointment } from '../../api/appointment_api';

const Schedule = () => {
  const { id } = useLocalSearchParams();
  const [token, setToken] = useState(null);
  const [appointmentDetails, setAppointmentDetails] = useState({
    date: '',
    time: '',
    notes: ''
  });
  const [patientId, setpatientId] = useState(null)
  const [fullName, setfullName] = useState(null)
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [weekDays, setWeekDays] = useState([]);
  const [timeSlots, setTimeSlots] = useState([]);

  useEffect(() => {
    const fetchToken = async () => {
      try {
        const token = await getToken();
        if (!token) {
          Alert.alert('Error', 'No access token found');
          return;
        }
        setToken(token);
        const decodedToken = jwtDecode(token);
        setfullName(decodedToken.username)
        setpatientId(decodedToken.id)
      } catch (error) {
        console.error('Error decoding token:', error);
        Alert.alert('Error', 'Failed to decode token. Please check the token format.');
      }
    };
    fetchToken();
    generateWeek();
    generateTimeSlots();
  }, []);

  const { data: doctor } = useSpringBoot(
    () => getDoctorById(id, token),
    [id, token]
  );

  const generateWeek = () => {
    const days = [];
    const today = new Date();
    const currentDay = today.getDay(); // 0 is Sunday, 1 is Monday, etc.
  
    for (let i = 1; i <= 6; i++) { // Monday to Saturday
      const day = new Date();
      day.setDate(today.getDate() - currentDay + i);
  
      // Check if today is Tuesday and it's past 3:30 PM
      const isPastToday = i === currentDay && today.getHours() >= 15 && today.getMinutes() > 30;
  
      days.push({
        date: day,
        isPast: i < currentDay || (i === currentDay && isPastToday),
        isToday: i === currentDay && !isPastToday,
      });
    }
    setWeekDays(days);
  };

  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 9; hour < 16; hour++) { // 9 AM to 4 PM
      for (let minute = 0; minute <= 30; minute += 30) {
        const slot = new Date();
        slot.setHours(hour, minute, 0);
        slots.push(slot);
      }
    }
    setTimeSlots(slots);
  };

  const isPastSlot = (slot) => {
    const now = new Date();
    const selectedDate = selectedDay?.date;

    // If no day is selected or the selected day is in the past, mark all slots as past
    if (!selectedDate || selectedDay?.isPast) return true;

    // If the selected day is today, compare the time slot to the current time
    if (selectedDay?.isToday) return slot < now;

    // Otherwise, the time slots are not past
    return false;
};

const handleSchedule = async () => {
  if (!selectedDay || !selectedTime) {
    Alert.alert('Error', 'Please select a day and time.');
    return;
  }

  const appointmentDateTime = new Date(selectedDay.date);
  appointmentDateTime.setHours(selectedTime.getHours(), selectedTime.getMinutes(), 0, 0);

  const appointmentData = {
    patientId: patientId,  // Extracted from the token
    doctorId: id,  // Passed via useLocalSearchParams
    appointmentDateTime: moment(appointmentDateTime).format('DD/MM/YYYY HH:mm'),  // Ensure proper date format
  };

  try {
    const response = await createAppointment(appointmentData, token);  // Assuming createAppointment is the function for API call
    if (response.status === 201) {
      Alert.alert('Success', 'Appointment created successfully!');
    } else {
      Alert.alert('Error', `Failed to create appointment: ${response.data.error}`);
    }
  } catch (error) {
    Alert.alert('Error', 'An unexpected error occurred.');
  }
};


  const renderDay = (day, index) => (
    <TouchableOpacity
      key={index}
      disabled={day.isPast}
      onPress={() => setSelectedDay(day)}
      style={{
        backgroundColor: 
          selectedDay?.date.getTime() === day.date.getTime() 
            ? '#0066ff' 
            : day.isPast 
            ? '#d3d3d3' 
            : '#f0f0f0',
        paddingVertical: 8,
        paddingHorizontal: 5,
        marginHorizontal: 5,
        marginBottom: 10,
        borderRadius: 10,
        width: 55,  // Ensure consistent size
        alignItems: 'center',
      }}
    >
      <Text style={{
        color: 
          day.isPast 
            ? '#a9a9a9' 
            : selectedDay?.date.getTime() === day.date.getTime() 
            ? '#fff' 
            : '#000', 
        fontStyle: "LS_Bold", 
        fontWeight:"bold"
      }}>
        {day.date.getDate()}
      </Text>
      <Text style={{
        color: 
          day.isPast 
            ? '#a9a9a9' 
            : selectedDay?.date.getTime() === day.date.getTime() 
            ? '#fff' 
            : '#000', 
        fontStyle: "LS_Bold", 
        fontWeight:"bold"
      }}>
        {day.date.toLocaleDateString('en-US', { weekday: 'short' })}
      </Text>
    </TouchableOpacity>
  );
  

const renderTimeSlot = (slot, index) => (
  <TouchableOpacity
    key={index}
    disabled={isPastSlot(slot)}
    onPress={() => setSelectedTime(slot)}
    style={{
      backgroundColor: isPastSlot(slot) ? '#d3d3d3' : selectedTime === slot ? '#0066ff' : '#f0f0f0',
      paddingVertical: 10,
      paddingHorizontal: 15,
      marginHorizontal: 5,
      marginBottom: 10,
      borderRadius: 10,
      width: 70,  // Ensure consistent size
      alignItems: 'center',
      justifyContent: 'center'
    }}
  >
    <Text style={{ color: isPastSlot(slot) ? '#a9a9a9' : selectedTime === slot ? '#fff' : '#000', fontStyle: "LS_Bold", fontWeight:"bold" }}>
      {slot.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
    </Text>
  </TouchableOpacity>
);

  

  return (
    <SafeAreaView className="w-full h-full bg-white">
      <ScrollView>
        <View className="flex-row items-center mt-[60px] ">
          <Link href={`/doctor/${id}`} className='ml-5 w-3 h-5'>
            <Image
              source={require("../../assets/images/Vector.png")}
              resizeMode='contain'
              
            />
          </Link>
          <View className="flex-row items-center bg-primary-default rounded-xl p-2 ml-5">
            <Text className="text-sm text-white font-LS_Regular">Dr. {doctor?.fullName}</Text>
          </View>
        </View>

        <View className="mt-5 mx-3">
          <Text className="text-2xl font-LS_Bold mb-3">Available Days</Text>
            <View className="flex-row">
              {weekDays.map((day, index) => renderDay(day, index))}
            </View>
        </View>

        <View className="mt-5 mx-3">
          <Text className="text-2xl  font-LS_Bold mb-3">Available Time Slots</Text>
            <View className="flex-row gap-2 flex-wrap items-center justify-center">
              {timeSlots.map((slot, index) => renderTimeSlot(slot, index))}
            </View>
        </View>

        <View className="mt-5 mx-3">
          <Text className="text-2xl font-LS_Bold mb-3">Patient Details</Text>
            <View className="border-gray-400 border rounded-xl m-2">
            <Text
              className=" mb-4 text-lg font-LS_Regular text-primary-default px-2 ">
              {fullName}
            </Text>
            </View>
            <View className="border-gray-400 border m-2 rounded-xl">
            <TextInput
              className=" text-lg font-LS_Regular text-primary-default mb-4 px-2"
              placeholder="Age"
              value={appointmentDetails.age}
              onChangeText={(text) => setAppointmentDetails({ ...appointmentDetails, age: text })}
              keyboardType='numeric'
            />
            </View>
            <View className="flex-row justify-between mb-4 m-2">
              <TouchableOpacity
                className={`w-[48%] p-3 rounded-lg ${appointmentDetails.gender === 'Male' ? 'bg-primary-default' : 'bg-gray-200'}`}
                onPress={() => setAppointmentDetails({ ...appointmentDetails, gender: 'Male' })}
              >
                <Text className={`text-center ${appointmentDetails.gender === 'Male' ? 'text-white' : 'text-gray-700'}`}>Male</Text>
              </TouchableOpacity>
              <TouchableOpacity
                className={`w-[48%] p-3 rounded-lg ${appointmentDetails.gender === 'Female' ? 'bg-primary-default' : 'bg-gray-200'}`}
                onPress={() => setAppointmentDetails({ ...appointmentDetails, gender: 'Female' })}
              >
                <Text className={`text-center ${appointmentDetails.gender === 'Female' ? 'text-white' : 'text-gray-700'}`}>Female</Text>
              </TouchableOpacity>
            </View>
          </View>

        <View className="mt-5 mx-5 mb-5">
          <TouchableOpacity
            onPress={handleSchedule}
            className="bg-primary-default p-4 rounded-xl"
          >
            <Text className="text-white text-center font-LS_Bold text-lg">Confirm Appointment</Text>
          </TouchableOpacity>
        </View>
        </ScrollView>
    </SafeAreaView>
  );
};

export default Schedule;
