import { MealDbApiError } from './apiErrors';

const MEAL_DB_BASE_URL = 'https://www.themealdb.com/api/json/v1/1';
const REQUEST_TIMEOUT_MS = 10000;

// Shared HTTP client for every TheMealDB request in the app.
export const fetchMealDb = async <T>(endpoint: string): Promise<T> => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${MEAL_DB_BASE_URL}/${endpoint}`, {
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new MealDbApiError(
        'http',
        `TheMealDB request failed with status ${response.status}`,
        response.status,
      );
    }

    return response.json() as Promise<T>;
  } catch (error) {
    if (error instanceof MealDbApiError) {
      throw error;
    }

    if (error instanceof Error && error.name === 'AbortError') {
      throw new MealDbApiError(
        'timeout',
        `TheMealDB request timed out after ${REQUEST_TIMEOUT_MS}ms`,
      );
    }

    if (error instanceof TypeError) {
      throw new MealDbApiError(
        'network',
        'Network request failed while calling TheMealDB.',
      );
    }

    throw new MealDbApiError('unknown', 'Unknown TheMealDB request error.');
  } finally {
    clearTimeout(timeoutId);
  }
};
