// http-client.js
import axios from "axios";

const API = axios.create({
  baseURL: "https://api.api-onepiece.com/v2/fruits/en",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

export default API; 
