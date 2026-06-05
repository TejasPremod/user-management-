import React, { createContext, useContext, useState, useCallback } from 'react';
import type { User } from '../types/user';
import { fetchUsers as fetchUsersApi } from '../services/api';

interface UserContextType {
  users: User[];
  loading: boolean;
  error: string | null;
  loadUsers: (force?: boolean) => Promise<void>;
  getUserById: (id: number) => User | undefined;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadUsers = useCallback(async (force = false) => {
    // If we already have users and aren't forcing, do not refetch
    if (users.length > 0 && !force) return;

    setLoading(true);
    setError(null);
    try {
      const data = await fetchUsersApi();
      setUsers(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch users. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [users.length]);

  const getUserById = useCallback((id: number) => {
    return users.find((user) => user.id === id);
  }, [users]);

  return (
    <UserContext.Provider value={{ users, loading, error, loadUsers, getUserById }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUsers = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUsers must be used within a UserProvider');
  }
  return context;
};
