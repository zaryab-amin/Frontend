export const QUIZ_URL = import.meta.env.VITE_API;

const BASE_API_VERSION = "v1";

export const BASE_URL = QUIZ_URL;
export const API_URL = `${QUIZ_URL}/${BASE_API_VERSION}`;
