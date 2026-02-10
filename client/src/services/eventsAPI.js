import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

export const getAllEvents = async () => {
  const response = await axios.get(`${API_BASE}/events`);
  return response.data;
};

export const getEventsByLocation = async (locationId) => {
  const response = await axios.get(`${API_BASE}/events/location/${locationId}`);
  return response.data;
};