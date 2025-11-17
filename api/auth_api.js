import apiManager from "./apiManager";

export const auth_login = async (data) => {
    try {
        const result = await apiManager("auth/authenticate", {
            method: "POST",
            headers: {
                'Content-Type': "application/json"
            },
            data: JSON.stringify(data)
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
export const auth_signup = async (data) => {
    try {
        const result = await apiManager("auth/register", {
            method: "POST",
            headers: {
                'Content-Type': "application/json"
            },
            data: JSON.stringify(data)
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
