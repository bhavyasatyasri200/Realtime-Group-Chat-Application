import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { getSocket } from '../socket';

export const JoinForm = ({ onJoined }) => {
  const [username, setUsername] = useState('');
  const [room, setRoom] = useState('');
  const dispatch = useDispatch();

  const handleJoin = (e) => {
    e.preventDefault();
    if (!username.trim() || !room.trim()) return;

    const socket = getSocket();
    dispatch({ type: 'SET_USER_ROOM', payload: { username, room } });

    socket.emit('join_room', { username, room });
    onJoined({ username, room });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">
      <form
        onSubmit={handleJoin}
        className="bg-slate-800 p-8 rounded-xl shadow-xl w-full max-w-md space-y-4"
      >
        <h1 className="text-2xl font-semibold text-center text-slate-50 mb-2">
          Join a Chat Room
        </h1>
        <div>
          <label className="block text-sm text-slate-300 mb-1">
            Username
          </label>
          <input
            data-testid="username-input"
            className="w-full px-3 py-2 rounded-md bg-slate-700 text-slate-50 outline-none focus:ring-2 focus:ring-indigo-500"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm text-slate-300 mb-1">Room</label>
          <input
            data-testid="room-input"
            className="w-full px-3 py-2 rounded-md bg-slate-700 text-slate-50 outline-none focus:ring-2 focus:ring-indigo-500"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
          />
        </div>
        <button
          data-testid="join-button"
          type="submit"
          className="w-full py-2 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition"
        >
          Join
        </button>
      </form>
    </div>
  );
};

