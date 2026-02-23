const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CORS_ORIGIN || '*',
    methods: ['GET', 'POST']
  }
});

const PORT = process.env.PORT || 4000;

// In-memory room store
// rooms = { roomName: { users: Map<socketId, username>, messages: [ { author, text, timestamp } ], typing: Set<username> } }
const rooms = {};

app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  socket.on('join_room', ({ username, room }) => {
    if (!username || !room) return;

    if (!rooms[room]) {
      rooms[room] = {
        users: new Map(),
        messages: [],
        typing: new Set()
      };
    }

    // Join socket.io room
    socket.join(room);
    rooms[room].users.set(socket.id, username);

    // Send history to this user
    socket.emit('room_history', {
      room,
      messages: rooms[room].messages
    });

    // Broadcast updated room data
    io.to(room).emit('room_data_update', {
      room,
      users: Array.from(rooms[room].users.values())
    });

    console.log(`User ${username} joined room ${room}`);
  });

  socket.on('send_message', (data) => {
    const { room, author, text } = data || {};
    if (!room || !author || !text || !rooms[room]) return;

    const message = {
      author,
      text,
      timestamp: new Date().toISOString()
    };

    rooms[room].messages.push(message);
    if (rooms[room].messages.length > 50) {
      rooms[room].messages = rooms[room].messages.slice(-50);
    }

    io.to(room).emit('receive_message', message);
  });

  socket.on('typing_start', ({ room, username }) => {
    if (!room || !username || !rooms[room]) return;
    rooms[room].typing.add(username);
    socket.to(room).emit('user_typing', {
      username,
      isTyping: true
    });
  });

  socket.on('typing_stop', ({ room, username }) => {
    if (!room || !username || !rooms[room]) return;
    rooms[room].typing.delete(username);
    socket.to(room).emit('user_typing', {
      username,
      isTyping: false
    });
  });

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);

    // Remove from any rooms
    Object.keys(rooms).forEach((room) => {
      const roomData = rooms[room];
      if (roomData.users.has(socket.id)) {
        const username = roomData.users.get(socket.id);
        roomData.users.delete(socket.id);
        roomData.typing.delete(username);

        io.to(room).emit('room_data_update', {
          room,
          users: Array.from(roomData.users.values())
        });
      }
    });
  });
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

