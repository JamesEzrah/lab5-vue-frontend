import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost/mood-api/api.php", // point directly to PHP
  headers: { "Content-Type": "application/json" },
  timeout: 5000, // strong: timeout to avoid hanging
});

export default api;