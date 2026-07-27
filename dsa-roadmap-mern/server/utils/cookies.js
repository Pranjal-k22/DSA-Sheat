const REFRESH_COOKIE_NAME = 'refreshToken';
const COOKIE_MAX_AGE = 7 * 24 * 60 * 60 * 1000; // 7 days

const getCookieOptions = () => {
  const isProduction = process.env.NODE_ENV === 'production';
  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'strict' : 'lax',
    maxAge: COOKIE_MAX_AGE,
    path: '/'
  };
};

const setRefreshCookie = (res, token) => {
  if (!res || typeof res.cookie !== 'function') return;
  res.cookie(REFRESH_COOKIE_NAME, token, getCookieOptions());
};

const clearRefreshCookie = (res) => {
  if (!res || typeof res.clearCookie !== 'function') return;
  const isProduction = process.env.NODE_ENV === 'production';
  res.clearCookie(REFRESH_COOKIE_NAME, {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'strict' : 'lax',
    path: '/'
  });
};

module.exports = {
  REFRESH_COOKIE_NAME,
  getCookieOptions,
  setRefreshCookie,
  clearRefreshCookie
};
