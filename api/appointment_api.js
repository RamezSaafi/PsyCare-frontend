import apiManager from "./apiManager";

export const getAppointmentById = async (id,token) => {
    try {
        const result = await apiManager(`appointments/${id}`, {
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

export const getAllAppointments = async (token) => {
    try {
        const result = await apiManager(`appointments`, {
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

export const createAppointment = async (data, token) => {
    try {
        const result = await apiManager(`appointments`, {
            method: "POST",
            headers: {
                'Content-Type': "application/json",
                'Authorization': `Bearer ${token}`
            },
            data: JSON.stringify(data)
        });
        return {
            status: result.status,
            data: result.data
        }; // Return the status and the result data
    } catch (error) {
        if (error.response) {
            // If the error has a response, return the status and error data
            return {
                status: error.response.status,
                data: error.response.data
            };
        } else if (error.request) {
            // If the error has a request but no response
            return {
                status: 500,
                data: { error: "No response received from server" }
            };
        } else {
            // If there's an error in setting up the request
            return {
                status: 500,
                data: { error: error.message }
            };
        }
    }
};


export const updateAppointment = async (id, newAppointment,token) => {
    try {
        const result = await apiManager(`appointments/${id}`, {
            method: "PUT",
            headers: {
                'Content-Type': "application/json",
                'Authorization': `Bearer ${token}`
            },
            data: JSON.stringify(newAppointment)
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


export const deleteAppointment = async (id,token) => {
    try {
        const result = await apiManager(`appointments/${id}`, {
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

export const confirmAppointment = async (id, token) => {
    try {
        const result = await apiManager(`appointments/${id}/confirm`, {
            method: "PUT",
            headers: {
                'Content-Type': "application/json",
                'Authorization': `Bearer ${token}`
            },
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

export const cancelAppointment = async (id, token) => {
    try {
        const result = await apiManager(`appointments/${id}/cancel`, {
            method: "PUT",
            headers: {
                'Content-Type': "application/json",
                'Authorization': `Bearer ${token}`
            },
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
export const completedAppointment = async (id, token) => {
    try {
        const result = await apiManager(`appointments/${id}/completed`, {
            method: "PUT",
            headers: {
                'Content-Type': "application/json",
                'Authorization': `Bearer ${token}`
            },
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

export const getAppointmentsByPatientIdAndStatuses = async (id, statuses, token) => {
    try {
        const result = await apiManager(`appointments/patient/${id}/statuses?statuses=${statuses.join(',')}`, {
            method: "GET",
            headers: {
                'Content-Type': "application/json",
                'Authorization': `Bearer ${token}`
            },
        });

        return result; // Return the entire result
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
export const getAppointmentsByDoctorIdAndStatuses = async (id, statuses, token) => {
    try {
        const result = await apiManager(`appointments/doctor/${id}/statuses?statuses=${statuses.join(',')}`, {
            method: "GET",
            headers: {
                'Content-Type': "application/json",
                'Authorization': `Bearer ${token}`
            },
        });

        return result; // Return the entire result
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
