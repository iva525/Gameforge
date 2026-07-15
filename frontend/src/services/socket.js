import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const socket = io(SOCKET_URL, {
  reconnection: true,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
  reconnectionAttempts: 5
});

socket.on('connect', () => {
  console.log('✅ Socket connected:', socket.id);
});

socket.on('disconnect', () => {
  console.log('❌ Socket disconnected');
});

// События
socket.on('game:submitted', (data) => {
  console.log('📬 New game submitted:', data);
});

socket.on('game:approved', (data) => {
  console.log('✅ Game approved:', data);
});

socket.on('game:rejected', (data) => {
  console.log('❌ Game rejected:', data);
});

socket.on('notification:new', (data) => {
  console.log('🔔 New notification:', data);
});

export default socket;