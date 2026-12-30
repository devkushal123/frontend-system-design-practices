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
  const activeRooms = getActiveRooms(io);
console.log('Active rooms count:', activeRooms.length, activeRooms);
  console.log('Connection established', socket.id);
  console.log('Connected sockets:', connectedSockets);

  // Default room taaki user turant kuch test kar sake
  let currentRoom = 'room:general';
  socket.join(currentRoom);

  socket.on('join room', (rawRoom, ack) => {
    console.log('join room request', rawRoom);
    const nextRoom = normalizeRoom(rawRoom);
    console.log('normalized room', nextRoom);
    if (!nextRoom) {
      return ack?.({ ok: false, error: 'Invalid room name' });
    }

    if (currentRoom && currentRoom !== nextRoom) {
      socket.leave(currentRoom);
      socket.to(currentRoom).emit('system message', `${socket.id} left ${currentRoom}`);
    }

    currentRoom = nextRoom;
    socket.join(currentRoom);

    const roomSize = io.sockets.adapter.rooms.get(currentRoom)?.size ?? 0;
    socket.to(currentRoom).emit('system message', `${socket.id} joined ${currentRoom}`);
    ack?.({ ok: true, room: currentRoom, members: roomSize });
  });

  socket.on('chat message', (msg, ack) => {
    const text = typeof msg === 'string' ? msg.trim() : msg?.text?.trim();
    const targetRoom = normalizeRoom(msg?.room) || currentRoom;

    if (!text) {
      return ack?.({ ok: false, error: 'Empty message' });
    }

    const messageObj = {
      id: `${Date.now()}-${socket.id.slice(0, 5)}`,
      room: targetRoom,
      from: socket.id,
      text,
      ts: new Date().toISOString(),
    };

    console.log('received message', messageObj);
    io.to(targetRoom).emit('chat message', messageObj);
    ack?.({ ok: true, id: messageObj.id });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected!', socket.id, socket);
    connectedSockets.delete(socket.id);
  });
});

server.listen(3000, () => {
  console.log('server running at http://localhost:3000');
});