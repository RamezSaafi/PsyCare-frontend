import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const logout = async () => {
    try {
        await AsyncStorage.removeItem('AccessToken');
        console.log("Token successfully removed from AsyncStorage.");

        router.replace('/');
        console.log("Navigation to '/' has been triggered.");
    } catch (error) {
        console.error('Error during logout:', error);
    }
};
