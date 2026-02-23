## Real-time Multi-room Chat Application

This project is a real-time, multi-room group chat application built as a monorepo with a React frontend and a Node.js/Express backend using Socket.IO. It is fully containerized with Docker and orchestrated via `docker-compose`.

### Technologies / Languages Used

- **Node.js + Express.js**: Backend HTTP server and Socket.IO host
- **JavaScript (ES2015+)**: Implementation language for both client and server
- **Socket.IO**: Real-time WebSocket-style communication
- **React**: Frontend UI library
- **Redux**: Global app state for connection/user/room meta
- **Zustand**: Lightweight store for chat data (messages, users, typing)
- **Tailwind CSS**: Utility-first styling
- **Docker & docker-compose**: Containerization and orchestration

### Project Structure

- **`server/`**: Node.js/Express + Socket.IO backend
- **`client/`**: React frontend (Webpack + Babel + Tailwind)
- **`docker-compose.yml`**: Orchestrates `client` and `server` containers
- **`.env.example`**: Example environment configuration

### Environment Variables

Copy `.env.example` to `.env` (root) and adjust as needed.

- **Server**
  - **`PORT`**: Port for the backend server (default: `4000`)
  - **`CORS_ORIGIN`**: Allowed origin for CORS (default: `*` for dev)
- **Client**
  - **`REACT_APP_SERVER_URL`**: URL of the Socket.IO backend (default: `http://localhost:4000` in dev, `http://server:4000` in Docker)

### Backend (server)

- **Entry**: `server/index.js`
- **Key Features**:
  - `/health` endpoint returns **200 OK** with body `OK` for Docker healthcheck.
  - In-memory room store:
    - Tracks users per room.
    - Tracks last **50 messages** per room and serves history on join.
    - Handles typing indicators.
  - Socket.IO events:
    - **`join_room`** (client → server)
    - **`send_message`** (client → server)
    - **`receive_message`** (server → client)
    - **`room_history`** (server → client)
    - **`room_data_update`** (server → client)
    - **`typing_start` / `typing_stop`** (client → server)
    - **`user_typing`** (server → client)

### Frontend (client)

- **Entry**: `client/src/index.jsx`
- **State Management**:
  - **Redux** (`client/src/store.js`):
    - Connection status
    - `username`
    - `room`
  - **Zustand** (`client/src/store.js`):
    - `messages[]`
    - `users[]`
    - `typingUser`
- **Components**:
  - **`JoinForm`**:
    - Shows on load.
    - Inputs:
      - `data-testid="username-input"`
      - `data-testid="room-input"`
    - Button:
      - `data-testid="join-button"`
  - **`ChatPage`**:
    - Shown after joining.
    - Root container: `data-testid="chat-interface"`
    - Contains:
      - **`MessageList`** (`data-testid="message-list"`, each message `data-testid="message"`)
      - **`MessageInput`**:
        - `data-testid="message-input"`
        - `data-testid="send-button"`
      - **`UserList`**:
        - List: `data-testid="user-list"`
        - Items: `data-testid="user-list-item"`
      - **`TypingIndicator`**:
        - `data-testid="typing-indicator"`
        - Displays `&lt;Username&gt; is typing...`

### Docker / docker-compose Usage

Make sure Docker Desktop is running on your machine.

#### 1. Build and Run with docker-compose

From the project root (`C:\Users\Hp\Desktop\chat-application`):

```bash
docker-compose up --build
```

This will:

- Build `server` image from `server/Dockerfile` and expose **port 4000**.
- Build `client` image from `client/Dockerfile` and expose **port 3000**.
- Wait for the server `/health` endpoint to become healthy before starting the client.

Then visit:

- `http://localhost:3000` → React client
- `http://localhost:4000/health` → backend healthcheck

To run in detached mode:

```bash
docker-compose up --build -d
```

To stop:

```bash
docker-compose down
```

#### 2. Check container health status

From the project root:

```bash
docker-compose ps
```

You should see `server` and `client` services with `State` marked as `Up (healthy)` for the server once `/health` is passing.

You can also curl the health endpoint directly:

```bash
curl http://localhost:4000/health
```

Expected output:

```text
OK
```

### Running Locally without Docker (Optional)

#### Backend (server)

```bash
cd server
npm install
npm start
```

Server runs on `http://localhost:4000`.

#### Frontend (client)

Set environment variable (PowerShell example):

```bash
cd client
npm install
$env:REACT_APP_SERVER_URL="http://localhost:4000"
npm start
```

To verify the backend health when running locally:

```bash
curl http://localhost:4000/health
```

Client runs on `http://localhost:3000`.

### Core Behaviors Implemented (Requirement Mapping)

- **Containerization**: `docker-compose up` builds and runs both services, with healthcheck on `/health`.
- **Join Form**:
  - Username + room inputs and join button with required `data-testid`s.
  - On join, form hides; `chat-interface` appears.
- **Send Messages**:
  - Message input + send button; message appears in `message-list` with username + text.
  - Input is cleared after sending.
- **Real-time Messages**:
  - `receive_message` events are appended to the list instantly.
- **User Presence List**:
  - `room_data_update` keeps `user-list` updated as users join/leave.
- **Typing Indicator**:
  - `typing_start` / `typing_stop` → `user_typing` → `typing-indicator` shows/hides.
- **Message History**:
  - Server keeps last 50 messages per room; `room_history` on join populates `message-list`.
- **Auto-scroll**:
  - `MessageList` scrolls to bottom when new messages arrive so latest is visible.

