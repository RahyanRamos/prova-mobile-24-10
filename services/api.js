import axios from "axios";

const API_BASE_URL = "http://localhost:4000"; // Ajuste para o IP correto no dispositivo real

// Cria uma instância do Axios com a URL base configurada
const api = axios.create({
  baseURL: API_BASE_URL,
});

export const login = async (username, password) => {
  const response = await api.post("/users/login", { username, password });
  return response.data;
};

export const register = async (username, password) => {
  const response = await api.post("/users/register", { username, password });
  return response.data;
};

export const getItems = async (token) => {
  const response = await api.get("/items", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export const getItemById = async (id, token) => {
  const response = await api.get(`/items/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export const createItem = async (name, token) => {
  const response = await api.post(
    "/items",
    { name },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
};

export const updateItem = async (id, name, token) => {
  const response = await api.put(
    `/items/${id}`,
    { name },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
};

export const deleteItem = async (id, token) => {
  const response = await api.delete(`/items/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export default api;
