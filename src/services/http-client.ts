import axios from 'axios';

const httpClient = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status, data } = error.response;
      const message = data?.message || data?.error || error.message || 'Request failed';
      return Promise.reject({
        isNetworkError: false,
        status,
        data,
        message,
        originalError: error,
      });
    }

    if (error.request) {
      return Promise.reject({
        isNetworkError: true,
        message: 'No response received from server',
        originalError: error,
      });
    }

    return Promise.reject({
      isNetworkError: false,
      message: error.message || 'Unknown error',
      originalError: error,
    });
  }
);

export default httpClient;