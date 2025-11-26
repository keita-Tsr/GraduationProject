import type { Interview, Weekly } from "@/lib/types"

export function generateInterviewsCSV(interviews: Interview[]): string {
  const headers = ["会社名", "日付", "結果", "所感", "未完了タスク数", "作成日時", "更新日時"]
  const rows = interviews.map((i) => [
    i.company,
    i.date,
    i.result,
    i.note || "",
    i.tasks.toString(),
    i.createdAt,
    i.updatedAt,
  ])
  return [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n")
}

export function generateWeeklyCSV(weekly: Weekly[]): string {
  const headers = ["週開始日(ISO)", "ストレス", "安心感", "達成感", "メモ", "作成日時", "更新日時"]
  const rows = weekly.map((w) => [
    w.weekStartISO,
    w.stress.toString(),
    w.safety.toString(),
    w.achievement.toString(),
    w.memo || "",
    w.createdAt,
    w.updatedAt,
  ])
  return [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n")
}

export function downloadCSV(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" })
  const link = document.createElement("a")
  const url = URL.createObjectURL(blob)
  link.setAttribute("href", url)
  link.setAttribute("download", filename)
  link.style.visibility = "hidden"
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
