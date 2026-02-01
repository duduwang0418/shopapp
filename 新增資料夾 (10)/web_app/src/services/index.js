import apiClient from './api'

export const authService = {
  login: async (email, password) => {
    const response = await apiClient.post('/auth/login', { email, password })
    return response.data
  },

  signup: async (email, password, username) => {
    const response = await apiClient.post('/auth/signup', {
      email,
      password,
      username,
    })
    return response.data
  },

  logout: () => {
    localStorage.removeItem('authToken')
  },

  getCurrentUser: async () => {
    const response = await apiClient.get('/auth/me')
    return response.data
  },
}

export const auctionService = {
  getAuctions: async (filter = {}) => {
    const response = await apiClient.get('/auctions', { params: filter })
    return response.data
  },

  getAuction: async (id) => {
    const response = await apiClient.get(`/auctions/${id}`)
    return response.data
  },

  createAuction: async (data) => {
    const response = await apiClient.post('/auctions', data)
    return response.data
  },

  placeBid: async (auctionId, amount) => {
    const response = await apiClient.post(`/auctions/${auctionId}/bid`, {
      amount,
    })
    return response.data
  },
}
