import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { TextInput } from 'react-native'
import { useState } from 'react'
import { Image } from 'react-native'

const SearchBarr = ({  placeholder, handleChangeText, otherStyles, ...props }) => {
  return (
        <View className="border-2 border-lightGray-default w-[235px] h-[40px] ml-4 mt-3 px-4 bg-secondary rounded-2xl focus:border-lightgray-default ">
            <TextInput
                className="flex-1 text-primary-100 font-LS_Regular text-base"
                placeholder={placeholder}
                placeholderTextColor="#809CFF"
                onChangeText={handleChangeText}
                {...props}
            /> 
            <View className="flex-row gap-[168px]">
            <TouchableOpacity className="w-8 h-8 right-3 bottom-3.5">
            <Image
                source={require("../assets/images/filter.png")}
                resizeMode='contain'
                className="w-8 h-8 "
            />
        </TouchableOpacity>
        <TouchableOpacity className="w-7 h-7 bottom-3 right-3.5 ">
            <Image
                source={require("../assets/images/search.png")}
                resizeMode='contain'
                className="w-7 h-7 "
            />
        </TouchableOpacity>
        </View>
        </View>
        
    
  )
}
export default SearchBarr
