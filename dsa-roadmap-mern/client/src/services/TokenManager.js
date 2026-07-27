/**
 * In-Memory Token Manager
 * Securely holds Access Tokens strictly in memory scope (closure variable).
 * NO JWT tokens are ever saved to localStorage, sessionStorage, or IndexedDB.
 */

let inMemoryAccessToken = null;
let tokenExpiresAt = null;

export const TokenManager = {
  setAccessToken(token, expiresInSeconds = 900) {
    inMemoryAccessToken = token;
    if (token) {
      tokenExpiresAt = Date.now() + expiresInSeconds * 1000;
    } else {
      tokenExpiresAt = null;
    }
  },

  getAccessToken() {
    return inMemoryAccessToken;
  },

  isExpired() {
    if (!inMemoryAccessToken || !tokenExpiresAt) return true;
    // Buffer by 10 seconds before actual expiration
    return Date.now() >= tokenExpiresAt - 10000;
  },

  clear() {
    inMemoryAccessToken = null;
    tokenExpiresAt = null;
  }
};
