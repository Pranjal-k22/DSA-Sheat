import { TokenManager } from '../services/TokenManager';

let isRefreshing = false;
let refreshSubscribers = [];

function subscribeTokenRefresh(cb) {
  refreshSubscribers.push(cb);
}

function onRefreshed(token) {
  refreshSubscribers.map(cb => cb(token));
  refreshSubscribers = [];
}

/**
 * Standardized Fetch Wrapper acting as an Axios-like HTTP Client with Interceptors
 */
export async function apiFetch(url, options = {}) {
  const defaultHeaders = {
    'Content-Type': 'application/json',
    ...options.headers
  };

  const token = TokenManager.getAccessToken();
  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  const fetchOptions = {
    ...options,
    headers: defaultHeaders,
    credentials: 'include' // Always send HttpOnly refresh cookies
  };

  try {
    let response = await fetch(url, fetchOptions);

    // Handle 401 Unauthorized with Refresh Flow (except on login/refresh endpoints)
    if (response.status === 401 && !url.includes('/auth/login') && !url.includes('/auth/refresh')) {
      if (!isRefreshing) {
        isRefreshing = true;

        try {
          const refreshRes = await fetch('/api/v1/auth/refresh', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include'
          });

          const refreshData = await refreshRes.json();

          if (refreshRes.ok && refreshData.data?.accessToken) {
            const newToken = refreshData.data.accessToken;
            TokenManager.setAccessToken(newToken);
            isRefreshing = false;
            onRefreshed(newToken);

            // Retry original request with new token
            fetchOptions.headers['Authorization'] = `Bearer ${newToken}`;
            return await fetch(url, fetchOptions);
          } else {
            isRefreshing = false;
            TokenManager.clear();
            window.dispatchEvent(new Event('auth:session-expired'));
          }
        } catch (err) {
          isRefreshing = false;
          TokenManager.clear();
          window.dispatchEvent(new Event('auth:session-expired'));
        }
      } else {
        // Queue concurrent requests while token is actively refreshing
        return new Promise(resolve => {
          subscribeTokenRefresh(newToken => {
            fetchOptions.headers['Authorization'] = `Bearer ${newToken}`;
            resolve(fetch(url, fetchOptions));
          });
        });
      }
    }

    return response;
  } catch (err) {
    throw err;
  }
}
