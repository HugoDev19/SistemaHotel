import axios from 'axios';
import { getErrorMessage } from './bookingApi';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  headers: { 'Content-Type': 'application/json' },
});

export async function fetchRoomsCatalog() {
  const { data } = await api.get('/rooms');
  return data;
}

export async function fetchAllRoomsAdmin() {
  const { data } = await api.get('/rooms/manage');
  return data;
}

export async function fetchRoom(roomNumber) {
  const { data } = await api.get(`/rooms/${roomNumber}`);
  return data;
}

export async function createRoom(payload) {
  const { data } = await api.post('/rooms', payload);
  return data;
}

export async function updateRoom(roomNumber, payload) {
  const { data } = await api.put(`/rooms/${roomNumber}`, payload);
  return data;
}

export async function deleteRoom(roomNumber) {
  await api.delete(`/rooms/${roomNumber}`);
}

export { getErrorMessage };
