import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import './index.css';
import { reduxStore } from './store';
import { JoinForm } from './components/JoinForm';
import { ChatPage } from './components/ChatPage';

const App = () => {
  const [joined, setJoined] = useState(false);

  return joined ? <ChatPage /> : <JoinForm onJoined={() => setJoined(true)} />;
};

const rootElement = document.getElementById('root');
const root = createRoot(rootElement);

root.render(
  <Provider store={reduxStore}>
    <App />
  </Provider>
);

