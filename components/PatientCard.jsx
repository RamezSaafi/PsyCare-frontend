import { TouchableOpacity, View, Text, Image } from 'react-native';
import { useRouter } from 'expo-router';
const PatientCard = ({ patient }) => {
  const router = useRouter();

  const handlePress = () => {
    
  };

  return (
    <TouchableOpacity onPress={handlePress}>
      <View className="flex-col items-center justify-center px-4 mb-2">
        <View className="bg-secondary w-[320px] h-[74px] rounded-2xl">
          <View className="flex-row gap-5">
            <Image
              source={{ uri: `data:image/jpeg;base64,${patient.profilePic}` }}
              resizeMode='contain'
              className="w-[67px] h-[67px] top-1 left-1 rounded-full"
            />
            <View className="bg-white w-[225px] h-[50px] top-3 rounded-3xl flex-col pl-5">
              <Text className="text-primary-default font-LS_Regular left text-xl"> {patient.fullName}</Text>
              <Text className="text-black-default font-LS_Regular left text-sm">Phone Number:  {patient.phoneNum}</Text>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default PatientCard;
