import { TOKEN_COOKIE } from './constants';

export function createTokenCookies(token) {
  localStorage.setItem(TOKEN_COOKIE, token);
}

export function removeTokenCookies() {
  localStorage.removeItem(TOKEN_COOKIE);
}

export function getToken() {
  return localStorage.getItem(TOKEN_COOKIE);
}

export function checkCookieExists(key) {
  const cookies = document.cookie.split(';');
  const cookieExists = cookies.some((cookie) => cookie.trim().startsWith(`${key}=`));
  return cookieExists;
}

export function setCookies(key, value) {
  const expirationDate = new Date();
  expirationDate.setDate(expirationDate.getDate() + 10);
  document.cookie = `${key}=${value}; path=/; secure=true; samesite=strict; expires=${expirationDate.toUTCString()};`;
}

export function clearCookie(name) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
};
