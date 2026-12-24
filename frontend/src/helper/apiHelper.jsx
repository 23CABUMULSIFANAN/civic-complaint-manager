import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  headers: { "Content-Type": "application/json" },
});

// Token irundha ovvoru request-layum Bearer header add aagum
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Backend error-ah padikka easy message-ah maathum (unga old logic same)
const getErrorMessage = (err) => {
  const data = err.response?.data;
  return (
    data?.error ||
    data?.errors?.join(", ") ||
    data?.message ||
    data?.detail ||
    "Something went wrong"
  );
};

export const post = async (endpoint, data) => {
  try {
    const res = await api.post(endpoint, data);
    return res.data;
  } catch (err) {
    throw new Error(getErrorMessage(err));
  }
};

export const get = async (endpoint) => {
  try {
    const res = await api.get(endpoint);
    return res.data;
  } catch (err) {
    throw new Error(getErrorMessage(err));
  }
};