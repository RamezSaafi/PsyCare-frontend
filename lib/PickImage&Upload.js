import * as ImagePicker from 'expo-image-picker';
import { uploadProfilePic } from '../api/patient_api';

export const pickImageAndUpload = async (id, token) => {
    // Request permission to access the media library
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    console.log("Permission granted:", permissionResult.granted);

    if (!permissionResult.granted) {
        console.log("Permissions not granted, exiting.");
        return;
    }

    // Launch the image picker
    const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.All,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
    });

    console.log("Image Picker Response:", result); // Log the entire response

    if (result.canceled) {
        console.log('User cancelled image picker');
        return;
    }

    // Access the URI from the first asset
    const imageUri = result.assets[0]?.uri;
    console.log('Image URI:', imageUri);

    // Check if the URI is defined
    if (!imageUri) {
        console.log('Image URI is undefined');
        return;
    }

    // Prepare the form data for uploading
    const formData = new FormData();
    formData.append('profilePic', {
        uri: imageUri,
        type: 'image/png', // Adjust based on the file type
        name: result.assets[0]?.fileName || 'profile-pic.png',
    });
    
    try {
        const uploadResult = await uploadProfilePic(id, formData, token);
        console.log('Upload success:', uploadResult);
    } catch (error) {
        console.error('Upload failed:', error);
    }
};
