const STORAGE_KEY_AUTH = "shukatsou_auth"
const STORAGE_KEY_INTERVIEWS = "shukatsou_interviews"
const STORAGE_KEY_WEEKLY = "shukatsou_weekly"

export function setAuth(auth: { email: string }) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY_AUTH, JSON.stringify(auth))
  }
}

export function getAuth() {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem(STORAGE_KEY_AUTH)
    return stored ? JSON.parse(stored) : null
  }
  return null
}

export function clearAuth() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY_AUTH)
  }
}

export function setInterviews(interviews: any[]) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY_INTERVIEWS, JSON.stringify(interviews))
  }
}

export function getInterviews() {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem(STORAGE_KEY_INTERVIEWS)
    return stored ? JSON.parse(stored) : []
  }
  return []
}

export function setWeekly(weekly: any[]) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY_WEEKLY, JSON.stringify(weekly))
  }
}

export function getWeekly() {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem(STORAGE_KEY_WEEKLY)
    return stored ? JSON.parse(stored) : []
  }
  return []
}

export function clearAllData() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY_INTERVIEWS)
    localStorage.removeItem(STORAGE_KEY_WEEKLY)
  }
}
