import io from 'socket.io-client';

const socketURL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

export const socket = io(socketURL, {
  auth: {
    token: localStorage.getItem('authToken'),
  },
  reconnection: true,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
  reconnectionAttempts: 5,
});

socket.on('connect', () => {
  console.log('✓ WebSocket connected');
});

socket.on('disconnect', () => {
  console.log('✗ WebSocket disconnected');
});

socket.on('error', (error) => {
  console.error('WebSocket error:', error);
});

export default socket;
