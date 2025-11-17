import apiManager from "./apiManager";

export const getPatientById = async (id,token) => {
    try {
        const result = await apiManager(`patients/${id}`, {
            method: "GET",
            headers: {
                'Content-Type': "application/json",
                'Authorization': `Bearer ${token}`
            }
        });
        return result.data; 
    } catch (error) {
        if (error.response) {
            return error.response;
        } else if (error.request) {
            return { status: 500, data: { error: "No response received from server" } };
        } else {
            return { status: 500, data: { error: error.message } };
        }
    }
};

export const getAllPatients = async (token) => {
    try {
        const result = await apiManager(`patients`, {
            method: "GET",
            headers: {
                'Content-Type': "application/json",
                'Authorization': `Bearer ${token}`
            }
        });
        return result.data; // Return the entire result
    } catch (error) {
        if (error.response) {
            return error.response;
        } else if (error.request) {
            return { status: 500, data: { error: "No response received from server" } };
        } else {
            return { status: 500, data: { error: error.message } };
        }
    }
};

export const uploadProfilePic = async (id, profilePic, token) => {
    try {
        const formData = new FormData();
        formData.append('profilePic', {
            uri: profilePic.uri,
            type: profilePic.type || 'image/jpeg', // Ensure type is set correctly
            name: profilePic.fileName || 'profile-pic.jpg', // Use actual file name if available
        });

        const result = await apiManager.post(`patients/${id}/upload`, formData, {
            headers: {
                'Authorization': `Bearer ${token}`,
                // No need to set Content-Type, Axios does this automatically
            },
        });

        return result.data; // Return the entire result
    } catch (error) {
        if (error.response) {
            return error.response.data; // Return response data from the server
        } else if (error.request) {
            return { status: 500, data: { error: "No response received from server" } };
        } else {
            return { status: 500, data: { error: error.message } };
        }
    }
};


export const updateProfile = async (id, newPatient, token) => {
    try {
        const result = await apiManager(`patients/${id}/updateProfile`, {
            method: "PUT",
            headers: {
                'Content-Type': "application/json",
                'Authorization': `Bearer ${token}`
            },
            data: JSON.stringify(newPatient)
        });

        return result.data; // Return the entire result
    } catch (error) {
        if (error.response) {
            return error.response;
        } else if (error.request) {
            return { status: 500, data: { error: "No response received from server" } };
        } else {
            return { status: 500, data: { error: error.message } };
        }
    }
};


export const deletePatient = async (id,token) => {
    try {
        const result = await apiManager(`patients/${id}`, {
            method: "DELETE",
            headers: {
                'Content-Type': "application/json",
                'Authorization': `Bearer ${token}`
            }
        });
        return result.data; // Return the entire result
    } catch (error) {
        if (error.response) {
            return error.response;
        } else if (error.request) {
            return { status: 500, data: { error: "No response received from server" } };
        } else {
            return { status: 500, data: { error: error.message } };
        }
    }
};
