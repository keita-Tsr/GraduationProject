import { create } from "zustand"
import type { Weekly } from "@/lib/types"
import { setWeekly, getWeekly } from "@/utils/storage"

interface WeeklyStore {
  weekly: Weekly[]
  initialize: () => void
  addWeekly: (week: Weekly) => void
  updateWeekly: (id: string, week: Partial<Weekly>) => void
  deleteWeekly: (id: string) => void
}

export const useWeeklyStore = create<WeeklyStore>((set) => ({
  weekly: [],
  initialize: () => {
    const stored = getWeekly()
    set({ weekly: stored })
  },
  addWeekly: (week) =>
    set((state) => {
      const updated = [...state.weekly, week]
      setWeekly(updated)
      return { weekly: updated }
    }),
  updateWeekly: (id, data) =>
    set((state) => {
      const updated = state.weekly.map((w) =>
        w.id === id ? { ...w, ...data, updatedAt: new Date().toISOString() } : w,
      )
      setWeekly(updated)
      return { weekly: updated }
    }),
  deleteWeekly: (id) =>
    set((state) => {
      const updated = state.weekly.filter((w) => w.id !== id)
      setWeekly(updated)
      return { weekly: updated }
    }),
}))
