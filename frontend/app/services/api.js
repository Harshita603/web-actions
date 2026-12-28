import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL;
if (!baseURL) throw new Error("VITE_API_URL is not set (see frontend/.env.example)");

export const api = axios.create({ baseURL, timeout: 10000, withCredentials: true });

api.interceptors.response.use(
  (response) => response,
  (error) => {
    error.userMessage = error.response?.data?.message || "Could not reach the server. Please try again.";
    return Promise.reject(error);
  },
);
