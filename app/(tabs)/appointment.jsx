import { View, Text, Image, Alert, ActivityIndicator } from 'react-native';
import React, { useState, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import CustomAppointmentButton from '../../components/CustomAppointmentButton';
import { getAppointmentsByPatientIdAndStatuses,getAppointmentsByDoctorIdAndStatuses } from '../../api/appointment_api';
import { getPatientById } from '../../api/patient_api';
import { jwtDecode } from 'jwt-decode';
import { getToken } from '../../lib/Token';
import { getDoctorById } from '../../api/doctor_api';
import ConfirmedAppointmentCard from '../../components/ConfirmedAppointmentCard';
import CancelledAppointmentCard from '../../components/CancelledAppointmentCard';
import UpcomingAppointmentCard from '../../components/UpcomingAppointmentCard';
import { FlatList } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Appointment = () => {
    const [activeButton, setActiveButton] = useState(1);
    const [token, setToken] = useState(null);
    const [userId, setUserId] = useState(null);
    const [appointments, setAppointments] = useState([]);
    const [userRole, setUserRole] = useState(null);
    const [loading, setLoading] = useState(false); // Loading state
    const [error, setError] = useState(null); // Error state

    // Fetch the user role from AsyncStorage
    useEffect(() => {
        const getUserRole = async () => {
            const role = await AsyncStorage.getItem('UserRole');
            setUserRole(role);
        };
        getUserRole();
    }, []);

    const statuses = {
        1: ["COMPLETED"],
        2: ["PENDING", "CONFIRMED"],
        3: ["CANCELED"],
    };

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

    // Fetch appointments when the active button changes
    useEffect(() => {
      const fetchAppointments = async () => {
          setLoading(true);
          setError(null);
          try {
              if (userId && token) {
                  const selectedStatuses = activeButton !== null ? statuses[activeButton] : statuses[1];
                  
                  // Fetch appointments based on role
                  let fetchedData;
                  if (userRole === 'HEALTHCARE_PROVIDER') {
                      fetchedData = await getAppointmentsByDoctorIdAndStatuses(userId, selectedStatuses, token);
                      const appointmentsData = fetchedData.data || [];
                      setAppointments(appointmentsData);
                      // Fetch patient details for each appointment
                      const patientPromises = appointmentsData.map(async (appointment) => {
                          const patientId = appointment.patientId; // Assuming patientId exists in appointment
                          const patientData = await getPatientById(patientId, token); // New API call
                          return { ...appointment, patient: patientData };
                      });
                      const appointmentsWithPatients = await Promise.all(patientPromises);
                      setAppointments(appointmentsWithPatients);
  
                  } else {
                      fetchedData = await getAppointmentsByPatientIdAndStatuses(userId, selectedStatuses, token);
                      const appointmentsData = fetchedData.data || [];
                      setAppointments(appointmentsData);
                      
                      // For patients, you might already have the doctor data as explained before
                      const doctorPromises = appointmentsData.map(async (appointment) => {
                          const doctorId = appointment.doctorId;
                          const doctorData = await getDoctorById(doctorId, token);
                          return { ...appointment, doctor: doctorData };
                      });
                      const appointmentsWithDoctors = await Promise.all(doctorPromises);
                      setAppointments(appointmentsWithDoctors);
                  }
              }
          } catch (error) {
              console.error('Error fetching appointments:', error);
              setError('Failed to fetch appointments. Please try again.');
          } finally {
              setLoading(false);
          }
      };
      fetchAppointments(appointments);
  }, [activeButton, userId, token, userRole]);
  
  console.log()

    const handleButtonPress = (buttonId) => {
        setActiveButton(buttonId);
    };

    const renderItem = ({ item }) => {
      console.log(item);
      switch (item.status) {
          case 'COMPLETED':
              return <ConfirmedAppointmentCard appointment={item} userRole={userRole} />;
          case 'PENDING':
          case 'CONFIRMED':
              return <UpcomingAppointmentCard appointment={item} userRole={userRole} />;
          case 'CANCELED':
              return <CancelledAppointmentCard appointment={item} userRole={userRole} />;
          default:
              return null;
      }
  };

    return (
        <SafeAreaView className="w-full h-full bg-white">
            <View className="mt-10">
                <Link href="home" className='h-16 w-5 ml-5'>
                    <Image
                        source={require("../../assets/images/Vector.png")}
                        resizeMode='contain'
                        className="ml-5"
                    />
                </Link>
                <View className="justify-center items-center bottom-[65px]">
                    <Text className="font-LS_Bold text-2xl text-primary-default">
                        Appointments
                    </Text>
                </View>
            </View>
            <View className="flex-row bottom-3 items-center justify-center">
                <CustomAppointmentButton
                    title="Completed"
                    isActive={activeButton === 1}
                    onPress={() => handleButtonPress(1)}
                />
                <CustomAppointmentButton
                    title="Upcoming"
                    isActive={activeButton === 2}
                    onPress={() => handleButtonPress(2)}
                />
                <CustomAppointmentButton
                    title="Cancelled"
                    isActive={activeButton === 3}
                    onPress={() => handleButtonPress(3)}
                />
            </View>
            {loading ? (
                <ActivityIndicator size="large" color="#0000ff" />
            ) : error ? (
                <Text className="text-red-500 text-center">{error}</Text>
            ) : appointments.length > 0 ? (
                <FlatList
                    data={appointments}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id.toString()}
                />
            ) : (
                <Text className="text-center text-lg text-secondary">No appointments available.</Text>
            )}
        </SafeAreaView>
    );
};

export default Appointment;
