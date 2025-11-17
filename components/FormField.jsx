import { View, Text } from 'react-native'
import React from 'react'
import { TextInput } from 'react-native'
import { useState } from 'react'

const FormField = ({title, value, placeholder, handleChangeText, otherStyles, ...props }) => {
    const [showPassword, setshowPassword] = useState(false)
  return (
    <View className={`space-y-2 ${otherStyles}`}>
      <Text className="text-black font-LS_Regular font-bold text-[20px] ">
        {title}</Text>
        <View className="border-2 border-lightGray-default w-full h-[45px] px-4 bg-lightGray-100 rounded-2xl focus:border-lightgray-default ">
            <TextInput
                className="flex-1 text-primary-100 font-LS_Regular text-base"
                value={value}
                placeholder={placeholder}
                placeholderTextColor="#809CFF"
                onChangeText={handleChangeText}
                secureTextEntry={title ==='Password' && !showPassword}
                {...props}
            /> 
        </View>
    </View>
  )
}

export default FormField