import axios from 'axios';

import { setupInterceptors } from './interceptor';

const API = import.meta.env.VITE_API;
const BASE_API_VERSION = "v1";
export const BASE_URL = `${API}/${BASE_API_VERSION}`;
export const api = setupInterceptors(
  axios.create({
    baseURL: BASE_URL,
    withCredentials: true,
  })
);
