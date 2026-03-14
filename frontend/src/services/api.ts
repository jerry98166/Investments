import axios from 'axios'
import { useAuthStore } from '../stores/authStore'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
})

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout()
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// ==================== 认证API ====================
export const authAPI = {
  login: (username: string, password: string) =>
    api.post('/auth/login', new URLSearchParams({ username, password }), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    }),
  register: (data: any) => api.post('/auth/register', data),
  getProfile: () => api.get('/auth/me'),
}

// ==================== 交易API ====================
export const tradingAPI = {
  placeOrder: (data: any) => api.post('/trading/orders', data),
  getOrders: (params?: any) => api.get('/trading/orders', { params }),
  getOrder: (orderId: number) => api.get(`/trading/orders/${orderId}`),
  cancelOrder: (orderId: number) => api.post(`/trading/orders/${orderId}/cancel`),
  getPositions: () => api.get('/trading/positions'),
  getAccount: () => api.get('/trading/account'),
}

// ==================== 行情API ====================
export const marketAPI = {
  getQuote: (symbol: string) => api.get(`/market/quote/${symbol}`),
  getQuotes: (symbols: string[]) => api.get(`/market/quotes?symbols=${symbols.join(',')}`),
  getKlines: (data: any) => api.post('/market/klines', data),
  getMarketDepth: (symbol: string) => api.get(`/market/depth/${symbol}`),
  getTicks: (symbol: string, limit?: number) => api.get(`/market/ticks/${symbol}`, { params: { limit } }),
  searchSymbols: (keyword: string) => api.get('/market/search', { params: { keyword } }),
  getIndices: () => api.get('/market/index'),
}

// ==================== 投资组合API ====================
export const portfolioAPI = {
  getPositions: () => api.get('/portfolio/positions'),
  getSummary: () => api.get('/portfolio/summary'),
  getPerformance: (period: string) => api.get('/portfolio/performance', { params: { period } }),
  getAllocation: () => api.get('/portfolio/allocation'),
  getRiskMetrics: () => api.get('/portfolio/risk'),
}

// ==================== 策略API ====================
export const strategyAPI = {
  createStrategy: (data: any) => api.post('/strategy/', data),
  getStrategies: () => api.get('/strategy/'),
  getStrategy: (id: number) => api.get(`/strategy/${id}`),
  runBacktest: (id: number, data: any) => api.post(`/strategy/${id}/backtest`, data),
  activateStrategy: (id: number) => api.post(`/strategy/${id}/activate`),
  deactivateStrategy: (id: number) => api.post(`/strategy/${id}/deactivate`),
  deleteStrategy: (id: number) => api.delete(`/strategy/${id}`),
}

// ==================== 警报API ====================
export const alertAPI = {
  createAlert: (data: any) => api.post('/alerts/', data),
  getAlerts: (params?: any) => api.get('/alerts/', { params }),
  deleteAlert: (id: number) => api.delete(`/alerts/${id}`),
  toggleAlert: (id: number) => api.post(`/alerts/${id}/toggle`),
}

// ==================== 新闻API ====================
export const newsAPI = {
  getNews: (params?: any) => api.get('/news/', { params }),
  getNewsDetail: (id: number) => api.get(`/news/${id}`),
  searchNews: (keyword: string, limit?: number) => api.get('/news/search/', { params: { keyword, limit } }),
}

export default api
