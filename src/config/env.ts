const rawApiUrl = import.meta.env.VITE_API_URL;

export const env = {
  apiUrl:
    typeof rawApiUrl === 'string' && rawApiUrl.trim().length > 0
      ? rawApiUrl.trim()
      : 'http://localhost:3000',
} as const;
