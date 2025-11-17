import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';

const CustomAppointmentButton = ({ title, isActive, onPress }) => {
    return (
        <TouchableOpacity
            className="rounded-xl w-[100px] h-[30px] justify-center items-center ml-3 "
            style={{ backgroundColor: isActive ? "#2260FF" : "#CAD6FF" }}
            onPress={onPress} // Handle the button press
        >
            <Text className="font-LS_Regular text-lg" style={{ color: isActive ? "#ECF1FF" : "#2260FF" }}>
                {title}
            </Text>
        </TouchableOpacity>
    );
};

export default CustomAppointmentButton;
