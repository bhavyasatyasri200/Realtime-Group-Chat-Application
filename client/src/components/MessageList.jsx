import React, { useEffect, useRef } from 'react';
import { useChatStore } from '../store';

export const MessageList = () => {
  const messages = useChatStore((s) => s.messages);
  const listRef = useRef(null);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight - el.clientHeight;
  }, [messages]);

  return (
    <div
      ref={listRef}
      data-testid="message-list"
      className="flex-1 overflow-y-auto bg-slate-800 rounded-md p-3 space-y-2"
    >
      {messages.map((m, idx) => (
        <div
          key={idx}
          data-testid="message"
          className="text-sm bg-slate-700 rounded-md px-3 py-2"
        >
          <span className="font-semibold text-indigo-300 mr-2">
            {m.author}
          </span>
          <span>{m.text}</span>
        </div>
      ))}
    </div>
  );
};

