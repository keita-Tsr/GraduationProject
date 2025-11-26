export function getMondayOfWeek(date: Date = new Date()): Date {
  const d = new Date(date)
  const day = d.getDay()
  const diff = d.getDate() - day + (day === 0 ? -6 : 1)
  return new Date(d.setDate(diff))
}

export function toISO(date: Date): string {
  return date.toISOString().split("T")[0]
}

export function fromISO(dateStr: string): Date {
  return new Date(dateStr + "T00:00:00Z")
}

export function getLast4Weeks(): string[] {
  const weeks: string[] = []
  for (let i = 3; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i * 7)
    weeks.push(toISO(getMondayOfWeek(d)))
  }
  return weeks
}
