import React, { useState, useEffect, useRef } from 'react';
import { getSocket } from '../socket';

export const MessageInput = ({ username, room }) => {
  const [text, setText] = useState('');
  const socket = getSocket();
  const typing = useRef(false);
  const timeoutRef = useRef(null);

  const sendTyping = (isTyping) => {
    const event = isTyping ? 'typing_start' : 'typing_stop';
    socket.emit(event, { room, username });
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setText(value);

    if (!typing.current) {
      typing.current = true;
      sendTyping(true);
    }

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      typing.current = false;
      sendTyping(false);
    }, 1500);
  };

  useEffect(() => {
    return () => {
      if (typing.current) {
        sendTyping(false);
      }
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleSend = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    socket.emit('send_message', {
      room,
      author: username,
      text: trimmed
    });
    setText('');
  };

  return (
    <form onSubmit={handleSend} className="flex gap-2 mt-2">
      <input
        data-testid="message-input"
        className="flex-1 px-3 py-2 rounded-md bg-slate-700 text-slate-50 outline-none focus:ring-2 focus:ring-indigo-500"
        value={text}
        onChange={handleChange}
        placeholder="Type a message..."
      />
      <button
        data-testid="send-button"
        type="submit"
        className="px-4 py-2 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition"
      >
        Send
      </button>
    </form>
  );
};

