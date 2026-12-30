const express = require('express');
const http = require('http');
const path = require('path');
const socketio = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new socketio.Server(server);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

const connectedSockets = new Set();

function normalizeRoom(room) {
  if (typeof room !== 'string') return null;
  const trimmed = room.trim().toLowerCase();
  if (!trimmed || trimmed.length > 40) return null;
  return trimmed.startsWith('room:') ? trimmed : `room:${trimmed}`;
}

function normalizeName(name) {
  if (typeof name !== 'string') return null;
  const trimmed = name.trim();
  if (!trimmed || trimmed.length > 30) return null;
  return trimmed;
}

function getActiveRooms(io) {
  const rooms = io.sockets.adapter.rooms;
  const result = [];

  for (const [roomName, socketsSet] of rooms.entries()) {
    // Apni socket.id wale default rooms skip karo
    if (socketsSet.has(roomName)) continue;

    result.push({
      room: roomName,
      members: socketsSet.size,
    });
  }

  return result;
}

io.on('connection', (socket) => {
  connectedSockets.add(socket.id);
  console.log('Connection established', socket.id);
  console.log('Connected sockets:', connectedSockets);

  let currentRoom = null;
  socket.data.username = null;

  socket.on('join room', (payload, ack) => {
    const rawRoom = typeof payload === 'string' ? payload : payload?.room;
    const rawName = typeof payload === 'string' ? socket.data.username : payload?.name;

    const nextRoom = normalizeRoom(rawRoom);
    const nextName = normalizeName(rawName);

    console.log('join room request', { rawRoom, rawName });
    console.log('normalized', { nextRoom, nextName });

    if (!nextName) {
      return ack?.({ ok: false, error: 'Name is required' });
    }
    if (!nextRoom) {
      return ack?.({ ok: false, error: 'Room name is required' });
    }

    const prevName = socket.data.username;
    socket.data.username = nextName;

    const alreadyInRoom =
      currentRoom === nextRoom &&
      socket.rooms.has(nextRoom) &&
      prevName === nextName;

    if (alreadyInRoom) {
      const roomSize = io.sockets.adapter.rooms.get(nextRoom)?.size ?? 0;
      return ack?.({
        ok: true,
        room: nextRoom,
        name: nextName,
        members: roomSize,
        alreadyJoined: true,
      });
    }

    if (currentRoom && currentRoom !== nextRoom) {
      socket.leave(currentRoom);
      socket
        .to(currentRoom)
        .emit('system message', `${prevName || socket.id} left ${currentRoom}`);
    }

    currentRoom = nextRoom;
    socket.join(currentRoom);

    const activeRooms = getActiveRooms(io);
    console.log('Active rooms count:', activeRooms.length, activeRooms);

    const roomSize = io.sockets.adapter.rooms.get(currentRoom)?.size ?? 0;
    socket
      .to(currentRoom)
      .emit('system message', `${nextName} joined ${currentRoom}`);

    ack?.({ ok: true, room: currentRoom, name: nextName, members: roomSize });
  });

  socket.on('chat message', (msg, ack) => {
    const username = normalizeName(socket.data.username || msg?.name);
    if (!username) {
      return ack?.({ ok: false, error: 'Enter your name and join a room first' });
    }

    const text = typeof msg === 'string' ? msg.trim() : msg?.text?.trim();
    const targetRoom = normalizeRoom(msg?.room) || currentRoom;

    if (!targetRoom) {
      return ack?.({ ok: false, error: 'Join a room first' });
    }
    if (!socket.rooms.has(targetRoom)) {
      return ack?.({ ok: false, error: 'You are not in this room' });
    }
    if (!text) {
      return ack?.({ ok: false, error: 'Empty message' });
    }

    const messageObj = {
      id: `${Date.now()}-${socket.id.slice(0, 5)}`,
      room: targetRoom,
      from: socket.id,
      senderName: username,
      text,
      ts: new Date().toISOString(),
    };

    console.log('received message', messageObj);
    io.to(targetRoom).emit('chat message', messageObj);
    ack?.({ ok: true, id: messageObj.id });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected!', socket.id);
    connectedSockets.delete(socket.id);

    if (currentRoom && socket.data.username) {
      socket
        .to(currentRoom)
        .emit('system message', `${socket.data.username} left ${currentRoom}`);
    }
  });
});

server.listen(3000, () => {
  console.log('server running at http://localhost:3000');
});