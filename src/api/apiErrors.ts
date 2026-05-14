export type MealDbApiErrorCode =
  | 'timeout'
  | 'network'
  | 'http'
  | 'empty'
  | 'unknown';

export class MealDbApiError extends Error {
  code: MealDbApiErrorCode;
  status?: number;

  constructor(code: MealDbApiErrorCode, message: string, status?: number) {
    super(message);
    this.name = 'MealDbApiError';
    this.code = code;
    this.status = status;
  }
}

export const getApiErrorMessage = (error: unknown) => {
  if (error instanceof MealDbApiError) {
    if (error.code === 'timeout') {
      return 'The request took too long. Please try again.';
    }

    if (error.code === 'network') {
      return 'No internet connection or server is unavailable.';
    }

    if (error.code === 'http') {
      if (error.status === 404) {
        return 'Requested data was not found.';
      }

      if ((error.status ?? 0) >= 500) {
        return 'Server error. Please try again later.';
      }

      return 'Request failed. Please try again.';
    }

    if (error.code === 'empty') {
      return 'No data was returned by the server.';
    }
  }

  return 'Something went wrong. Please try again.';
};
