import React from 'react';
import type { User } from '../../types/user';
import { UserCard } from './UserCard';

interface UserGridProps {
  users: User[];
}

export const UserGrid: React.FC<UserGridProps> = ({ users }) => {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
};
