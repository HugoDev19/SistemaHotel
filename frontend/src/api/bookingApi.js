import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  headers: { 'Content-Type': 'application/json' },
});

export async function createBookingWithFacade(payload) {
  const { data } = await api.post('/bookings', payload);
  return data;
}

export async function createBookingLegacy(payload) {
  const { data } = await api.post('/legacy/bookings', payload);
  return data;
}

export async function getBookingById(id) {
  const { data } = await api.get(`/bookings/${id}`);
  return data;
}

export async function checkAvailability(roomNumber, checkIn, checkOut) {
  const { data } = await api.get('/bookings/availability', {
    params: { roomNumber, checkIn, checkOut },
  });
  return data;
}

// New API: fetch reservations for a client by email
export async function getReservationsByClient(email) {
  const { data } = await api.get('/bookings/by-client', {
    params: { email },
  });
  return data;
}



export async function fetchRooms() {
  const { data } = await api.get('/rooms');
  return data;
}

export { fetchRooms as fetchRoomsCatalog };

export async function fetchSystemStatus() {
  const { data } = await api.get('/system/status');
  return data;
}

export function getErrorMessage(error) {
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  if (error.message) {
    return error.message;
  }
  return 'Error desconocido al comunicarse con el servidor';
}
