import AsyncStorage from '@react-native-async-storage/async-storage';

export const getToken = async () => {
    try {
        const token = await AsyncStorage.getItem('AccessToken');
        if (token) {
            return token; // Return the token if it exists
        } else {
            console.error('No access token found');
            return null; // Return null if no token is found
        }
    } catch (error) {
        console.error('Error retrieving token:', error);
        return null; // Return null in case of an error
    }
};