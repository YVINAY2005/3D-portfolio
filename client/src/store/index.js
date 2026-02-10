import { create } from 'zustand'

export const useStore = create((set) => ({
  isLoaded: false,
  setLoaded: (loaded) => set({ isLoaded: loaded }),
  currentZone: 'home',
  setCurrentZone: (zone) => set({ currentZone: zone }),
  scrollProgress: 0,
  setScrollProgress: (progress) => set({ scrollProgress: progress }),
  quality: 'high',
  setQuality: (quality) => set({ quality }),
  isMobile: window.innerWidth < 768,
  setMobile: (isMobile) => set({ isMobile }),
}))
