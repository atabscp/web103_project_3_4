import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';  // Change to Render URL later for deployment

export const getAllLocations = async () => {
  const response = await axios.get(`${API_BASE}/locations`);
  return response.data;
};

export const getLocationById = async (id) => {
  const response = await axios.get(`${API_BASE}/locations/${id}`);
  return response.data;
};