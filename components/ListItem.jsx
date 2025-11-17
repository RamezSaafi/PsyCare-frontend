import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';

const ListItem = ({ icon, label, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} className="flex-row items-center p-3">
      <Image source={icon} className="w-11 h-11 mr-5 ml-4 " />
      <Text className="flex-1 text-xl text-black-default font-LS_Regular">{label}</Text>
      <Image source={require("../assets/images/Vector (7).png")} className="mr-4" />
    </TouchableOpacity>
  );
};

export default ListItem;
