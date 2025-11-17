import axios from "axios";

const apiManager = axios.create({
    baseURL: 'http://10.0.2.2:8085/api/', // Adjust base URL as needed
    responseType: 'json',
});

// You can set up an interceptor for requests if needed
apiManager.interceptors.request.use((config) => {
    // If you need to add auth headers or modify requests globally
    return config;
}, (error) => {
    return Promise.reject(error);
});

export default apiManager;