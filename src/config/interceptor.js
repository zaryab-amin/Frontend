import { datadogRum } from '@datadog/browser-rum';
import { clearCookie, getToken, removeTokenCookies } from '../utils/tokenUtils';

export function setAuthorizationHeader(request, token) {
  request.headers = {
    ...(request.headers || {}),
    Authorization: `Bearer ${token}`,
  };
}

function onRequest(config) {
  const token = getToken();
  if (token) {
    setAuthorizationHeader(config, token);
  }
  return config;
}

async function onRequestError(error) {
  datadogRum.addError(error);
  return Promise.reject(error);
}

function onResponse(response) {
  return response;
}

async function onResponseError(error) {
  datadogRum.addError(error);
  const { protocol } = window.location;
  const domainWithPort = window.location.host;

  const responseData = error.response?.data;

  if (error.response?.status === 401) {
    // if (responseData.status === 'ACCESS_DENIED') {
    //   const baseURL = `${protocol}//${domainWithPort}/access-denied`;
    //   window.location.replace(baseURL);
    // }

    if (responseData.code === 401) {
      removeTokenCookies();
      clearCookie("token");
      const baseURL = `${protocol}//${domainWithPort}`;
      window.location.replace(baseURL);
    }
  } else if (error.response?.status === 429) {
    // removeTokenCookies();
    removeTokenCookies();
    clearCookie("token");
    // Log the base URL to the console
    const baseURL = `${protocol}//${domainWithPort}/rate-limit`;
    window.location.replace(baseURL);
  } else if (error.response?.status === 403) {
    // removeTokenCookies();
    removeTokenCookies();
    clearCookie("token");
    // Log the base URL to the console
    const baseURL = `${protocol}//${domainWithPort}/unauthorized`;
    window.location.replace(baseURL);
  }


  return Promise.reject(error);
}

export function setupInterceptors(axiosInstance) {
  axiosInstance.interceptors.request.use(onRequest, onRequestError);
  axiosInstance.interceptors.response.use(onResponse, onResponseError);
  return axiosInstance;
}
