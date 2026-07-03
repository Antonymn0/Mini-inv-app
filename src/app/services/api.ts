import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://your-api-url.com/api/',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});