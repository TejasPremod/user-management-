import axios from 'axios';
import type { User } from '../types/user';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const fetchUsers = async (): Promise<User[]> => {
  const response = await api.get<User[]>('/users');
  return response.data;
};

export const fetchUserById = async (id: number | string): Promise<User> => {
  const response = await api.get<User>(`/users/${id}`);
  return response.data;
};
