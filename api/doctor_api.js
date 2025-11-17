import apiManager from "./apiManager";

export const getDoctorById = async (id,token) => {
    try {
        const result = await apiManager(`doctors/${id}`, {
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

export const getAllDoctors = async (token) => {
    try {
        const result = await apiManager(`doctors`, {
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

export const uploadProfilePic = async (id,profilePic,token) => {
    try {
        const result = await apiManager(`doctors/${id}/upload`, {
            method: "POST",
            headers: {
                'Content-Type': "application/json",
                'Authorization': `Bearer ${token}`
            },
            data: JSON.stringify(profilePic)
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

export const updateProfile = async (id, newDoctor, token) => {
    try {
        const result = await apiManager(`doctors/${id}/updateProfile`, {
            method: "PUT",
            headers: {
                'Content-Type': "application/json",
                'Authorization': `Bearer ${token}`
            },
            data: JSON.stringify(newDoctor)
        });

        return result.data.data; // Return the entire result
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


export const deleteDoctor = async (id,token) => {
    try {
        const result = await apiManager(`doctors/${id}`, {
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
