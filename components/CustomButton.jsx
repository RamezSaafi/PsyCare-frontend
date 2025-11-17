import { TouchableOpacity, Text, Button } from 'react-native'
import React from 'react'

const CustomButton = ({ title, handlePress, containerStyles, textStyles, isLoading}) => {
  return (
    <TouchableOpacity
    onPress={handlePress}
    activeOpacity={0.7}
    className={` rounded-3xl min-h-[45px] justify-center items-center ${containerStyles} ${isLoading ? 'opacity-50' : ''}`}
    disabled={isLoading}
    >
    <Text className ={`text-2xl font-LS_Regular ${textStyles}`}> 
      {title}
    </Text>
    </TouchableOpacity>
  )
}

export default CustomButton