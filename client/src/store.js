import { createStore } from 'redux';
import { create } from 'zustand';

// Redux for connection + room meta
const initialState = {
  connected: false,
  username: '',
  room: ''
};

function rootReducer(state = initialState, action) {
  switch (action.type) {
    case 'SET_CONNECTED':
      return { ...state, connected: action.payload };
    case 'SET_USER_ROOM':
      return {
        ...state,
        username: action.payload.username,
        room: action.payload.room
      };
    default:
      return state;
  }
}

export const reduxStore = createStore(rootReducer);

// Zustand for chat data (messages, users, typing)
export const useChatStore = create((set) => ({
  messages: [],
  users: [],
  typingUser: null,
  setMessages: (messages) => set({ messages }),
  addMessage: (message) =>
    set((state) => ({ messages: [...state.messages, message] })),
  setUsers: (users) => set({ users }),
  setTypingUser: (username) => set({ typingUser: username })
}));

