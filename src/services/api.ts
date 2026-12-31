import axios from 'axios'

/** axios instance dùng chung cho mọi lời gọi API */
export const api = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 10_000,
})
