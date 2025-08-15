import { useState, useCallback } from 'react';
import axios, { AxiosRequestConfig } from 'axios';

interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
}

export const useApi = <T>(url: string, config: AxiosRequestConfig = {}) => {
  const [response, setResponse] = useState<ApiResponse<T>>({ data: null, error: null, loading: true });

  const fetchData = useCallback(async () => {
    setResponse({ data: null, error: null, loading: true });
    try {
      const result = await axios.get<T>(url, config);
      setResponse({ data: result.data, error: null, loading: false });
    } catch (error: any) {
      setResponse({ data: null, error: error.message, loading: false });
    }
  }, [url, config]);

  return { ...response, refetch: fetchData };
};