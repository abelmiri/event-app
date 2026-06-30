import { create } from "zustand"

interface AppState {
  selectedCity: string
  isMenuOpen: boolean
  favoriteEventIds: string[]
  setSelectedCity: (city: string) => void
  toggleMenu: () => void
  closeMenu: () => void
  toggleFavorite: (eventId: string) => void
}

export const useAppStore = create<AppState>((set) => ({
  selectedCity: "تهران",
  isMenuOpen: false,
  favoriteEventIds: [],

  setSelectedCity: (selectedCity) => set({ selectedCity }),
  toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
  closeMenu: () => set({ isMenuOpen: false }),
  toggleFavorite: (eventId) =>
    set((state) => ({
      favoriteEventIds: state.favoriteEventIds.includes(eventId)
        ? state.favoriteEventIds.filter((id) => id !== eventId)
        : [...state.favoriteEventIds, eventId],
    })),
}))
