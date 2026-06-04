const rawApiUrl = process.env.REACT_APP_API_URL?.trim() || '';
const normalizedApiUrl = rawApiUrl.replace(/\/+$/, '');

export const getApiUrl = (path: string): string => {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  return normalizedApiUrl
    ? `${normalizedApiUrl}${normalizedPath}`
    : normalizedPath;
};