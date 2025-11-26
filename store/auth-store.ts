import { create } from "zustand"
import { setAuth, getAuth, clearAuth } from "@/utils/storage"

interface AuthStore {
  isLoggedIn: boolean
  email?: string
  login: (email: string) => void
  logout: () => void
  rehydrate: () => void
}

export const useAuthStore = create<AuthStore>((set) => ({
  isLoggedIn: false,
  email: undefined,
  login: (email) => {
    setAuth({ email })
    set({ isLoggedIn: true, email })
  },
  logout: () => {
    clearAuth()
    set({ isLoggedIn: false, email: undefined })
  },
  rehydrate: () => {
    const auth = getAuth()
    if (auth) {
      set({ isLoggedIn: true, email: auth.email })
    } else {
      set({ isLoggedIn: false, email: undefined })
    }
  },
}))
