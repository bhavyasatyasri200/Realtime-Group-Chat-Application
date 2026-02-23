import React from 'react';
import { useChatStore } from '../store';

export const UserList = () => {
  const users = useChatStore((s) => s.users);

  return (
    <div
      data-testid="user-list"
      className="bg-slate-800 rounded-md p-3 h-48 overflow-y-auto"
    >
      <h2 className="text-sm font-semibold text-slate-200 mb-2">
        Users in room
      </h2>
      <ul className="space-y-1 text-sm">
        {users.map((user) => (
          <li
            key={user}
            data-testid="user-list-item"
            className="px-2 py-1 rounded bg-slate-700 text-slate-100"
          >
            {user}
          </li>
        ))}
      </ul>
    </div>
  );
};

