import axios from "axios";

// Axios instance (backend)
const API = axios.create({
  baseURL: "http://localhost:5000",
});

// Candles
export const getCandles = () => API.get("/candles");
export const addCandle = (data) => API.post("/candles", data);
export const updateCandle = (id, data) => API.put(`/candles/${id}`, data);
export const deleteCandle = (id) => API.delete(`/candles/${id}`);

// Scents
export const getScents = () => API.get("/scents");
export const addScent = (data) => API.post("/scents", data);
export const updateScent = (id, data) => API.put(`/scents/${id}`, data);
export const deleteScent = (id) => API.delete(`/scents/${id}`);

// Course registration
export const registerCourse = (data) => API.post("/register-course", data);
export const getRegistrations = () => API.get("/admin/registrations");

// Orders
export const placeOrder = (data) => API.post("/orders", data);
export const getOrders = () => API.get("/admin/orders");

export default API;



