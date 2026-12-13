import axios, {
  type AxiosError,
  type InternalAxiosRequestConfig,
} from "axios";

const axiosClient = axios.create({
  baseURL: (import.meta as ImportMeta & {
    env: { VITE_API_BASE_URL?: string };
  }).env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// --------------------------------------------------
// Access token stored only in memory
// --------------------------------------------------

let accessToken: string | null = null;

export const setAccessToken = (token: string | null) => {
  accessToken = token;
};

export const getAccessToken = () => {
  return accessToken;
};

// --------------------------------------------------
// Request interceptor
// --------------------------------------------------

axiosClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (accessToken) {
      config.headers.Authorization =
        `Bearer ${accessToken}`;
    }

    return config;
  }
);

// --------------------------------------------------
// Refresh state
// --------------------------------------------------

let refreshPromise: Promise<string> | null = null;

// --------------------------------------------------
// Response interceptor
// --------------------------------------------------

axiosClient.interceptors.response.use(
  (response) => response,

  async (error: AxiosError) => {
    const originalRequest =
      error.config as InternalAxiosRequestConfig & {
        _retry?: boolean;
      };

    // Not a 401
    if (error.response?.status !== 401) {
      return Promise.reject(error);
    }

    // Don't retry the same request repeatedly
    if (originalRequest._retry) {
      return Promise.reject(error);
    }

    // Mark request as retried
    originalRequest._retry = true;

    try {
      // ------------------------------------------------
      // If another request is already refreshing,
      // wait for that same refresh request.
      // ------------------------------------------------

      if (!refreshPromise) {
        refreshPromise = axiosClient
          .post<{ accessToken: string }>(
            "auth/refresh"
          )
          .then((response) => {
            const newToken =
              response.data.accessToken;

            setAccessToken(newToken);

            return newToken;
          })
          .finally(() => {
            refreshPromise = null;
          });
      }

      const newToken =
        await refreshPromise;

      // ------------------------------------------------
      // Retry original request with new token
      // ------------------------------------------------

      originalRequest.headers.Authorization =
        `Bearer ${newToken}`;

      return axiosClient(originalRequest);

    } catch (refreshError) {

      // Refresh failed → session is no longer valid

      setAccessToken(null);

      window.location.replace("/login");

      return Promise.reject(refreshError);
    }
  }
);

export default axiosClient;