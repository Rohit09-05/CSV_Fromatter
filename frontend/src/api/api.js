import axios from 'axios'

const BASE_URL = 'http://localhost:5000/api/csv'

export const uploadCSV = (data) => axios.post(`${BASE_URL}/upload`, data)
export const getStatus = (requestId) => axios.get(`${BASE_URL}/status/${requestId}`)
export const exportCSV = (requestId) => axios.get(`${BASE_URL}/export/${requestId}`, { responseType: 'blob' })
