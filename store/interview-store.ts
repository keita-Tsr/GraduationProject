import { create } from "zustand"
import type { Interview } from "@/lib/types"
import { setInterviews, getInterviews } from "@/utils/storage"

interface InterviewStore {
  interviews: Interview[]
  initialize: () => void
  addInterview: (interview: Interview) => void
  updateInterview: (id: string, interview: Partial<Interview>) => void
  deleteInterview: (id: string) => void
}

export const useInterviewStore = create<InterviewStore>((set) => ({
  interviews: [],
  initialize: () => {
    const stored = getInterviews()
    set({ interviews: stored })
  },
  addInterview: (interview) =>
    set((state) => {
      const updated = [...state.interviews, interview]
      setInterviews(updated)
      return { interviews: updated }
    }),
  updateInterview: (id, data) =>
    set((state) => {
      const updated = state.interviews.map((i) =>
        i.id === id ? { ...i, ...data, updatedAt: new Date().toISOString() } : i,
      )
      setInterviews(updated)
      return { interviews: updated }
    }),
  deleteInterview: (id) =>
    set((state) => {
      const updated = state.interviews.filter((i) => i.id !== id)
      setInterviews(updated)
      return { interviews: updated }
    }),
}))
