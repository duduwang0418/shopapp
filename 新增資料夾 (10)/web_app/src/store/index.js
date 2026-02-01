import { create } from 'zustand'

export const useAuthStore = create((set) => ({
  user: null,
  isLoading: false,
  error: null,

  setUser: (user) => set({ user }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  clearError: () => set({ error: null }),

  logout: () => set({ user: null }),
}))

export const useAuctionStore = create((set) => ({
  auctions: [],
  selectedAuction: null,
  isLoading: false,
  error: null,

  setAuctions: (auctions) => set({ auctions }),
  setSelectedAuction: (auction) => set({ selectedAuction: auction }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  clearError: () => set({ error: null }),
}))
