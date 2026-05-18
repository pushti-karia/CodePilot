import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

/**
 * Sends code + language to backend and returns AI explanation.
 */
export const explainCode = async (language, code) => {
  const { data } = await api.post("/explain", { language, code });
  return data.explanation;
};
