import { baseUrlObj } from "@/baseUrl";
import CryptoJS from "crypto-js";
const secretKey = baseUrlObj.HMAC_SECRET_KEY; // Shared between client & server



export const generateHmacSignature = (url, method, body) => {
    try {
        const methodName = method.toUpperCase();

    
        const timestamp = Math.floor(Date.now() / 1000); // UNIX timestamp
    
        // Normalize body (ensure it's always a JSON string)
        const requestBody = body && Object.keys(body).length ? JSON.stringify(body) : "{}";
    
        const message = `${methodName}${url}${timestamp}${requestBody}`;
    
    
        // Generate HMAC signature
        const signature = CryptoJS.HmacSHA256(message, secretKey).toString(CryptoJS.enc.Hex);
    
        // console.log('signature', signature)
    
        return { signature, timestamp };
    } catch (error) {
        console.error('Error in generateHmacSignature:', error);
        return { signature: null, timestamp: null };
    }

};