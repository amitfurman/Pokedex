
interface NetworkError {
  message?: string;
  status?: number;
}

interface RTKQueryError {
  status?: string | number;
  error?: NetworkError;
  message?: string;
  data?: unknown;
}

/**
 * Check if the current network error is due to connectivity issues
 */
export const isNetworkError = (error: unknown): error is NetworkError => {
  if (!error || typeof error !== 'object') return false;
  
  const networkErrorMessages = [
    'network request failed',
    'network error',
    'fetch error',
    'unable to connect',
    'connection refused',
    'no internet',
    'offline',
  ];

  const typedError = error as NetworkError;
  const errorMessage = typedError.message?.toLowerCase() || '';
  const errorStatus = typedError.status;

  const hasNetworkMessage = networkErrorMessages.some(msg => 
    errorMessage.includes(msg)
  );

  const isNetworkStatus = errorStatus === 0 || (typeof errorStatus === 'number' && errorStatus >= 500);

  return hasNetworkMessage || isNetworkStatus;
};

/**
 * Check if an RTK Query error is a network/fetch error
 */
export const isRTKNetworkError = (error: unknown): error is RTKQueryError => {
  if (!error || typeof error !== 'object') return false;
  
  const typedError = error as RTKQueryError;
  
  if (typedError.status === 'FETCH_ERROR' || typedError.status === 'PARSING_ERROR') {
    return true;
  }
  
  if (typedError.error && isNetworkError(typedError.error)) {
    return true;
  }
  
  return false;
};

/**
 * Get a user-friendly message for RTK Query errors
 */
export const getRTKErrorMessage = (error: unknown, dataType: string = 'data'): string => {
  if (isRTKNetworkError(error)) {
    return `${dataType} not available offline`;
  }
  
  const typedError = error as RTKQueryError;
  return typedError.message || `Failed to load ${dataType}`;
};
