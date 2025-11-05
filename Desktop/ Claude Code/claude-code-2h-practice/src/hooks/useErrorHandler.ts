import { useState, useCallback } from 'react';
import { UseErrorHandlerResult } from '../types/todo';

export const useErrorHandler = (): UseErrorHandlerResult => {
  const [error, setError] = useState<Error | null>(null);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const retry = useCallback(() => {
    setError(null);
  }, []);

  const handleError = useCallback((newError: Error | null) => {
    setError(newError);
    
    if (newError) {
      console.error('Error occurred:', newError);
    }
  }, []);

  return {
    error,
    setError: handleError,
    clearError,
    retry
  };
};

export const useAsyncError = () => {
  const [, setError] = useState();
  
  return useCallback((error: Error) => {
    setError(() => {
      throw error;
    });
  }, []);
};