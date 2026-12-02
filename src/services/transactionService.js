import api from './api.js'

export const fetchTransactions = async (params) => (await api.get('/transactions', { params })).data
export const fetchRecent = () => fetchTransactions({ limit: 5 })
export const fetchSpending = async () => (await api.get('/transactions/spending')).data
