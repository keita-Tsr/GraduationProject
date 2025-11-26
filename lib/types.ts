export type Interview = {
  id: string
  company: string
  date: string
  result: "pass" | "fail" | "pending"
  note?: string
  tasks: number
  createdAt: string
  updatedAt: string
}

export type Weekly = {
  id: string
  weekStartISO: string
  stress: number
  safety: number
  achievement: number
  memo?: string
  createdAt: string
  updatedAt: string
}

export type AuthState = {
  isLoggedIn: boolean
  email?: string
}
