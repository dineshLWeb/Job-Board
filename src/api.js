import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://www.arbeitnow.com/api/job-board-api",
  timeout: 10000,
});

axiosInstance.interceptors.request.use(
  (config) => {
    // Add custom logic if needed
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle errors globally
    return Promise.reject(error);
  }
);

export default axiosInstance;
