// lib/axiosInstance.js
import { baseUrl } from '@/baseUrl';
import axios from 'axios';
import { generateHmacSignature } from './generateHMAC';

// console.log('baseUrl.baseUrl', baseUrl.baseUrl)
const axiosInstance = axios.create({
    baseURL: `${baseUrl.baseUrl}`, // Replace with your API base URL
    // timeout: 1000,
    // headers: { 'Content-Type': 'application/json' },
    // headers: { 'Content-Type': 'Authorization' }
});

// Add a request interceptor
axiosInstance.interceptors.request.use(
    function (config) {

        const { method, data, url } = config;

        if (
            url.includes("/global/app/v1/google/getLatLongChauffeur") ||
            url.includes("/global/app/v1/google")
          ){
              // Ensure `data` is an object, otherwise default to empty object
              const body = typeof data === "object" ? data : {};
          
              // Generate HMAC signature
              const { signature, timestamp } = generateHmacSignature(url, method, body);
          
              // Attach headers dynamically
              config.headers["X-Timestamp"] = timestamp;
              config.headers["X-Signature"] = signature;
            }

        // const credentials = btoa(`harsh:123`);


        // config.headers.Authorization = `Basic ${credentials}`;

        // If you plan to use an authentication token
        // const token = localStorage.getItem('authToken'); // Retrieve auth token from localStorage
        // if (token) {
        //     config.headers.Authorization = `Bearer ${token}`; // Use Bearer token if applicable
        // } else {
        //     // For Basic Auth, if needed:
        // }
        const credentials = btoa(`harsh:123`);

        // console.log(credentials , "credentials")
        config.headers.Authorization = `Basic ${credentials}`;

        return config;

    },
    function (error) {
        // Handle the error
        return Promise.reject(error);
    }
);

export default axiosInstance;