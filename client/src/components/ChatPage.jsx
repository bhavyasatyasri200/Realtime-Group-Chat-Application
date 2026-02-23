import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getSocket } from '../socket';
import { useChatStore } from '../store';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';
import { UserList } from './UserList';
import { TypingIndicator } from './TypingIndicator';

export const ChatPage = () => {
  const { username, room } = useSelector((state) => state);
  const dispatch = useDispatch();
  const setMessages = useChatStore((s) => s.setMessages);
  const addMessage = useChatStore((s) => s.addMessage);
  const setUsers = useChatStore((s) => s.setUsers);
  const setTypingUser = useChatStore((s) => s.setTypingUser);

  useEffect(() => {
    const socket = getSocket();

    const handleConnect = () => {
      dispatch({ type: 'SET_CONNECTED', payload: true });
    };
    const handleDisconnect = () => {
      dispatch({ type: 'SET_CONNECTED', payload: false });
    };

    const handleHistory = ({ messages }) => {
      setMessages(messages || []);
    };

    const handleReceive = (message) => {
      addMessage(message);
    };

    const handleRoomData = ({ users }) => {
      setUsers(users || []);
    };

    const handleUserTyping = ({ username: typingName, isTyping }) => {
      if (isTyping) {
        setTypingUser(typingName);
      } else {
        setTypingUser(null);
      }
    };

    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);
    socket.on('room_history', handleHistory);
    socket.on('receive_message', handleReceive);
    socket.on('room_data_update', handleRoomData);
    socket.on('user_typing', handleUserTyping);

    return () => {
      socket.off('connect', handleConnect);
      socket.off('disconnect', handleDisconnect);
      socket.off('room_history', handleHistory);
      socket.off('receive_message', handleReceive);
      socket.off('room_data_update', handleRoomData);
      socket.off('user_typing', handleUserTyping);
    };
  }, [addMessage, dispatch, setMessages, setTypingUser, setUsers]);

  return (
    <div
      data-testid="chat-interface"
      className="min-h-screen flex items-center justify-center bg-slate-900 px-4"
    >
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-3 flex flex-col h-[70vh]">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-xl font-semibold text-slate-50">
                Room: {room}
              </h1>
              <p className="text-sm text-slate-400">Logged in as {username}</p>
            </div>
          </div>
          <MessageList />
          <TypingIndicator />
          <MessageInput username={username} room={room} />
        </div>
        <div className="md:col-span-1">
          <UserList />
        </div>
      </div>
    </div>
  );
};

