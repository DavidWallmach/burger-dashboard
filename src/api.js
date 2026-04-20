import axios from 'axios';

const API = axios.create({
  baseURL: 'https://burger-shop-server.onrender.com/api'
});

export default API;