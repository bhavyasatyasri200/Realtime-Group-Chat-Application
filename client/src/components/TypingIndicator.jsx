import React from 'react';
import { useChatStore } from '../store';

export const TypingIndicator = () => {
  const typingUser = useChatStore((s) => s.typingUser);

  if (!typingUser) return null;

  return (
    <div
      data-testid="typing-indicator"
      className="text-xs text-slate-300 mt-1"
    >
      {typingUser} is typing...
    </div>
  );
};

