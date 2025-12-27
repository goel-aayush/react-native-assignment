// src/utils/errorHandler.ts
import { AxiosError } from "axios";


export const parseApiError = (error: any): string => {
  // If the error is an Axios error with a response from the server
  if (error.isAxiosError) {
    const axiosError = error as AxiosError<{ message?: string }>;

    // Handle responses
    if (axiosError.response) {
      return (
        axiosError.response.data?.message || 
        `Server Error: ${axiosError.response.status}`
      );
    }
    
    // Handle Network errors (User is offline or server is down)
    if (axiosError.request) {
      return "Network error: Please check your internet connection.";
    }
  }

  // Fallback for generic errors
  return error.message || "An unexpected error occurred. Please try again.";
};