import { io } from 'socket.io-client';

// Safely read env variable without assuming Node's `process` global exists
let envUrl = 'http://localhost:4000';
if (
  typeof process !== 'undefined' &&
  process.env &&
  process.env.REACT_APP_SERVER_URL
) {
  envUrl = process.env.REACT_APP_SERVER_URL;
}

const SERVER_URL = envUrl;

let socket;

export function getSocket() {
  if (!socket) {
    socket = io(SERVER_URL, {
      autoConnect: true
    });
  }
  return socket;
}

